export interface PlanetData {
  id: string;
  name: string;
  nameLatin: string;
  color: string;
  orbitRadius: number; // Relative to Earth's orbit = 1 AU
  orbitalPeriod: number; // In Earth years (approximate)
  orbitalPeriodDays: number; // In Earth days
  size: number; // Visual size for display
  description: string;
  copernicanRole: string;
  philosophicalMeaning: string;
  geocentricDifference: string;
  hasEpicycle: boolean;
  epicycleSize?: number;
  isInnerPlanet: boolean;
}

export const SUN_DATA = {
  id: 'sun',
  name: 'Sol',
  nameLatin: 'Sol',
  color: '#FFD700',
  size: 30,
  description: 'El Sol es el centro del sistema copernicano. Copérnico no lo colocó exactamente en el centro geométrico, sino cerca de un "punto vacío" ligeramente desplazado.',
  copernicanRole: 'Centro aproximado del cosmos. Copérnico mantenía la idea de que los planetas giraban en órbitas circulares, pero observó que el Sol no estaba exactamente en el centro de estas órbitas.',
  philosophicalMeaning: 'El Sol representaba para Copérnico la "lámpara del mundo", símbolo de la perfección divina. Su posición central reflejaba la jerarquía cósmica de la época.',
  geocentricDifference: 'En el modelo geocéntrico, el Sol era simplemente otro cuerpo celeste que giraba alrededor de la Tierra, completando su órbita en un año.',
  eccentricity: 0.03, // Copérnico's eccentricity for the Sun
};

export const EARTH_DATA = {
  id: 'earth',
  name: 'Tierra',
  nameLatin: 'Terra',
  color: '#4A90D9',
  orbitRadius: 1.0, // 1 AU - reference
  orbitalPeriod: 1.0, // 1 year
  orbitalPeriodDays: 365.25,
  size: 12,
  description: 'La Tierra es considerada por Copérnico como un planeta más, con tres movimientos fundamentales: rotación diaria, traslación anual y el movimiento de declinación del eje.',
  copernicanRole: 'La Tierra realiza tres movimientos: 1) Rotación diaria sobre su eje (causa el día y la noche), 2) Traslación anual alrededor del Sol (causa las estaciones), 3) Movimiento de declinación del eje (mantiene la inclinación del eje terrestre).',
  philosophicalMeaning: 'La "degradación" de la Tierra de centro del cosmos a simple planeta fue el cambio conceptual más radical. Esto desafió la jerarquía aristotélica que situaba lo terrestre (corruptible) separado de lo celeste (perfecto).',
  geocentricDifference: 'En el geocentrismo, la Tierra era el centro inmóvil del universo. Todo movimiento aparente de los cuerpos celestes era real, no una ilusión producida por el movimiento terrestre.',
  movements: [
    { name: 'Rotación diaria', period: '24 horas', description: 'Giro sobre su propio eje, de oeste a este, causando la sucesión del día y la noche.' },
    { name: 'Traslación anual', period: '365.25 días', description: 'Órbita alrededor del Sol, causando las estaciones al combinarse con la inclinación del eje.' },
    { name: 'Movimiento de declinación', period: '~26,000 años', description: 'Precesión del eje terrestre, explicando la variación gradual de la posición de las estrellas.' }
  ],
  moon: {
    name: 'Luna',
    color: '#C0C0C0',
    orbitRadius: 0.15, // Relative to Earth's orbit visualization
    orbitalPeriod: 27.3, // Days
    size: 4,
  }
};

