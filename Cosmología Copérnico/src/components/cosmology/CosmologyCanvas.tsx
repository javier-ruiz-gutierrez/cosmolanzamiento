'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { useCosmologyStore, SelectedElement } from '@/store/cosmologyStore';
import { PLANETS, SUN_DATA, EARTH_DATA, FIXED_STARS_DATA, calculatePlanetPosition } from '@/data/planets';

interface CosmologyCanvasProps {
  className?: string;
}

// Scale factor for visualization
const ORBIT_SCALE = 35; // pixels per AU
const CENTER_OFFSET = { x: 0, y: 0 };

export function CosmologyCanvas({ className = '' }: CosmologyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  
  const { time, isPlaying, speed, layers, zoom, selectedElement, setSelectedElement, incrementTime } = useCosmologyStore();
  const [hoveredElement, setHoveredElement] = useState<SelectedElement>(null);
  
  // Calculate positions for all celestial bodies
  const getPositions = useCallback((currentTime: number) => {
    const positions: Record<string, { x: number; y: number }> = {};
    
    // Earth position
    const earthPos = calculatePlanetPosition(EARTH_DATA.orbitRadius, EARTH_DATA.orbitalPeriod, currentTime);
    positions.earth = earthPos;
    
    // Moon position relative to Earth
    const moonAngle = (2 * Math.PI * currentTime) / (EARTH_DATA.moon.orbitalPeriod / 365.25);
    positions.moon = {
      x: earthPos.x + EARTH_DATA.moon.orbitRadius * Math.cos(moonAngle),
      y: earthPos.y + EARTH_DATA.moon.orbitRadius * Math.sin(moonAngle),
    };
    
    // Planet positions
    for (const planet of PLANETS) {
      positions[planet.id] = calculatePlanetPosition(planet.orbitRadius, planet.orbitalPeriod, currentTime);
    }
    
    return positions;
  }, []);
  
  // Draw the scene
  const draw = useCallback((ctx: CanvasRenderingContext2D, currentTime: number, width: number, height: number) => {
    const centerX = width / 2;
    const centerY = height / 2;
    const scale = ORBIT_SCALE * zoom;
    
    // Clear canvas
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, width, height);
    
    // Draw fixed stars background
    if (layers.fixedStars) {
      drawFixedStars(ctx, centerX, centerY, scale);
    }
    
    // Draw orbits
    if (layers.orbits) {
      drawOrbits(ctx, centerX, centerY, scale);
    }
    
    const positions = getPositions(currentTime);
    
    // Draw trajectories if enabled
    if (layers.trajectories) {
      drawTrajectories(ctx, centerX, centerY, scale, currentTime);
    }
    
    // Draw Sun with eccentric position
    drawSun(ctx, centerX, centerY, scale, selectedElement === 'sun' || hoveredElement === 'sun');
    
    // Draw empty point indicator
    drawEmptyPoint(ctx, centerX, centerY, scale);
    
    // Draw planets
    for (const planet of PLANETS) {
      const pos = positions[planet.id];
      const isSelected = selectedElement === planet.id;
      const isHovered = hoveredElement === planet.id;
      
      // Draw epicycle if enabled
      if (layers.epicycles && planet.hasEpicycle) {
        drawEpicycle(ctx, centerX, centerY, scale, pos, planet);
      }
      
      drawPlanet(ctx, centerX, centerY, scale, pos, planet, isSelected || isHovered);
    }
    
    // Draw Earth with special treatment
    const earthPos = positions.earth;
    const isEarthSelected = selectedElement === 'earth';
    const isEarthHovered = hoveredElement === 'earth';
    drawEarth(ctx, centerX, centerY, scale, earthPos, isEarthSelected || isEarthHovered);
    
    // Draw Moon
    const moonPos = positions.moon;
    drawMoon(ctx, centerX, centerY, scale, moonPos, earthPos);
    
    // Draw labels
    if (layers.labels) {
      drawLabels(ctx, centerX, centerY, scale, positions);
    }
  }, [layers, zoom, selectedElement, hoveredElement, getPositions]);
  
  // Animation loop
  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!canvasRef.current) return;

      const ctx = canvasRef.current.getContext('2d');
      if (!ctx) return;

      // Calculate delta time
      const deltaTime = lastTimeRef.current ? (timestamp - lastTimeRef.current) / 1000 : 0;
      lastTimeRef.current = timestamp;

      // Update time if playing
      if (isPlaying) {
        const timeIncrement = deltaTime * 0.1; // Scale time increment
        incrementTime(timeIncrement);
      }

      // Draw
      const rect = canvasRef.current.getBoundingClientRect();
      draw(ctx, time, rect.width, rect.height);

      // Continue animation
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying, incrementTime, draw, time]);
  
  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      canvasRef.current.width = rect.width * window.devicePixelRatio;
      canvasRef.current.height = rect.height * window.devicePixelRatio;
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Handle click to select element
  const handleClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const scale = ORBIT_SCALE * zoom;
    
    // Check Sun
    const sunDist = Math.sqrt(x * x + y * y);
    if (sunDist < SUN_DATA.size * zoom) {
      setSelectedElement('sun');
      return;
    }
    
    // Check planets
    const positions = getPositions(time);
    for (const planet of PLANETS) {
      const pos = positions[planet.id];
      const planetX = pos.x * scale;
      const planetY = pos.y * scale;
      const dist = Math.sqrt((x - planetX) ** 2 + (y - planetY) ** 2);
      if (dist < planet.size * zoom) {
        setSelectedElement(planet.id as SelectedElement);
        return;
      }
    }
    
    // Check Earth
    const earthPos = positions.earth;
    const earthX = earthPos.x * scale;
    const earthY = earthPos.y * scale;
    const earthDist = Math.sqrt((x - earthX) ** 2 + (y - earthY) ** 2);
    if (earthDist < EARTH_DATA.size * zoom) {
      setSelectedElement('earth');
      return;
    }
    
    // Deselect if clicked elsewhere
    setSelectedElement(null);
  }, [zoom, time, getPositions, setSelectedElement]);
  
  // Handle mouse move for hover
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const scale = ORBIT_SCALE * zoom;
    
    // Check Sun
    const sunDist = Math.sqrt(x * x + y * y);
    if (sunDist < SUN_DATA.size * zoom) {
      setHoveredElement('sun');
      return;
    }
    
    // Check planets
    const positions = getPositions(time);
    for (const planet of PLANETS) {
      const pos = positions[planet.id];
      const planetX = pos.x * scale;
      const planetY = pos.y * scale;
      const dist = Math.sqrt((x - planetX) ** 2 + (y - planetY) ** 2);
      if (dist < planet.size * zoom) {
        setHoveredElement(planet.id as SelectedElement);
        return;
      }
    }
    
    // Check Earth
    const earthPos = positions.earth;
    const earthX = earthPos.x * scale;
    const earthY = earthPos.y * scale;
    const earthDist = Math.sqrt((x - earthX) ** 2 + (y - earthY) ** 2);
    if (earthDist < EARTH_DATA.size * zoom) {
      setHoveredElement('earth');
      return;
    }
    
    setHoveredElement(null);
  }, [zoom, time, getPositions]);
  
  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full cursor-pointer ${className}`}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      style={{ display: 'block' }}
    />
  );
}

// Helper drawing functions
function drawFixedStars(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, scale: number) {
  const starCount = FIXED_STARS_DATA.starCount;
  const maxRadius = scale * 10;
  
  ctx.save();
  
  // Generate consistent random stars
  const seed = 12345;
  const random = (i: number) => {
    const x = Math.sin(seed + i) * 10000;
    return x - Math.floor(x);
  };
  
  for (let i = 0; i < starCount; i++) {
    const angle = random(i * 2) * 2 * Math.PI;
    const radius = maxRadius * 0.8 + random(i * 2 + 1) * maxRadius * 0.2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    const size = 0.5 + random(i * 3) * 1.5;
    const brightness = 0.3 + random(i * 4) * 0.7;
    
    ctx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  
  ctx.restore();
}

function drawOrbits(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, scale: number) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.setLineDash([5, 5]);
  
  // Earth orbit
  ctx.beginPath();
  ctx.arc(centerX, centerY, EARTH_DATA.orbitRadius * scale, 0, Math.PI * 2);
  ctx.stroke();
  
  // Planet orbits
  for (const planet of PLANETS) {
    ctx.beginPath();
    ctx.arc(centerX, centerY, planet.orbitRadius * scale, 0, Math.PI * 2);
    ctx.stroke();
  }
  
  ctx.restore();
}

function drawTrajectories(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, scale: number, currentTime: number) {
  // Draw Earth's trajectory trail
  const trailLength = 0.2; // Years
  const steps = 50;
  
  ctx.save();
  ctx.strokeStyle = 'rgba(74, 144, 217, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  
  for (let i = 0; i <= steps; i++) {
    const t = currentTime - trailLength + (trailLength * i) / steps;
    const pos = calculatePlanetPosition(EARTH_DATA.orbitRadius, EARTH_DATA.orbitalPeriod, t);
    const x = centerX + pos.x * scale;
    const y = centerY + pos.y * scale;
    
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();
  ctx.restore();
}

function drawSun(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, scale: number, isSelected: boolean) {
  // Sun's eccentric position (slightly offset from center)
  const eccentricOffset = 0.03 * scale; // Copernicus's eccentricity
  const sunX = centerX + eccentricOffset;
  const sunY = centerY;
  
  ctx.save();
  
  // Glow effect
  const gradient = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, SUN_DATA.size * 1.5);
  gradient.addColorStop(0, 'rgba(255, 215, 0, 0.8)');
  gradient.addColorStop(0.5, 'rgba(255, 180, 0, 0.3)');
  gradient.addColorStop(1, 'rgba(255, 150, 0, 0)');
  
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(sunX, sunY, SUN_DATA.size * 1.5, 0, Math.PI * 2);
  ctx.fill();
  
  // Sun body
  ctx.fillStyle = isSelected ? '#FFA500' : SUN_DATA.color;
  ctx.beginPath();
  ctx.arc(sunX, sunY, SUN_DATA.size * 0.8, 0, Math.PI * 2);
  ctx.fill();
  
  // Selection ring
  if (isSelected) {
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sunX, sunY, SUN_DATA.size + 5, 0, Math.PI * 2);
    ctx.stroke();
  }
  
  ctx.restore();
}

function drawEmptyPoint(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, scale: number) {
  // The "empty point" is at the true center
  ctx.save();
  ctx.strokeStyle = 'rgba(150, 150, 255, 0.3)';
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 2]);
  
  // Small cross at center
  const size = 5;
  ctx.beginPath();
  ctx.moveTo(centerX - size, centerY);
  ctx.lineTo(centerX + size, centerY);
  ctx.moveTo(centerX, centerY - size);
  ctx.lineTo(centerX, centerY + size);
  ctx.stroke();
  
  ctx.restore();
}

function drawPlanet(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  scale: number,
  pos: { x: number; y: number },
  planet: typeof PLANETS[0],
  isSelected: boolean
) {
  const x = centerX + pos.x * scale;
  const y = centerY + pos.y * scale;
  
  ctx.save();
  
  // Planet body
  ctx.fillStyle = isSelected ? '#FFFFFF' : planet.color;
  ctx.beginPath();
  ctx.arc(x, y, planet.size, 0, Math.PI * 2);
  ctx.fill();
  
  // Selection ring
  if (isSelected) {
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, planet.size + 4, 0, Math.PI * 2);
    ctx.stroke();
  }
  
  ctx.restore();
}

function drawEarth(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  scale: number,
  pos: { x: number; y: number },
  isSelected: boolean
) {
  const x = centerX + pos.x * scale;
  const y = centerY + pos.y * scale;
  
  ctx.save();
  
  // Earth glow
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, EARTH_DATA.size * 2);
  gradient.addColorStop(0, 'rgba(74, 144, 217, 0.4)');
  gradient.addColorStop(1, 'rgba(74, 144, 217, 0)');
  
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, EARTH_DATA.size * 2, 0, Math.PI * 2);
  ctx.fill();
  
  // Earth body
  ctx.fillStyle = isSelected ? '#FFFFFF' : EARTH_DATA.color;
  ctx.beginPath();
  ctx.arc(x, y, EARTH_DATA.size, 0, Math.PI * 2);
  ctx.fill();
  
  // Add green landmass hint
  ctx.fillStyle = 'rgba(76, 175, 80, 0.4)';
  ctx.beginPath();
  ctx.arc(x + 2, y - 2, EARTH_DATA.size * 0.5, 0, Math.PI * 2);
  ctx.fill();
  
  // Selection ring
  if (isSelected) {
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, EARTH_DATA.size + 4, 0, Math.PI * 2);
    ctx.stroke();
  }
  
  ctx.restore();
}

function drawMoon(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  scale: number,
  moonPos: { x: number; y: number },
  earthPos: { x: number; y: number }
) {
  const x = centerX + moonPos.x * scale;
  const y = centerY + moonPos.y * scale;
  
  ctx.save();
  
  // Moon orbit around Earth
  ctx.strokeStyle = 'rgba(192, 192, 192, 0.2)';
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  const earthX = centerX + earthPos.x * scale;
  const earthY = centerY + earthPos.y * scale;
  ctx.arc(earthX, earthY, EARTH_DATA.moon.orbitRadius * scale, 0, Math.PI * 2);
  ctx.stroke();
  
  // Moon body
  ctx.fillStyle = '#C0C0C0';
  ctx.beginPath();
  ctx.arc(x, y, EARTH_DATA.moon.size, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.restore();
}

function drawEpicycle(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  scale: number,
  pos: { x: number; y: number },
  planet: typeof PLANETS[0]
) {
  if (!planet.epicycleSize) return;
  
  const x = centerX + pos.x * scale;
  const y = centerY + pos.y * scale;
  const epicycleRadius = planet.epicycleSize * scale;
  
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 200, 100, 0.2)';
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.arc(x, y, epicycleRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawLabels(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  scale: number,
  positions: Record<string, { x: number; y: number }>
) {
  ctx.save();
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.textAlign = 'center';
  
  // Sun label
  const sunOffset = 0.03 * scale;
  ctx.fillText('Sol', centerX + sunOffset, centerY - SUN_DATA.size - 8);
  
  // Earth label
  const earthPos = positions.earth;
  ctx.fillText('Tierra', centerX + earthPos.x * scale, centerY + earthPos.y * scale - EARTH_DATA.size - 8);
  
  // Planet labels
  for (const planet of PLANETS) {
    const pos = positions[planet.id];
    ctx.fillText(planet.name, centerX + pos.x * scale, centerY + pos.y * scale - planet.size - 8);
  }
  
  ctx.restore();
}
