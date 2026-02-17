
import { Navigation } from '@/components/Navigation';
import { ProductCard } from '@/components/ProductCard';
import { fetchUnifiedCatalog } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Filter, Layers, Search, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default async function CatalogPage() {
  const products = await fetchUnifiedCatalog();

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F5F9]">
      <Navigation />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <header className="mb-10 space-y-4">
          <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
            <Layers className="h-4 w-4" />
            Unified Resource Portal
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-black font-headline tracking-tight md:text-5xl text-slate-900">
                ShiftMerch <span className="text-accent">Connect</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
                A professional bridge between internal merchandise assets and the premium external Shift Blankett catalog.
              </p>
            </div>
            
            <div className="hidden lg:flex items-center gap-4 bg-white p-4 rounded-xl border shadow-sm">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-background bg-slate-100 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/40/40`} alt="user" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-muted-foreground">Network Status</p>
                <p className="text-sm font-medium text-slate-900">1,240+ Active Merchants</p>
              </div>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-72 space-y-6">
            <div className="sticky top-24 space-y-6">
              <div className="p-6 rounded-2xl bg-white border shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b pb-4">
                  <h2 className="font-bold flex items-center gap-2 text-slate-800">
                    <Filter className="h-4 w-4 text-primary" />
                    Catalog Filters
                  </h2>
                  <button className="text-xs text-primary hover:underline font-semibold">Reset</button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-3 block">Data Origin</label>
                    <div className="space-y-3">
                      {['All Sources', 'Internal Logistics', 'Shift Blankett API'].map((source, idx) => (
                        <label key={source} className="flex items-center gap-3 text-sm cursor-pointer group transition-colors">
                          <div className="relative flex items-center justify-center">
                            <input 
                              type="radio" 
                              name="source" 
                              defaultChecked={idx === 0}
                              className="peer h-4 w-4 appearance-none rounded-full border border-slate-300 checked:border-primary checked:border-[5px] transition-all" 
                            />
                          </div>
                          <span className="text-slate-600 group-hover:text-primary transition-colors">{source}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-3 block">Market Category</label>
                    <div className="space-y-3">
                      {['Home & Living', 'Apparel', 'Travel Gear', 'Office Essentials'].map(cat => (
                        <label key={cat} className="flex items-center gap-3 text-sm cursor-pointer group transition-colors">
                          <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" />
                          <span className="text-slate-600 group-hover:text-primary transition-colors">{cat}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
                <h3 className="text-sm font-bold text-primary mb-2">Integration Active</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Successfully synced with External Shift Blankett API v4.2. Local inventory is up to date.
                </p>
                <Link href="#" className="text-xs font-black uppercase text-primary flex items-center gap-1 hover:gap-2 transition-all">
                  API Status <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {products.length === 0 && (
              <div className="py-32 text-center space-y-4 bg-white rounded-3xl border shadow-sm">
                <div className="bg-slate-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto border-2 border-dashed">
                  <Search className="h-10 w-10 text-slate-300" />
                </div>
                <h3 className="text-2xl font-black text-slate-800">No matches found</h3>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  The current integration filters yielded no results. Try broadening your search parameters.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t bg-white mt-20 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center space-x-2">
                <div className="bg-primary p-1.5 rounded-lg">
                  <ShoppingBag className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-black font-headline tracking-tight text-slate-900">ShiftMerch <span className="text-accent">Connect</span></span>
              </div>
              <p className="text-slate-500 max-w-md leading-relaxed">
                The world's most advanced unified merchandising platform. Seamlessly bridging internal inventory management with elite third-party suppliers through secure ADSL Modulo protocols.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><Link href="#" className="hover:text-primary transition-colors">Integration Guide</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">API Documentation</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Compliance Dossier</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Connect</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><Link href="#" className="hover:text-primary transition-colors">Support Portal</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Partner Network</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Status Dashboard</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-slate-400">
              &copy; 2025 ShiftMerch Connect. Engineered by LogistiCorp Group.
            </p>
            <div className="flex gap-8">
              <Link href="#" className="text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-tighter">Privacy Policy</Link>
              <Link href="#" className="text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-tighter">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