export const PLANETS: PlanetData[] = [
  {
    id: 'mercury',
    name: 'Mercurio',
    nameLatin: 'Mercurius',
    color: '#B5B5B5',
    orbitRadius: 0.387, // AU
    orbitalPeriod: 0.24,
    orbitalPeriodDays: 88,
    size: 5,
    description: 'Mercurio es el planeta más cercano al Sol. Su rápida órbita (solo 88 días) explicaba en el modelo copernicano su breve aparición en el cielo matutino y vespertino.',
    copernicanRole: 'Planeta interior, siempre visible cerca del Sol. Su distancia al Sol era ahora calculable y coherente con su período orbital.',
    philosophicalMeaning: 'La posición de Mercurio como el planeta más cercano al Sol era consistente con la idea de una jerarquía celeste ordenada.',
    geocentricDifference: 'En el geocentrismo, Mercurio se situaba en la esfera más cercana a la Luna, pero su órbita compleja requería múltiples epiciclos.',
    hasEpicycle: true,
    epicycleSize: 0.08,
    isInnerPlanet: true,
  },
  {
    id: 'venus',
    name: 'Venus',
    nameLatin: 'Venus',
    color: '#E6C35C',
    orbitRadius: 0.723, // AU
    orbitalPeriod: 0.615,
    orbitalPeriodDays: 225,
    size: 8,
    description: 'Venus, el lucero del alba y del crepúsculo, tenía su posición explicada naturalmente como un planeta interior en el modelo copernicano.',
    copernicanRole: 'Como planeta interior, Venus nunca se aleja demasiado del Sol en el cielo (máxima elongación de ~46°), explicando su aparición solo al amanecer o atardecer.',
    philosophicalMeaning: 'La belleza de Venus como "estrella matutina" y "estrella vespertina" tenía ahora una explicación geométrica unificada: era el mismo planeta en diferentes posiciones orbitales.',
    geocentricDifference: 'En el modelo geocéntrico, Venus necesitaba epiciclos complejos para explicar sus fases y su limitada elongación solar. Copérnico ofreció una explicación más elegante.',
    hasEpicycle: true,
    epicycleSize: 0.1,
    isInnerPlanet: true,
  },
  {
    id: 'mars',
    name: 'Marte',
    nameLatin: 'Mars',
    color: '#E27B58',
    orbitRadius: 1.524, // AU
    orbitalPeriod: 1.88,
    orbitalPeriodDays: 687,
    size: 7,
    description: 'Marte es clave para entender el modelo copernicano: su movimiento retrógrado aparente se explica naturalmente por la superposición del movimiento terrestre.',
    copernicanRole: 'Planeta exterior cuyo movimiento retrógrado se explica cuando la Tierra lo "adelanta" en su órbita más rápida. Este fue uno de los argumentos más persuasivos del heliocentrismo.',
    philosophicalMeaning: 'La explicación del movimiento retrógrado sin recurrir a epiciclos múltiples fue un triunfo de parsimonia intelectual.',
    geocentricDifference: 'En el geocentrismo, el movimiento retrógrado de Marte requería epiciclos sobre epiciclos, una construcción matemática compleja sin base física clara.',
    hasEpicycle: true,
    epicycleSize: 0.12,
    isInnerPlanet: false,
  },
  {
    id: 'jupiter',
    name: 'Júpiter',
    nameLatin: 'Iuppiter',
    color: '#D4A574',
    orbitRadius: 5.203, // AU
    orbitalPeriod: 11.86,
    orbitalPeriodDays: 4333,
    size: 14,
    description: 'Júpiter, el gigante gaseoso, orbita el Sol en casi 12 años. Su movimiento retrógrado también se explica por la misma razón que el de Marte.',
    copernicanRole: 'Como planeta exterior, Júpiter también muestra movimiento retrógrado cuando la Tierra pasa entre él y el Sol. Su órbita más lenta hace que estos eventos sean menos frecuentes.',
    philosophicalMeaning: 'La similitud en la explicación de los movimientos retrógrados de Marte, Júpiter y Saturno mostraba la coherencia del sistema copernicano.',
    geocentricDifference: 'El modelo geocéntrico necesitaba epiciclos diferentes para cada planeta, sin una explicación unificadora de sus movimientos retrógrados.',
    hasEpicycle: true,
    epicycleSize: 0.15,
    isInnerPlanet: false,
  },
  {
    id: 'saturn',
    name: 'Saturno',
    nameLatin: 'Saturnus',
    color: '#F4D58D',
    orbitRadius: 9.537, // AU
    orbitalPeriod: 29.46,
    orbitalPeriodDays: 10759,
    size: 12,
    description: 'Saturno, el planeta más lejano conocido en la época, completa su órbita en casi 30 años, el período más largo del sistema solar visible a simple vista.',
    copernicanRole: 'El planeta más distante en el modelo copernicano. Su lento movimiento explicaba por qué los antiguos lo asociaban con el tiempo (Cronos).',
    philosophicalMeaning: 'Saturno marcaba el límite del sistema planetario conocido, más allá del cual solo existía la esfera de las estrellas fijas.',
    geocentricDifference: 'En el geocentrismo, Saturno era la esfera más externa de los planetas errantes, pero su órbita requería ajustes constantes para coincidir con las observaciones.',
    hasEpicycle: true,
    epicycleSize: 0.18,
    isInnerPlanet: false,
  },
];

