export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  etymology?: string;
  historicalContext?: string;
  relatedTerms?: string[];
}

export const GLOSSARY: GlossaryTerm[] = [
  {
    id: 'copernico',
    term: 'Copérnico',
    definition: 'Nicolás Copérnico (1473-1543) fue un astrónomo polaco que desarrolló el modelo heliocéntrico del universo. Su obra "De revolutionibus orbium coelestium" (1543) transformó la astronomía al situar al Sol cerca del centro del cosmos y a la Tierra como un planeta más en movimiento.',
    etymology: 'Del latín Copernicus, forma latinizada del apellido polaco Kopernik.',
    historicalContext: 'Copérnico estudió en las universidades de Cracovia, Bolonia y Padua. Fue canónigo de la catedral de Frauenburg y desarrolló su teoría durante décadas antes de publicarla. Su modelo explicaba fenómenos astronómicos de forma más elegante que el geocentrismo ptolemaico.',
    relatedTerms: ['heliocentrismo', 'revolucion-cientifica', 'universidades'],
  },
  {
    id: 'heliocentrismo',
    term: 'Heliocentrismo',
    definition: 'Modelo cosmológico que sitúa al Sol en el centro del universo (o del sistema solar), con la Tierra y los demás planetas girando a su alrededor. El heliocentrismo de Copérnico representó un cambio revolucionario en la concepción del cosmos.',
    etymology: 'Del griego ἥλιος (hēlios, "Sol") y κέντρον (kentron, "centro").',
    historicalContext: 'Aunque propuesto por Aristarco de Samos en la antigüedad, fue Copérnico quien desarrolló un modelo heliocéntrico matemáticamente completo en el siglo XVI.',
    relatedTerms: ['geocentrismo', 'copernico', 'revolucion-cientifica'],
  },
  {
    id: 'geocentrismo',
    term: 'Geocentrismo',
    definition: 'Modelo cosmológico que sitúa a la Tierra en el centro del universo, con el Sol, la Luna, los planetas y las estrellas girando a su alrededor. Fue el modelo dominante desde la antigüedad hasta el siglo XVI.',
    etymology: 'Del griego γῆ (gē, "Tierra") y κέντρον (kentron, "centro").',
    historicalContext: 'Desarrollado por Aristóteles y perfeccionado por Ptolomeo, el geocentrismo era consistente con la experiencia sensorial cotidiana y con la filosofía natural aristotélica.',
    relatedTerms: ['heliocentrismo'],
  },
  {
    id: 'esfera-celeste',
    term: 'Esfera celeste',
    definition: 'Esfera imaginaria de radio arbitrario en cuya superficie parecen situarse las estrellas. En la cosmología antigua y medieval, era una esfera real que contenía las estrellas "fijas" (que no cambian de posición relativa), a diferencia de los planetas o "estrellas errantes".',
    etymology: 'Del latín caelestis ("celestial"), derivado de caelum ("cielo").',
    historicalContext: 'Copérnico mantuvo la idea de la esfera de las estrellas fijas como límite del cosmos, aunque situándola mucho más lejos que en el geocentrismo.',
    relatedTerms: ['heliocentrismo'],
  },
  {
    id: 'parsimonia',
    term: 'Parsimonia',
    definition: 'Principio metodológico según el cual, entre explicaciones equivalentes, debe preferirse la más simple. También conocido como "navaja de Ockham". La parsimonia fue un argumento a favor del heliocentrismo: explicaba los mismos fenómenos con menos entidades y movimientos.',
    etymology: 'Del latín parsimonia ("economía", "ahorro").',
    historicalContext: 'Copérnico argumentó que su sistema era más parsimonioso porque explicaba los fenómenos astronómicos de forma más simple que el complejo sistema de epiciclos ptolemaico.',
    relatedTerms: ['copernico', 'revolucion-cientifica'],
  },
  {
    id: 'revolucion-cientifica',
    term: 'Revolución científica',
    definition: 'Período de transformación del pensamiento científico (siglos XVI-XVII) en el que la visión medieval del universo fue reemplazada por una nueva concepción basada en la observación empírica y el método matemático. El heliocentrismo de Copérnico fue uno de sus iniciadores fundamentales.',
    etymology: 'Del latín revolutio ("vuelta", "cambio") y scientia ("conocimiento").',
    historicalContext: 'La revolución científica comenzó con Copérnico y continuó con Kepler, Galileo y Newton. El heliocentrismo abrió el camino para una nueva física que explicaría el movimiento de los planetas mediante leyes naturales, culminando en la ley de gravitación universal.',
    relatedTerms: ['copernico', 'heliocentrismo', 'universidades'],
  },
  {
    id: 'universidades',
    term: 'Universidades',
    definition: 'Instituciones educativas medievales que jugaron un papel crucial en la transmisión y desarrollo del conocimiento. El auge de las universidades en los siglos XII-XVI creó un ambiente intelectual propicio para el debate astronómico y la propuesta de nuevos modelos cosmológicos.',
    etymology: 'Del latín universitas ("totalidad", "comunidad").',
    historicalContext: 'Copérnico se formó en las universidades de Cracovia, Bolonia, Padua y Ferrara. Estas instituciones permitían el acceso a textos antiguos, el debate académico y la formación matemática necesaria para desarrollar nuevas teorías astronómicas. El humanismo renacentista, presente en estas universidades, fomentaba el cuestionamiento de autoridades antiguas.',
    relatedTerms: ['copernico', 'revolucion-cientifica'],
  },
  {
    id: 'de-revolutionibus',
    term: 'De revolutionibus orbium coelestium',
    definition: 'Obra principal de Nicolás Copérnico, publicada en 1543, el año de su muerte. Su título completo es "Sobre las revoluciones de las esferas celestes" y en ella expone su modelo heliocéntrico del cosmos.',
    etymology: 'Latín: "Sobre las revoluciones de las esferas celestes".',
    historicalContext: 'Copérnico trabajó en su obra durante décadas antes de publicarla. El libro incluía un prefacio anónimo (de Andreas Osiander) que presentaba el heliocentrismo como una hipótesis matemática conveniente, no como una descripción de la realidad.',
    relatedTerms: ['copernico', 'heliocentrismo'],
  },
  {
    id: 'aristotelismo',
    term: 'Filosofía natural aristotélica',
    definition: 'Sistema filosófico desarrollado por Aristóteles (siglo IV a.C.) que dominó el pensamiento europeo hasta la Revolución Científica. Incluía principios como: la Tierra como centro natural de los elementos pesados, la separación entre mundo sublunar (cambiante) y supralunar (perfecto), y el movimiento circular como movimiento natural de los cuerpos celestes.',
    etymology: 'De Aristóteles, filósofo griego (384-322 a.C.).',
    historicalContext: 'El aristotelismo proporcionó el marco conceptual dentro del cual trabajaron tanto los astrónomos ptolemaicos como Copérnico. Este último mantenía muchos supuestos aristotélicos, como el movimiento circular perfecto de los planetas.',
    relatedTerms: ['geocentrismo', 'revolucion-cientifica'],
  },
  {
    id: 'ptolomeo',
    term: 'Sistema ptolemaico',
    definition: 'Modelo cosmológico geocéntrico desarrollado por Claudio Ptolomeo (siglo II d.C.) en su obra "Almagesto". Fue el modelo astronómico estándar durante más de 1400 años hasta ser cuestionado por Copérnico.',
    etymology: 'De Claudio Ptolomeo, astrónomo greco-egipcio (c. 100-170 d.C.).',
    historicalContext: 'El sistema ptolemaico fue el modelo astronómico estándar durante más de 1400 años. Su complejidad creciente fue uno de los motivos que llevó a Copérnico a buscar una alternativa más simple.',
    relatedTerms: ['geocentrismo'],
  },
  {
    id: 'excéntrica',
    term: 'Excéntrica',
    definition: 'Órbita o círculo cuyo centro no coincide con el centro de la Tierra (en el geocentrismo) o con el centro del universo. Tanto Ptolomeo como Copérnico usaron excéntricas para mejorar la precisión de sus modelos.',
    etymology: 'Del griego ἔκκεντρος (ékkentros), "fuera del centro".',
    historicalContext: 'La excéntrica era necesaria porque los planetas no se mueven a velocidad constante en sus órbitas. Copérnico situó el Sol cerca, pero no exactamente, en el centro de las órbitas planetarias.',
    relatedTerms: ['heliocentrismo', 'geocentrismo'],
  },
];

