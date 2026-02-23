'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { CosmologyCanvas } from '@/components/cosmology/CosmologyCanvas';
import { ComparativeMode } from '@/components/cosmology/ComparativeMode';
import { TimeControls } from '@/components/cosmology/TimeControls';
import { LayerControls, ViewModeSelector } from '@/components/cosmology/LayerControls';
import { InfoCard } from '@/components/cosmology/InfoCard';
import { GlossaryButton } from '@/components/cosmology/Glossary';
import { HistoricalSection, CosmologySection } from '@/components/cosmology/ContentSections';
import { useCosmologyStore } from '@/store/cosmologyStore';
import {
  Orbit,
  BookOpen,
  Menu,
  X,
  Telescope,
  Sun,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function Home() {
  const [showContent, setShowContent] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const viewMode = useCosmologyStore((s) => s.viewMode);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col">
      {/* Header */}
      <header className="flex-shrink-0 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-slate-800 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo and title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <Sun className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">
                  Cosmología Copérnico
                </h1>
                <p className="text-xs text-slate-400">
                  1.º Bachillerato
                </p>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center gap-2">
              <Button
                variant={showContent ? 'default' : 'outline'}
                size="sm"
                onClick={() => setShowContent(!showContent)}
                className={showContent ? 'bg-amber-600 hover:bg-amber-500' : 'bg-slate-800 border-slate-600'}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                {showContent ? 'Ver Simulación' : 'Contenidos'}
              </Button>
              <GlossaryButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex overflow-hidden">
        {showContent ? (
          /* Content panel */
          <div className="flex-1 overflow-y-auto p-4">
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Introduction */}
              <div className="bg-gradient-to-r from-amber-900/40 to-amber-800/20 rounded-lg p-4 border border-amber-700/30">
                <div className="flex items-center gap-3">
                  <Telescope className="h-8 w-8 text-amber-400" />
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      La Revolución Copernicana
                    </h2>
                    <p className="text-slate-300 text-sm mt-1">
                      Copérnico propuso que la Tierra no era el centro del universo,
                      sino un planeta orbitando alrededor del Sol.
                    </p>
                  </div>
                </div>
              </div>

              {/* Key concepts */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                  <Badge className="bg-green-600 mb-2">Ventajas del modelo</Badge>
                  <ul className="text-sm text-slate-300 space-y-1">
                    <li>• Explica el movimiento retrógrado de forma natural</li>
                    <li>• Orden coherente de los planetas</li>
                    <li>• Mayor simplicidad conceptual</li>
                  </ul>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                  <Badge className="bg-rose-600 mb-2">Problemas que mantiene</Badge>
                  <ul className="text-sm text-slate-300 space-y-1">
                    <li>• Órbitas circulares (no elípticas)</li>
                    <li>• Aún necesita epiciclos menores</li>
                    <li>• Sin explicación física del movimiento</li>
                  </ul>
                </div>
              </div>

              <HistoricalSection />
              <CosmologySection />
            </div>
          </div>
        ) : (
          <>
            {/* Left sidebar - Controls */}
            <aside
              className={`${showSidebar ? 'w-72' : 'w-0'} flex-shrink-0 border-r border-slate-800 transition-all duration-300 overflow-hidden`}
            >
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  {/* View mode */}
                  <ViewModeSelector />
                  <LayerControls />
                  <TimeControls />

                  {/* Quick legend */}
                  <div className="bg-slate-900/80 rounded-lg p-3 border border-slate-700/50">
                    <h3 className="text-xs font-semibold text-white mb-2">Leyenda</h3>
                    <div className="grid grid-cols-2 gap-1 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-amber-400" />
                        <span className="text-slate-400">Sol</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-blue-400" />
                        <span className="text-slate-400">Tierra</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-orange-400" />
                        <span className="text-slate-400">Marte</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-yellow-300" />
                        <span className="text-slate-400">Venus</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-amber-300" />
                        <span className="text-slate-400">Júpiter</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-yellow-200" />
                        <span className="text-slate-400">Saturno</span>
                      </div>
                    </div>
                  </div>

                  {/* Help */}
                  <div className="bg-slate-800/30 rounded-lg p-3 text-xs text-slate-400">
                    <p><strong className="text-amber-400">Tip:</strong> Haz clic en cualquier planeta para ver su información.</p>
                  </div>
                </div>
              </ScrollArea>
            </aside>

            {/* Toggle sidebar button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSidebar(!showSidebar)}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-50 bg-slate-800/80 hover:bg-slate-700 rounded-r-lg rounded-l-none"
              style={{ left: showSidebar ? '288px' : '0' }}
            >
              {showSidebar ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </Button>

            {/* Main canvas area */}
            <div className="flex-1 relative min-w-0">
              {viewMode === 'comparative' ? (
                <ComparativeMode className="w-full h-full" />
              ) : (
                <CosmologyCanvas className="w-full h-full" />
              )}
            </div>

            {/* Right sidebar - Info card */}
            <aside className="w-80 flex-shrink-0 border-l border-slate-800 overflow-y-auto hidden lg:block">
              <ScrollArea className="h-full p-4">
                <InfoCard />
              </ScrollArea>
            </aside>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="flex-shrink-0 border-t border-slate-800 py-2 px-4 text-center">
        <p className="text-xs text-amber-400">
          Diseñado por Javier Ruiz Gutiérrez (@javiruiz.filosofia)
        </p>
      </footer>
    </div>
  );
}
