'use client';

import { useCosmologyStore, SpeedMode } from '@/store/cosmologyStore';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, RotateCcw } from 'lucide-react';

export function TimeControls() {
  const { time, isPlaying, speed, setTime, togglePlay, setSpeed, reset } = useCosmologyStore();
  
  const years = Math.floor(time);
  const days = Math.floor((time - years) * 365.25);
  
  return (
    <div className="bg-slate-900/80 rounded-lg p-3 border border-slate-700/50">
      {/* Time display */}
      <div className="text-center mb-2">
        <div className="text-lg font-mono text-white">
          {years} años, {days} días
        </div>
      </div>
      
      {/* Play/Pause controls */}
      <div className="flex items-center justify-center gap-2 mb-2">
        <Button
          variant="default"
          size="sm"
          onClick={togglePlay}
          className="w-10 h-10 rounded-full bg-amber-600 hover:bg-amber-500"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={reset}
          className="bg-slate-800 border-slate-600 h-8 w-8 p-0"
        >
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>
      
      {/* Time slider */}
      <div className="px-1 mb-2">
        <Slider
          value={[time]}
          min={0}
          max={30}
          step={0.1}
          onValueChange={(v) => setTime(v[0])}
          className="w-full"
        />
      </div>
      
      {/* Speed selector */}
      <div className="flex items-center justify-center gap-1">
        {(['slow', 'normal', 'fast'] as SpeedMode[]).map((s) => (
          <Button
            key={s}
            variant={speed === s ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSpeed(s)}
            className={`h-6 px-2 text-xs ${speed === s ? 'bg-amber-600' : 'bg-slate-800 border-slate-600'}`}
          >
            {s === 'slow' ? 'Lento' : s === 'normal' ? 'Normal' : 'Rápido'}
          </Button>
        ))}
      </div>
    </div>
  );
}