export const FIXED_STARS_DATA = {
  id: 'fixed-stars',
  name: 'Esfera de las estrellas fijas',
  description: 'Copérnico mantuvo la idea de una esfera de estrellas fijas como límite del cosmos. Estas estrellas eran consideradas "fijas" porque no mostraban movimiento aparente unas respecto a otras, a diferencia de los planetas o "estrellas errantes".',
  copernicanRole: 'Marco de referencia para los movimientos planetarios. Copérnico argumentó que su inmovilidad aparente no demostraba que la Tierra estuviera quieta, sino que las estrellas estaban demasiado lejos para detectar paralaje.',
  philosophicalMeaning: 'La esfera de las estrellas fijas representaba el límite del cosmos y la perfección del cielo. Su inmensa distancia sugerida por Copérnico anticipaba la concepción moderna de un universo vasto.',
  geocentricDifference: 'En ambos modelos, las estrellas fijas estaban en la periferia. La diferencia clave era que Copérnico las situaba mucho más lejos para explicar la ausencia de paralaje detectable.',
  starCount: 100, // For visualization
};

export const EMPTY_POINT_DATA = {
  id: 'empty-point',
  name: 'Punto vacío',
  description: 'Copérnico no colocó el Sol exactamente en el centro de las órbitas planetarias. En su lugar, definió un "punto vacío" cerca del Sol alrededor del cual los planetas se movían en círculos perfectos.',
  copernicanRole: 'Este punto representaba el centro de las órbitas circulares perfectas que Copérnico mantenía. El Sol estaba ligeramente desplazado de este centro.',
  philosophicalMeaning: 'La idea del "punto vacío" muestra cómo Copérnico aún mantenía supuestos aristotélicos sobre el movimiento circular perfecto, revelando la transición intelectual que representaba su obra.',
  geocentricDifference: 'En el geocentrismo, la Tierra estaba cerca del centro de los deferentes de los planetas, pero no exactamente en él, similar a como Copérnico situaba el Sol.',
};

// Calculate planet position given time
export function calculatePlanetPosition(
  orbitRadius: number,
  orbitalPeriod: number,
  time: number,
  eccentricity: number = 0
): { x: number; y: number } {
  const angle = (2 * Math.PI * time) / orbitalPeriod;
  // Simple circular orbit with optional eccentricity
  const r = orbitRadius * (1 - eccentricity * Math.cos(angle));
  return {
    x: r * Math.cos(angle),
    y: r * Math.sin(angle),
  };
}

// Calculate retrograde motion visualization
export function calculateRetrogradePath(
  planetOrbitRadius: number,
  planetOrbitalPeriod: number,
  earthOrbitRadius: number,
  earthOrbitalPeriod: number,
  startTime: number,
  duration: number,
  steps: number
): { x: number; y: number }[] {
  const path: { x: number; y: number }[] = [];
  const stepSize = duration / steps;
  
  for (let i = 0; i <= steps; i++) {
    const time = startTime + i * stepSize;
    const planetPos = calculatePlanetPosition(planetOrbitRadius, planetOrbitalPeriod, time);
    const earthPos = calculatePlanetPosition(earthOrbitRadius, earthOrbitalPeriod, time);
    
    // Calculate apparent position from Earth (geocentric view)
    const dx = planetPos.x - earthPos.x;
    const dy = planetPos.y - earthPos.y;
    const angle = Math.atan2(dy, dx);
    
    // Project onto celestial sphere at fixed distance
    const viewDistance = 10; // Arbitrary distance for visualization
    path.push({
      x: viewDistance * Math.cos(angle),
      y: viewDistance * Math.sin(angle),
    });
  }
  
  return path;
}
