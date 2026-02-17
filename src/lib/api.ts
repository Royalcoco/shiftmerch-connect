
import type { Product } from './types';
import data from '@/app/lib/placeholder-images.json';

const { placeholderImages } = data;

const getImageUrl = (id: string) => placeholderImages.find(img => img.id === id)?.imageUrl || `https://picsum.photos/seed/${id}/800/600`;

const INTERNAL_CATALOG: Product[] = [
  {
    id: 'int-1',
    name: 'ShiftMerch Classic Hoodie',
    category: 'Apparel',
    price: 45.00,
    description: 'The definitive hoodie for the modern merchandiser. Soft, durable, and stylish for everyday office wear.',
    imageUrl: getImageUrl('merch-1'),
    source: 'internal',
    features: ['80% Cotton, 20% Polyester', 'Embroidered logo', 'Kangaroo pocket'],
    specifications: { 'Weight': '350gsm', 'Fit': 'Unisex', 'Origin': 'Internal Store' }
  },
  {
    id: 'int-2',
    name: 'Merch Master Mug',
    category: 'Kitchenware',
    price: 15.00,
    description: 'Perfect for long strategy sessions. Ceramic with a matte finish and heat-retention properties.',
    imageUrl: getImageUrl('merch-2'),
    source: 'internal',
    features: ['Dishwasher safe', 'Microwave safe', '12oz capacity'],
    specifications: { 'Material': 'Ceramic', 'Coating': 'Matte', 'Source': 'Global Merch Hub' }
  },
  {
    id: 'int-3',
    name: 'Shift Flow Water Bottle',
    category: 'Accessories',
    price: 28.00,
    description: 'Stay hydrated during inventory shifts. Insulated stainless steel with a sleek profile.',
    imageUrl: getImageUrl('merch-3'),
    source: 'internal',
    features: ['Vacuum insulated', 'Leak-proof lid', 'BPA free'],
    specifications: { 'Material': 'Stainless Steel', 'Capacity': '500ml', 'Thermal Rating': '12h Hot / 24h Cold' }
  }
];

const SHIFT_BLANKETT_API: Product[] = [
  {
    id: 'sb-1',
    name: 'Arctic Shift Blanket',
    category: 'Home',
    price: 89.99,
    description: 'Extra thick wool blanket designed for maximum warmth in extreme conditions. Part of the external Shift Blankett premium line.',
    imageUrl: getImageUrl('blanket-1'),
    source: 'shift-blankett',
    features: ['Pure merino wool', 'Hand-stitched edges', 'Flame resistant'],
    specifications: { 'Size': 'Queen', 'Warmth': 'Level 5', 'Vendor': 'Shift Blankett External' },
    userGuideUrl: '#'
  },
  {
    id: 'sb-2',
    name: 'Summer Breeze Throw',
    category: 'Home',
    price: 49.99,
    description: 'Lightweight cotton throw perfect for breezy summer evenings or home office layering.',
    imageUrl: getImageUrl('blanket-2'),
    source: 'shift-blankett',
    features: ['100% Organic cotton', 'Breathable weave', 'Pre-shrunk'],
    specifications: { 'Size': 'Single', 'Weight': 'Light', 'Style': 'Herringbone' }
  },
  {
    id: 'sb-3',
    name: 'Nomad Travel Fleece',
    category: 'Outdoor',
    price: 35.00,
    description: 'Compact and quick-drying fleece blanket for travelers and campers who value mobility.',
    imageUrl: getImageUrl('blanket-3'),
    source: 'shift-blankett',
    features: ['Micro-fleece technology', 'Integrated carrying strap', 'Stain resistant'],
    specifications: { 'Packed Size': '15x20cm', 'Material': 'Polyester Fleece', 'Drying': 'Fast-Dry' }
  },
  {
    id: 'sb-4',
    name: 'Deep Sleep Weighted',
    category: 'Home',
    price: 129.00,
    description: 'Engineered for relaxation. Uses external sensory-weighted technology from the Blankett series.',
    imageUrl: getImageUrl('blanket-4'),
    source: 'shift-blankett',
    features: ['Glass bead filling', 'Soft quilted cover', 'Stress reduction'],
    specifications: { 'Weight': '7kg', 'Cover': 'Velvet', 'Vendor': 'External API 4.0' }
  }
];

export async function fetchUnifiedCatalog(): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 800));
  return [...INTERNAL_CATALOG, ...SHIFT_BLANKETT_API];
}

export async function fetchProductById(id: string): Promise<Product | undefined> {
  const all = await fetchUnifiedCatalog();
  return all.find(p => p.id === id);
}

export async function processTransaction(payload: { productId: string; amount: number }) {
  await new Promise(resolve => setTimeout(resolve, 1500));
  return { success: true, transactionId: `TX-${Math.random().toString(36).substring(2, 11).toUpperCase()}` };
}