export function findTermById(id: string): GlossaryTerm | undefined {
  return GLOSSARY.find(term => term.id === id);
}

export function findTermByName(name: string): GlossaryTerm | undefined {
  const normalizedName = name.toLowerCase().trim();
  return GLOSSARY.find(term => 
    term.term.toLowerCase() === normalizedName ||
    term.id === normalizedName.replace(/\s+/g, '-')
  );
}

// Function to highlight glossary terms in text
export function highlightTermsInText(text: string): Array<{ type: 'text' | 'term'; content: string; termId?: string }> {
  const sortedTerms = [...GLOSSARY].sort((a, b) => b.term.length - a.term.length);
  let result: Array<{ type: 'text' | 'term'; content: string; termId?: string }> = [{ type: 'text', content: text }];
  
  for (const glossaryTerm of sortedTerms) {
    const regex = new RegExp(`\\b(${escapeRegex(glossaryTerm.term)})\\b`, 'gi');
    
    result = result.flatMap(segment => {
      if (segment.type === 'term') return segment;
      
      const parts = segment.content.split(regex);
      return parts.map(part => {
        if (part.toLowerCase() === glossaryTerm.term.toLowerCase()) {
          return { type: 'term' as const, content: part, termId: glossaryTerm.id };
        }
        return { type: 'text' as const, content: part };
      });
    });
  }
  
  return result;
}

function escapeRegex(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
