'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { useCosmologyStore } from '@/store/cosmologyStore';
import { PLANETS, EARTH_DATA, calculatePlanetPosition } from '@/data/planets';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';

const ORBIT_SCALE = 25;

interface ComparativeModeProps {
  className?: string;
}

export function ComparativeMode({ className = '' }: ComparativeModeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  
  const { time, isPlaying, speed, incrementTime, setTime, reset } = useCosmologyStore();
  const [showRetrograde, setShowRetrograde] = useState(true);
  const [marsTrail, setMarsTrail] = useState<{ helio: Array<{ x: number; y: number }>; geo: Array<{ x: number; y: number }> }>({
    helio: [],
    geo: [],
  });
  
  // Get Mars data
  const mars = PLANETS.find((p) => p.id === 'mars')!;
  
  // Calculate positions for both models
  const getPositions = useCallback((currentTime: number) => {
    // Heliocentric positions
    const helioEarth = calculatePlanetPosition(EARTH_DATA.orbitRadius, EARTH_DATA.orbitalPeriod, currentTime);
    const helioMars = calculatePlanetPosition(mars.orbitRadius, mars.orbitalPeriod, currentTime);
    
    // Geocentric view: Mars position relative to Earth (projected onto celestial sphere)
    const dx = helioMars.x - helioEarth.x;
    const dy = helioMars.y - helioEarth.y;
    const angle = Math.atan2(dy, dx);
    
    // For geocentric display, we show Mars orbiting Earth with a composite orbit
    // This is a simplified representation of the geocentric model
    const geoMarsRadius = 1.5; // Arbitrary for visualization
    const geoMarsX = geoMarsRadius * Math.cos(angle);
    const geoMarsY = geoMarsRadius * Math.sin(angle);
    
    return {
      helio: {
        earth: helioEarth,
        mars: helioMars,
      },
      geo: {
        earth: { x: 0, y: 0 },
        mars: { x: geoMarsX, y: geoMarsY },
      },
    };
  }, [mars]);
  
  // Draw both models
  const draw = useCallback((ctx: CanvasRenderingContext2D, currentTime: number, width: number, height: number) => {
    const halfWidth = width / 2;
    const heightHalf = height / 2;
    
    // Clear
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, width, height);
    
    // Draw divider
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(halfWidth, 0);
    ctx.lineTo(halfWidth, height);
    ctx.stroke();
    ctx.setLineDash([]);
    
    const positions = getPositions(currentTime);
    
    // === HELIOCENTRIC MODEL (Left side) ===
    const helioCenterX = halfWidth / 2;
    const helioCenterY = heightHalf;
    
    // Draw label
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('MODELO HELIOCÉNTRICO', helioCenterX, 30);
    ctx.font = '12px system-ui';
    ctx.fillStyle = '#9CA3AF';
    ctx.fillText('(Copérnico)', helioCenterX, 50);
    
    // Draw orbits
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(helioCenterX, helioCenterY, EARTH_DATA.orbitRadius * ORBIT_SCALE, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(helioCenterX, helioCenterY, mars.orbitRadius * ORBIT_SCALE, 0, Math.PI * 2);
    ctx.stroke();
    
    // Draw Sun
    const sunGradient = ctx.createRadialGradient(helioCenterX, helioCenterY, 0, helioCenterX, helioCenterY, 20);
    sunGradient.addColorStop(0, 'rgba(255, 215, 0, 0.8)');
    sunGradient.addColorStop(1, 'rgba(255, 150, 0, 0)');
    ctx.fillStyle = sunGradient;
    ctx.beginPath();
    ctx.arc(helioCenterX, helioCenterY, 20, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(helioCenterX, helioCenterY, 10, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw Earth
    const earthX = helioCenterX + positions.helio.earth.x * ORBIT_SCALE;
    const earthY = helioCenterY + positions.helio.earth.y * ORBIT_SCALE;
    ctx.fillStyle = '#4A90D9';
    ctx.beginPath();
    ctx.arc(earthX, earthY, 8, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw Mars
    const marsX = helioCenterX + positions.helio.mars.x * ORBIT_SCALE;
    const marsY = helioCenterY + positions.helio.mars.y * ORBIT_SCALE;
    ctx.fillStyle = '#E27B58';
    ctx.beginPath();
    ctx.arc(marsX, marsY, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw line between Earth and Mars
    ctx.strokeStyle = 'rgba(226, 123, 88, 0.3)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(earthX, earthY);
    ctx.lineTo(marsX, marsY);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Labels
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '11px system-ui';
    ctx.fillText('Tierra', earthX, earthY - 15);
    ctx.fillText('Marte', marsX, marsY - 12);
    ctx.fillText('Sol', helioCenterX, helioCenterY + 25);
    
    // === GEOCENTRIC MODEL (Right side) ===
    const geoCenterX = halfWidth + halfWidth / 2;
    const geoCenterY = heightHalf;
    
    // Draw label
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('MODELO GEOCÉNTRICO', geoCenterX, 30);
    ctx.font = '12px system-ui';
    ctx.fillStyle = '#9CA3AF';
    ctx.fillText('(Ptolomeo)', geoCenterX, 50);
    
    // Draw Earth at center
    ctx.fillStyle = '#4A90D9';
    ctx.beginPath();
    ctx.arc(geoCenterX, geoCenterY, 10, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw Sun orbit
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.2)';
    ctx.beginPath();
    ctx.arc(geoCenterX, geoCenterY, EARTH_DATA.orbitRadius * ORBIT_SCALE, 0, Math.PI * 2);
    ctx.stroke();
    
    // Draw Sun
    const sunGeoX = geoCenterX - positions.helio.earth.x * ORBIT_SCALE;
    const sunGeoY = geoCenterY - positions.helio.earth.y * ORBIT_SCALE;
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(sunGeoX, sunGeoY, 8, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw Mars deferent and epicycle (simplified)
    const geoMarsRadius = 1.5;
    ctx.strokeStyle = 'rgba(226, 123, 88, 0.2)';
    ctx.beginPath();
    ctx.arc(geoCenterX, geoCenterY, geoMarsRadius * ORBIT_SCALE, 0, Math.PI * 2);
    ctx.stroke();
    
    // Calculate geocentric Mars position
    const dx = positions.helio.mars.x - positions.helio.earth.x;
    const dy = positions.helio.mars.y - positions.helio.earth.y;
    const angle = Math.atan2(dy, dx);
    
    const marsGeoX = geoCenterX + geoMarsRadius * ORBIT_SCALE * Math.cos(angle);
    const marsGeoY = geoCenterY + geoMarsRadius * ORBIT_SCALE * Math.sin(angle);
    
    // Draw epicycle (simplified)
    const epicycleRadius = 15;
    ctx.strokeStyle = 'rgba(226, 123, 88, 0.3)';
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.arc(marsGeoX, marsGeoY, epicycleRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw Mars
    ctx.fillStyle = '#E27B58';
    ctx.beginPath();
    ctx.arc(marsGeoX, marsGeoY, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // Labels
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '11px system-ui';
    ctx.fillText('Tierra', geoCenterX, geoCenterY + 25);
    ctx.fillText('Sol', sunGeoX, sunGeoY - 15);
    ctx.fillText('Marte', marsGeoX, marsGeoY - 15);
    
    // Draw retrograde path if enabled
    if (showRetrograde) {
      drawRetrogradeExplanation(ctx, halfWidth, height, currentTime);
    }
    
    // Draw explanation text at bottom
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(
      'En el modelo heliocéntrico, el movimiento retrógrado es una ilusión causada por la órbita más rápida de la Tierra',
      halfWidth / 2,
      height - 20
    );
    ctx.fillText(
      'En el geocentrismo, el movimiento retrógrado requiere epiciclos complejos',
      halfWidth + halfWidth / 2,
      height - 20
    );
  }, [getPositions, mars, showRetrograde]);
  
  // Animation loop
  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!canvasRef.current) return;

      const ctx = canvasRef.current.getContext('2d');
      if (!ctx) return;

      const deltaTime = lastTimeRef.current ? (timestamp - lastTimeRef.current) / 1000 : 0;
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        incrementTime(deltaTime * 0.05);
      }

      const rect = canvasRef.current.getBoundingClientRect();
      draw(ctx, time, rect.width, rect.height);

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying, incrementTime, draw, time]);
  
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
  
  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
      
      {/* Controls overlay */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowRetrograde(!showRetrograde)}
          className="bg-slate-800/80 border-slate-600"
        >
          {showRetrograde ? 'Ocultar' : 'Mostrar'} explicación
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={() => {
            if (isPlaying) {
              useCosmologyStore.getState().togglePlay();
            } else {
              useCosmologyStore.getState().togglePlay();
            }
          }}
          className="bg-amber-600 hover:bg-amber-500"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setTime(0)}
          className="bg-slate-800/80 border-slate-600"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function drawRetrogradeExplanation(ctx: CanvasRenderingContext2D, halfWidth: number, height: number, time: number) {
  // This function would draw arrows and annotations explaining retrograde motion
  // For simplicity, we'll just add some visual hints
  
  const arrowY = 70;
  
  // Left side: Earth overtakes Mars
  ctx.fillStyle = '#4ADE80';
  ctx.font = '10px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('→ La Tierra "adelanta" a Marte', halfWidth / 2, arrowY);
  ctx.fillText('(órbita más rápida)', halfWidth / 2, arrowY + 15);
  
  // Right side: Epicycle causes retrograde
  ctx.fillStyle = '#F87171';
  ctx.fillText('Epiciclo explica el retroceso', halfWidth + halfWidth / 2, arrowY);
  ctx.fillText('(modelo complejo)', halfWidth + halfWidth / 2, arrowY + 15);
}
