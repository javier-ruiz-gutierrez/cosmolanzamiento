'use client';

import { useState } from 'react';
import { HISTORICAL_SECTIONS } from '@/data/historical';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, ChevronRight, BookOpen, Lightbulb } from 'lucide-react';

function ContentRenderer({ content }: { content: typeof HISTORICAL_SECTIONS[0]['content'] }) {
  return (
    <div className="space-y-3">
      {content.map((item, index) => {
        switch (item.type) {
          case 'text':
            return (
              <p key={index} className="text-sm text-slate-300 leading-relaxed">
                {item.content}
              </p>
            );
          case 'quote':
            return (
              <blockquote
                key={index}
                className="border-l-2 border-amber-500/50 pl-3 py-1 bg-slate-800/30 rounded-r"
              >
                <p className="text-sm text-slate-200 italic">"{item.content}"</p>
                {item.author && (
                  <footer className="text-xs text-amber-400 mt-1">
                    — {item.author}
                  </footer>
                )}
              </blockquote>
            );
          case 'list':
            return (
              <ul key={index} className="space-y-1 ml-3">
                {item.items?.map((listItem, listIndex) => (
                  <li key={listIndex} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-amber-400">•</span>
                    <span>{listItem}</span>
                  </li>
                ))}
              </ul>
            );
          case 'highlight':
            return (
              <div
                key={index}
                className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3"
              >
                <div className="flex items-start gap-2">
                  <Lightbulb className="h-4 w-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-slate-200">{item.content}</p>
                </div>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

export function HistoricalSection() {
  const [expandedSections, setExpandedSections] = useState<string[]>(['geocentric-context']);
  
  const toggleSection = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };
  
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <BookOpen className="h-4 w-4 text-amber-400" />
        <h2 className="text-lg font-bold text-white">Contexto Histórico</h2>
      </div>
      
      {HISTORICAL_SECTIONS.slice(0, 2).map((section) => (
        <Collapsible
          key={section.id}
          open={expandedSections.includes(section.id)}
          onOpenChange={() => toggleSection(section.id)}
        >
          <Card className="bg-slate-800/50 border-slate-700/50">
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-slate-700/20 transition-colors py-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm text-white flex items-center gap-2">
                    {expandedSections.includes(section.id) ? (
                      <ChevronDown className="h-4 w-4 text-amber-400" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-amber-400" />
                    )}
                    {section.title}
                  </CardTitle>
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="pt-0">
                <ContentRenderer content={section.content} />
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      ))}
    </div>
  );
}

export function CosmologySection() {
  return (
    <Card className="bg-slate-800/50 border-slate-700/50">
      <CardHeader className="py-3">
        <CardTitle className="text-sm text-white">El Modelo Heliocéntrico</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-slate-300">
          Copérnico situó al <strong className="text-amber-400">Sol cerca del centro</strong> del cosmos,
          con la <strong className="text-blue-400">Tierra</strong> como un planeta más realizando tres movimientos:
        </p>
        <ul className="space-y-1 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <span className="text-amber-400">1.</span>
            <span><strong>Rotación diaria:</strong> Giro sobre su eje (día/noche)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400">2.</span>
            <span><strong>Traslación anual:</strong> Órbita alrededor del Sol (estaciones)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400">3.</span>
            <span><strong>Declinación:</strong> Inclinación del eje (precesión)</span>
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}

export function CopernicusBioCard() {
  return null;
}

export function TimelineSection() {
  return null;
}
