import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ali Raza",
    rating: 5,
    text: "The Zinger Burger here is unmatched in Lahore! Crispy, perfectly spiced, and the fries are always hot. Highly recommended.",
    item: "Zinger Burger"
  },
  {
    name: "Sara Khan",
    rating: 5,
    text: "Ordered the Super Supreme Pizza for a family get-together. It was loaded with toppings and cheese. Delivery was super fast!",
    item: "Super Supreme Pizza"
  },
  {
    name: "Usman Tariq",
    rating: 5,
    text: "Their Tortilla Wrap is my go-to lunch. The atomic sauce has the perfect kick. Great value for money and always fresh.",
    item: "Tortilla Wrap"
  },
  {
    name: "Ayesha Mahmood",
    rating: 4,
    text: "The Family Meal-1 is a lifesaver when you have guests. Huge portions and everything tastes premium. Will order again.",
    item: "Family Meal-1"
  },
  {
    name: "Bilal Ahmed",
    rating: 5,
    text: "Best fast food joint near Bedian Road. The Peri-Peri pizza is a must-try. Clean packaging and friendly staff.",
    item: "Peri-Peri Pizza"
  }
];

export function Reviews() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % reviews.length);
  const prev = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            What Our <span className="text-primary">Kings</span> Say
          </motion.h2>
          <div className="flex justify-center gap-1 text-primary mb-4">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
          </div>
          <p className="text-muted-foreground">Loved by thousands across Lahore</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute top-0 left-0 -translate-x-4 -translate-y-8 text-primary/10">
            <Quote className="w-24 h-24 rotate-180" />
          </div>
          
          <div className="overflow-hidden relative min-h-[250px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="text-center px-8 md:px-16"
              >
                <p className="text-xl md:text-3xl font-light leading-relaxed text-foreground/90 mb-8 italic">
                  "{reviews[current].text}"
                </p>
                <div>
                  <h4 className="text-lg font-bold text-primary">{reviews[current].name}</h4>
                  <p className="text-sm text-muted-foreground uppercase tracking-widest mt-1">
                    Ordered: {reviews[current].item}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center items-center gap-4 mt-8">
            <button 
              onClick={prev}
              className="p-3 rounded-full bg-card border border-white/5 hover:border-primary/50 hover:bg-primary/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    current === idx ? "bg-primary w-8" : "bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="p-3 rounded-full bg-card border border-white/5 hover:border-primary/50 hover:bg-primary/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
