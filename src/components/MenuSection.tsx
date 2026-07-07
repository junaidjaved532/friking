import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Info } from "lucide-react";
import { menuData, MenuCategory } from "@/data/menuData";

const categories: MenuCategory[] = [
  "Pizza",
  "Burgers",
  "Shawarma, Wraps & Pratha",
  "Fries",
  "Wings & Chicken",
  "Family Deals",
  "Side Orders"
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMenu = useMemo(() => {
    return menuData.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="menu" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4"
          >
            <span className="text-xs font-semibold tracking-wide uppercase">Discover</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Our Full <span className="text-primary">Menu</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Minimum Delivery Charges: Rs. 80/-
          </motion.p>
        </div>

        {/* Sticky Filter & Search Bar */}
        <div className="sticky top-20 z-30 bg-background/95 backdrop-blur-md py-4 border-b border-white/5 mb-8 -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="w-full md:w-auto overflow-x-auto scrollbar-hide pb-2 md:pb-0">
              <div className="flex gap-2 min-w-max">
                <button
                  onClick={() => setActiveCategory("All")}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    activeCategory === "All" 
                      ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(244,180,0,0.3)]" 
                      : "bg-card text-foreground hover:bg-card/80 border border-white/5"
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                      activeCategory === cat 
                        ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(244,180,0,0.3)]" 
                        : "bg-card text-foreground hover:bg-card/80 border border-white/5"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="relative w-full md:w-64 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-card border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(244,180,0,0.15)]"
              >
                <div className="relative h-48 overflow-hidden bg-muted">
                  {item.image && (
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                  )}
                  {item.special && (
                    <div className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      Special
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-4 text-sm font-semibold text-primary drop-shadow-md">
                    {item.category}
                  </div>
                </div>
                
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{item.name}</h3>
                  {item.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-grow">
                      {item.description}
                    </p>
                  )}
                  
                  {!item.description && <div className="flex-grow mb-4" />}

                  <div className="mt-auto space-y-4">
                    {item.prices && item.prices.length > 0 ? (
                      <div className="flex flex-wrap gap-2 text-sm">
                        {item.prices.map((p, i) => (
                          <div key={i} className="bg-background px-2.5 py-1 rounded-md border border-white/5 flex flex-col">
                            <span className="text-xs text-muted-foreground">{p.size}</span>
                            <span className="font-bold">Rs. {p.price}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="font-bold text-xl">
                        {typeof item.price === 'number' ? `Rs. ${item.price}` : item.price}
                      </div>
                    )}

                    <a
                      href="tel:03034855533"
                      className="block w-full text-center bg-white/5 hover:bg-primary hover:text-primary-foreground text-foreground border border-white/10 hover:border-primary py-2.5 rounded-xl font-semibold transition-all active:scale-95"
                    >
                      Order Now
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredMenu.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center text-muted-foreground flex flex-col items-center"
          >
            <Info className="w-12 h-12 mb-4 opacity-50" />
            <p className="text-xl">No items found matching your search.</p>
            <button 
              onClick={() => {setSearchQuery(""); setActiveCategory("All");}}
              className="mt-4 text-primary hover:underline"
            >
              Clear filters
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
}
