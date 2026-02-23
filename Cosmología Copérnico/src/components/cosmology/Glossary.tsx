'use client';

import { useState, useMemo } from 'react';
import { GLOSSARY, GlossaryTerm } from '@/data/glossary';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, BookOpen, ChevronRight, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export function GlossaryButton() {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTerm, setSelectedTerm] = useState<GlossaryTerm | null>(null);
  
  const filteredTerms = useMemo(() => {
    if (!searchTerm) return GLOSSARY;
    const lowerSearch = searchTerm.toLowerCase();
    return GLOSSARY.filter(
      (term) =>
        term.term.toLowerCase().includes(lowerSearch) ||
        term.definition.toLowerCase().includes(lowerSearch)
    );
  }, [searchTerm]);
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="bg-slate-800 border-slate-600 hover:bg-slate-700"
        >
          <BookOpen className="h-4 w-4 mr-2" />
          Glosario
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl bg-slate-900 border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2 text-base">
            <BookOpen className="h-4 w-4 text-amber-400" />
            Glosario
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex gap-3 mt-2">
          {/* Term list */}
          <div className="flex-1">
            <div className="relative mb-2">
              <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3 w-3 text-slate-400" />
              <Input
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 h-8 bg-slate-800 border-slate-600 text-white text-sm"
              />
            </div>
            
            <ScrollArea className="h-[280px]">
              <div className="space-y-0.5">
                {filteredTerms.map((term) => (
                  <button
                    key={term.id}
                    onClick={() => setSelectedTerm(term)}
                    className={`w-full text-left px-2 py-1.5 rounded text-sm transition-colors flex items-center justify-between ${
                      selectedTerm?.id === term.id
                        ? 'bg-amber-600/20 border border-amber-600/50'
                        : 'hover:bg-slate-800'
                    }`}
                  >
                    <span className="text-white">{term.term}</span>
                    <ChevronRight className="h-3 w-3 text-slate-400" />
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
          
          {/* Term detail */}
          <div className="flex-1 bg-slate-800/50 rounded-lg p-3">
            {selectedTerm ? (
              <div className="space-y-2">
                <div>
                  <h3 className="text-base font-bold text-white">{selectedTerm.term}</h3>
                  {selectedTerm.etymology && (
                    <p className="text-xs text-slate-400 italic">{selectedTerm.etymology}</p>
                  )}
                </div>
                
                <p className="text-sm text-slate-300">{selectedTerm.definition}</p>
                
                {selectedTerm.relatedTerms && selectedTerm.relatedTerms.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {selectedTerm.relatedTerms.slice(0, 3).map((relatedId) => {
                      const related = GLOSSARY.find((t) => t.id === relatedId);
                      if (!related) return null;
                      return (
                        <Badge
                          key={relatedId}
                          variant="outline"
                          className="bg-slate-700/50 border-slate-600 cursor-pointer hover:bg-slate-600 text-xs"
                          onClick={() => setSelectedTerm(related)}
                        >
                          {related.term}
                        </Badge>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-500 text-sm">
                <p>Selecciona un término</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Inline glossary term with tooltip
interface GlossaryTermInlineProps {
  termId: string;
  children: React.ReactNode;
}

export function GlossaryTermInline({ termId, children }: GlossaryTermInlineProps) {
  const term = GLOSSARY.find((t) => t.id === termId);
  
  if (!term) {
    return <>{children}</>;
  }
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="underline decoration-dotted decoration-amber-400 text-amber-300 cursor-help">
            {children}
          </span>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs bg-slate-800 border-slate-600">
          <p className="font-semibold text-white text-sm">{term.term}</p>
          <p className="text-xs text-slate-300 mt-1">{term.definition}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
