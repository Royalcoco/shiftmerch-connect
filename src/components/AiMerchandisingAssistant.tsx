
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Sparkles, Loader2, ListChecks, FileText } from 'lucide-react';
import { generateProductDescription } from '@/ai/flows/generate-product-description';
import { extractProductFeatures } from '@/ai/flows/extract-product-features';
import type { Product } from '@/lib/types';

interface AiMerchandisingAssistantProps {
  product: Product;
}

export function AiMerchandisingAssistant({ product }: AiMerchandisingAssistantProps) {
  const [loadingDesc, setLoadingDesc] = useState(false);
  const [loadingFeatures, setLoadingFeatures] = useState(false);
  const [newDesc, setNewDesc] = useState<string | null>(null);
  const [newFeatures, setNewFeatures] = useState<string[] | null>(null);

  const handleRegenDescription = async () => {
    setLoadingDesc(true);
    try {
      const result = await generateProductDescription({
        productName: product.name,
        category: product.category,
        existingDescription: product.description,
        features: product.features || [],
        keywords: ['premium', 'professional', 'merchandise']
      });
      setNewDesc(result.description);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingDesc(false);
    }
  };

  const handleExtractFeatures = async () => {
    setLoadingFeatures(true);
    try {
      const result = await extractProductFeatures({
        productDescription: product.description
      });
      setNewFeatures(result.features);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingFeatures(false);
    }
  };

  return (
    <Card className="border-accent/30 bg-accent/5 overflow-hidden">
      <CardHeader className="bg-accent/10 py-3">
        <CardTitle className="text-sm font-bold flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          AI Merchandising Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" onClick={handleRegenDescription} disabled={loadingDesc}>
            {loadingDesc ? <Loader2 className="h-3 w-3 animate-spin mr-2" /> : <FileText className="h-3 w-3 mr-2" />}
            Optimize Copy
          </Button>
          <Button variant="outline" size="sm" onClick={handleExtractFeatures} disabled={loadingFeatures}>
            {loadingFeatures ? <Loader2 className="h-3 w-3 animate-spin mr-2" /> : <ListChecks className="h-3 w-3 mr-2" />}
            Extract Specs
          </Button>
        </div>

        {newDesc && (
          <div className="text-sm border-l-2 border-accent pl-3 py-1 animate-in fade-in slide-in-from-left-2">
            <p className="font-bold text-xs uppercase text-accent mb-1">Generated Description:</p>
            <p className="italic text-muted-foreground">{newDesc}</p>
          </div>
        )}

        {newFeatures && (
          <div className="text-sm border-l-2 border-accent pl-3 py-1 animate-in fade-in slide-in-from-left-2">
            <p className="font-bold text-xs uppercase text-accent mb-1">Extracted Features:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              {newFeatures.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
