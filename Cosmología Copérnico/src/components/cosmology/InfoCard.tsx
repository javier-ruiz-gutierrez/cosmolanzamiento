'use client';

import { useSelectedElement } from '@/store/cosmologyStore';
import { PLANETS, SUN_DATA, EARTH_DATA, FIXED_STARS_DATA } from '@/data/planets';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, Orbit, Clock, Star } from 'lucide-react';
import { useCosmologyStore } from '@/store/cosmologyStore';

export function InfoCard() {
  const selectedElement = useSelectedElement();
  const setSelectedElement = useCosmologyStore((s) => s.setSelectedElement);
  
  if (!selectedElement) {
    return (
      <div className="bg-slate-900/80 rounded-lg p-4 border border-slate-700/50 text-center">
        <Star className="h-6 w-6 mx-auto mb-2 text-slate-600" />
        <p className="text-xs text-slate-500">Haz clic en un planeta para ver información</p>
      </div>
    );
  }
  
  const handleClose = () => setSelectedElement(null);
  
  let data: {
    name: string;
    color: string;
    description: string;
    copernicanRole: string;
    geocentricDifference: string;
    orbitalPeriod?: number;
    orbitRadius?: number;
    movements?: Array<{ name: string; period: string; description: string }>;
  } | null = null;
  
  if (selectedElement === 'sun') {
    data = {
      name: SUN_DATA.name,
      color: SUN_DATA.color,
      description: 'Centro aproximado del sistema. Copérnico lo situó ligeramente desplazado del centro geométrico.',
      copernicanRole: 'Los planetas giran a su alrededor. Representa la "lámpara del mundo".',
      geocentricDifference: 'En el geocentrismo, el Sol orbitaba la Tierra.',
    };
  } else if (selectedElement === 'earth') {
    data = {
      name: EARTH_DATA.name,
      color: EARTH_DATA.color,
      description: 'La Tierra es un planeta más, no el centro del universo.',
      copernicanRole: 'Realiza tres movimientos: rotación, traslación y declinación del eje.',
      geocentricDifference: 'En el geocentrismo era el centro inmóvil del cosmos.',
      movements: EARTH_DATA.movements,
    };
  } else {
    const planet = PLANETS.find((p) => p.id === selectedElement);
    if (planet) {
      data = {
        name: planet.name,
        color: planet.color,
        description: planet.description.split('.')[0] + '.',
        copernicanRole: planet.copernicanRole.split('.')[0] + '.',
        geocentricDifference: planet.geocentricDifference.split('.')[0] + '.',
        orbitalPeriod: planet.orbitalPeriod,
        orbitRadius: planet.orbitRadius,
      };
    }
  }
  
  if (!data) return null;
  
  return (
    <Card className="bg-slate-900/90 border-slate-700/50">
      <CardHeader className="pb-2 pt-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: data.color }}
            />
            <CardTitle className="text-base text-white">{data.name}</CardTitle>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="h-6 w-6 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 pb-3">
        {/* Quick stats */}
        {data.orbitalPeriod && (
          <div className="flex gap-2">
            {data.orbitRadius && (
              <Badge variant="outline" className="bg-slate-800/50 border-slate-600 text-xs">
                <Orbit className="h-3 w-3 mr-1" />
                {data.orbitRadius.toFixed(2)} UA
              </Badge>
            )}
            <Badge variant="outline" className="bg-slate-800/50 border-slate-600 text-xs">
              <Clock className="h-3 w-3 mr-1" />
              {data.orbitalPeriod.toFixed(2)} años
            </Badge>
          </div>
        )}
        
        {/* Description */}
        <p className="text-sm text-slate-300">{data.description}</p>
        
        {/* Earth's movements */}
        {data.movements && (
          <div className="space-y-1">
            <h4 className="text-xs font-semibold text-amber-400">Movimientos:</h4>
            {data.movements.map((movement, index) => (
              <div key={index} className="text-xs text-slate-400">
                <span className="text-white">{movement.name}:</span> {movement.period}
              </div>
            ))}
          </div>
        )}
        
        {/* Copernican role */}
        <div>
          <h4 className="text-xs font-semibold text-amber-400 mb-1">En el modelo copernicano</h4>
          <p className="text-xs text-slate-400">{data.copernicanRole}</p>
        </div>
        
        {/* Difference with geocentric */}
        <div>
          <h4 className="text-xs font-semibold text-rose-400 mb-1">Diferencia con el geocentrismo</h4>
          <p className="text-xs text-slate-400">{data.geocentricDifference}</p>
        </div>
      </CardContent>
    </Card>
  );
}
