import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

function Counter({ end, label, suffix = "" }: { end: number, label: string, suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 text-center">
      <div className="text-4xl md:text-6xl font-black text-primary mb-2 drop-shadow-sm">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

export function Statistics() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=2000&auto=format&fit=crop" 
          alt="Kitchen" 
          className="w-full h-full object-cover grayscale-[50%]"
        />
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
          <Counter end={5000} label="Happy Customers" suffix="+" />
          <Counter end={100} label="Menu Items" suffix="+" />
          <Counter end={4.9} label="Customer Rating" suffix="" />
          <Counter end={10} label="Years of Service" suffix="+" />
        </div>
      </div>
    </section>
  );
}
