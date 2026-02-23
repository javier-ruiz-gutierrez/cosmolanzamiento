'use client';

import { useLayers, useCosmologyStore } from '@/store/cosmologyStore';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Layers, Orbit, Stars, Tag } from 'lucide-react';

const LAYER_CONFIG = [
  { id: 'orbits' as const, label: 'Órbitas', icon: Orbit },
  { id: 'fixedStars' as const, label: 'Estrellas', icon: Stars },
  { id: 'labels' as const, label: 'Etiquetas', icon: Tag },
];

export function LayerControls() {
  const layers = useLayers();
  const toggleLayer = useCosmologyStore((s) => s.toggleLayer);
  
  return (
    <div className="bg-slate-900/80 rounded-lg p-3 border border-slate-700/50">
      <div className="flex items-center gap-2 mb-2">
        <Layers className="h-3 w-3 text-amber-400" />
        <h3 className="text-xs font-semibold text-white">Capas</h3>
      </div>
      
      <div className="space-y-1">
        {LAYER_CONFIG.map((layer) => {
          const Icon = layer.icon;
          const isActive = layers[layer.id];
          
          return (
            <div key={layer.id} className="flex items-center justify-between py-0.5">
              <div className="flex items-center gap-1.5">
                <Icon className={`h-3 w-3 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                <Label className={`text-xs ${isActive ? 'text-white' : 'text-slate-500'}`}>
                  {layer.label}
                </Label>
              </div>
              <Switch
                checked={isActive}
                onCheckedChange={() => toggleLayer(layer.id)}
                className="h-4 w-7"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ViewModeSelector() {
  const viewMode = useCosmologyStore((s) => s.viewMode);
  const setViewMode = useCosmologyStore((s) => s.setViewMode);
  
  return (
    <div className="bg-slate-900/80 rounded-lg p-3 border border-slate-700/50">
      <h3 className="text-xs font-semibold text-white mb-2">Modo de vista</h3>
      
      <div className="flex gap-1">
        <Button
          variant={viewMode === 'heliocentric' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setViewMode('heliocentric')}
          className={`flex-1 h-7 text-xs ${viewMode === 'heliocentric' ? 'bg-amber-600' : 'bg-slate-800 border-slate-600'}`}
        >
          Heliocéntrico
        </Button>
        <Button
          variant={viewMode === 'comparative' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setViewMode('comparative')}
          className={`flex-1 h-7 text-xs ${viewMode === 'comparative' ? 'bg-amber-600' : 'bg-slate-800 border-slate-600'}`}
        >
          Comparativo
        </Button>
      </div>
    </div>
  );
}
