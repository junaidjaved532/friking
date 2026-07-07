import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Zap, Heart, Star, Smile } from "lucide-react";

export function WhyChooseUs() {
  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-primary" />,
      title: "Fresh Ingredients",
      desc: "Sourced daily for the crispest, freshest taste in every bite."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "100% Halal",
      desc: "Strictly prepared using certified Zabiha Halal meats."
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Fast Delivery",
      desc: "Hot and ready at your doorstep right when you need it."
    },
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      title: "Affordable Prices",
      desc: "Premium taste shouldn't break the bank. Great value guaranteed."
    },
    {
      icon: <Star className="w-8 h-8 text-primary" />,
      title: "Premium Taste",
      desc: "Our secret spice blends make every meal unforgettable."
    },
    {
      icon: <Smile className="w-8 h-8 text-primary" />,
      title: "Friendly Staff",
      desc: "Served with a smile, because you're treated like royalty."
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Why Choose <span className="text-primary">Fri-Kings?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            It's more than just fast food. It's a commitment to quality.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-colors group flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform group-hover:bg-primary group-hover:text-primary-foreground text-primary shadow-[0_0_15px_rgba(244,180,0,0)] group-hover:shadow-[0_0_20px_rgba(244,180,0,0.3)]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
