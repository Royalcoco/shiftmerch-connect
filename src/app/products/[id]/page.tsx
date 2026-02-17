
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Navigation } from '@/components/Navigation';
import { fetchProductById } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TransactionButton } from '@/components/TransactionButton';
import { AiMerchandisingAssistant } from '@/components/AiMerchandisingAssistant';
import { 
  FileText, 
  Settings, 
  HelpCircle, 
  ExternalLink, 
  ArrowLeft, 
  Download,
  ShieldCheck,
  Truck,
  Printer,
  History,
  Lock,
  Globe
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await fetchProductById(id);

  if (!product) {
    return notFound();
  }

  const isExternal = product.source === 'shift-blankett';

  return (
    <div className="min-h-screen bg-[#F2F5F9]">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-primary transition-colors bg-white px-4 py-2 rounded-full border shadow-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Exit Dossier
          </Link>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="bg-white gap-2 border shadow-sm">
              <Printer className="h-4 w-4" />
              Print File
            </Button>
            <Button variant="outline" size="sm" className="bg-white gap-2 border shadow-sm">
              <History className="h-4 w-4" />
              Version History
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Visual Side */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-[2.5rem] border shadow-sm overflow-hidden p-6 relative">
              <div className="absolute top-10 left-10 z-10">
                 <Badge className="bg-white/90 text-slate-900 border-slate-200 backdrop-blur-sm text-xs font-black px-3 py-1 uppercase tracking-widest shadow-lg">
                   {isExternal ? 'EXT-SB-44' : 'INT-CORP-01'}
                 </Badge>
              </div>
              <div className="relative aspect-[16/10] w-full rounded-[2rem] overflow-hidden border shadow-inner">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* AI Assistant Tool integration */}
            <AiMerchandisingAssistant product={product} />

            {/* Structured File View */}
            <div className="bg-white rounded-[2.5rem] border shadow-sm p-10">
              <header className="mb-10 pb-6 border-b-2 border-slate-100 flex justify-between items-end">
                <div>
                  <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-[0.2em] mb-2">
                    <FileText className="h-4 w-4" />
                    Technical Specification Dossier
                  </div>
                  <h2 className="text-4xl font-black font-headline tracking-tight text-slate-900 leading-none">
                    Asset Analysis: <span className="text-slate-400">#</span>{product.id}
                  </h2>
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-[10px] font-black uppercase text-slate-400">Security Clearance</p>
                  <p className="text-sm font-bold text-green-600 flex items-center gap-1 justify-end">
                    <Lock className="h-3 w-3" /> Level 1 Public
                  </p>
                </div>
              </header>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="inline-flex h-12 items-center justify-start rounded-xl bg-slate-100 p-1 text-slate-500 mb-10 w-full sm:w-auto">
                  <TabsTrigger value="overview" className="gap-2 px-6 rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-950 data-[state=active]:shadow-sm transition-all font-bold">
                    Executive Summary
                  </TabsTrigger>
                  <TabsTrigger value="specs" className="gap-2 px-6 rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-950 data-[state=active]:shadow-sm transition-all font-bold">
                    Data Matrix
                  </TabsTrigger>
                  <TabsTrigger value="docs" className="gap-2 px-6 rounded-lg data-[state=active]:bg-white data-[state=active]:text-slate-950 data-[state=active]:shadow-sm transition-all font-bold">
                    External Resources
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-10 animate-in fade-in slide-in-from-bottom-2">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                      <h3 className="text-xl font-black font-headline text-slate-900 border-l-4 border-primary pl-4 uppercase tracking-tighter">Product Narrative</h3>
                      <p className="text-slate-600 leading-relaxed text-lg">
                        {product.description}
                      </p>
                    </div>
                    <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-200">
                      <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                        <Globe className="h-3 w-3" /> Regional Availability
                      </h4>
                      <ul className="space-y-2 text-sm font-bold text-slate-600">
                        <li className="flex justify-between"><span>North America</span> <span className="text-green-600">✓</span></li>
                        <li className="flex justify-between"><span>European Union</span> <span className="text-green-600">✓</span></li>
                        <li className="flex justify-between"><span>APAC Region</span> <span className="text-amber-500">Waitlist</span></li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-primary" /> 
                      Validated Features & Selling Points
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {product.features?.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-700 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:border-primary transition-all group">
                          <div className="h-2 w-2 rounded-full bg-slate-200 group-hover:bg-primary transition-colors shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="specs" className="animate-in fade-in slide-in-from-bottom-2">
                  <div className="rounded-[2rem] border-2 border-slate-50 overflow-hidden shadow-inner bg-slate-50/30">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-slate-100/50">
                          <th className="px-8 py-5 text-left font-black uppercase text-xs tracking-widest text-slate-400 border-b">Parameter</th>
                          <th className="px-8 py-5 text-left font-black uppercase text-xs tracking-widest text-slate-400 border-b">Verified Value</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {product.specifications && Object.entries(product.specifications).map(([key, val]) => (
                          <tr key={key} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-8 py-5 font-bold text-slate-900 flex items-center gap-2">
                              <div className="h-1 w-1 rounded-full bg-primary" />
                              {key}
                            </td>
                            <td className="px-8 py-5 font-mono text-slate-500">{val}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </TabsContent>

                <TabsContent value="docs" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-white border-2 border-slate-50 rounded-3xl flex items-center justify-between hover:border-primary/50 transition-all shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-4 rounded-2xl text-primary">
                          <FileText className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-black text-slate-900 tracking-tight">Installation_Guide.pdf</p>
                          <p className="text-xs font-bold text-slate-400">PDF &bull; 4.8 MB &bull; v2.1</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl hover:bg-slate-50">
                        <Download className="h-5 w-5" />
                      </Button>
                    </div>
                    {product.userGuideUrl && (
                      <div className="p-6 bg-white border-2 border-slate-50 rounded-3xl flex items-center justify-between hover:border-accent/50 transition-all shadow-sm">
                        <div className="flex items-center gap-4">
                          <div className="bg-accent/10 p-4 rounded-2xl text-accent">
                            <ExternalLink className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="font-black text-slate-900 tracking-tight">API Support Portal</p>
                            <p className="text-xs font-bold text-slate-400">External Resource &bull; Shift Blankett</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-12 w-12 rounded-xl hover:bg-slate-50">
                          <ArrowLeft className="h-5 w-5 rotate-180" />
                        </Button>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Purchase Side */}
          <div className="lg:col-span-4 space-y-6 sticky top-24">
            <div className="bg-white rounded-[2.5rem] border shadow-sm p-10 space-y-8">
              <div className="space-y-4">
                <Badge variant={isExternal ? 'secondary' : 'default'} className="rounded-full px-4 py-1 font-black uppercase text-[10px] tracking-widest shadow-sm">
                  {isExternal ? 'External Network Call' : 'Internal Logistics Asset'}
                </Badge>
                <h1 className="text-3xl font-black font-headline tracking-tight text-slate-900 leading-tight">
                  {product.name}
                </h1>
                <div className="flex items-center gap-2 text-slate-400">
                  <div className="h-px flex-1 bg-slate-100" />
                  <span className="font-mono text-xs font-bold">CID: {product.id.toUpperCase()}</span>
                  <div className="h-px flex-1 bg-slate-100" />
                </div>
              </div>

              <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <History className="h-16 w-16 -rotate-12" />
                </div>
                <div className="relative z-10 flex items-end justify-between">
                  <div>
                    <p className="text-xs font-black uppercase text-slate-400 tracking-widest mb-1">Standard Unit Value</p>
                    <p className="text-5xl font-black text-primary font-headline tracking-tighter">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-green-100 text-green-700 border-green-200 mb-2 font-black uppercase text-[9px]">Inventory Locked</Badge>
                    <p className="text-xs text-slate-500 font-bold">Fulfillment: 48h</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm font-bold text-slate-600 bg-slate-50/50 p-4 rounded-2xl border border-slate-50">
                  <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary">
                    <Truck className="h-5 w-5" />
                  </div>
                  <span>Logistics: Tier 1 Global Priority</span>
                </div>
                <div className="flex items-center gap-4 text-sm font-bold text-slate-600 bg-slate-50/50 p-4 rounded-2xl border border-slate-50">
                  <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span>Encryption: 128-bit ADSL Modulo</span>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                {/* External Transaction Hand-off Module */}
                <TransactionButton productId={product.id} amount={product.price} />
                
                <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-wider">
                  Secure processing via exterior adsl modulo facto.
                </p>
              </div>
            </div>

            <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white space-y-4 shadow-xl">
              <h4 className="font-black font-headline text-lg tracking-tight">Need Assistance?</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Connect with our merchandise officers for specialized integration support.
              </p>
              <Button className="w-full bg-white text-slate-900 hover:bg-slate-200 font-black uppercase tracking-widest text-xs h-12">
                Contact Ops Support
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
