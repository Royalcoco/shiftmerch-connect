
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg border-opacity-50">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          data-ai-hint={product.category.toLowerCase()}
        />
        <div className="absolute top-2 right-2">
          <Badge variant={product.source === 'internal' ? 'default' : 'secondary'} className="shadow-sm">
            {product.source === 'internal' ? 'Internal' : 'Shift Blankett'}
          </Badge>
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex flex-col gap-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
            {product.category}
          </p>
          <h3 className="text-lg font-bold line-clamp-1">{product.name}</h3>
          <p className="text-xl font-headline font-bold text-primary">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full justify-between group/btn" variant="outline">
          <Link href={`/products/${product.id}`}>
            View Details
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
