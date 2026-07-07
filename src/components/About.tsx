import { motion } from "framer-motion";
import { CheckCircle2, Clock, MapPin } from "lucide-react";

export function About() {
  const cards = [
    {
      icon: <CheckCircle2 className="w-8 h-8 text-primary" />,
      title: "100% Halal & Fresh",
      desc: "Premium quality ingredients prepared daily with strict hygiene standards."
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "Fast Delivery",
      desc: "Hot and crispy right to your door with minimal wait times."
    },
    {
      icon: <MapPin className="w-8 h-8 text-primary" />,
      title: "Local Favorite",
      desc: "Serving the Nadirabad, Phase-1 community with affordable, top-tier taste."
    }
  ];

  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
              <span className="text-xs font-semibold tracking-wide uppercase">Our Story</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Quality you can <span className="text-primary">taste.</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Fri-Kings Pizza & Fast Food, we believe that great food brings people together. Our mission is simple: serve mouth-watering, premium-quality fast food using only the freshest, 100% Halal ingredients. Whether you're craving a cheesy pizza, a juicy burger, or crispy fried chicken, we craft every order with passion and care.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With affordable prices, excellent customer service, and a commitment to hygiene, we've become Lahore's go-to spot for satisfying hunger cravings.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid gap-6"
          >
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className="flex gap-4 p-6 rounded-2xl bg-background border border-white/5 hover:border-primary/30 transition-colors group"
              >
                <div className="shrink-0 p-3 rounded-xl bg-card group-hover:bg-primary/10 transition-colors">
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                  <p className="text-muted-foreground">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
