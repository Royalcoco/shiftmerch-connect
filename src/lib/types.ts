
export type ProductSource = 'internal' | 'shift-blankett';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
  source: ProductSource;
  features?: string[];
  specifications?: Record<string, string>;
  userGuideUrl?: string;
}

export interface TransactionPayload {
  productId: string;
  amount: number;
  timestamp: string;
  status: 'pending' | 'success' | 'failed';
}
