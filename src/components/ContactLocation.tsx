import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function ContactLocation() {
  return (
    <section id="contact" className="py-24 bg-card relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Contact Info & Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl font-bold mb-4">Get In <span className="text-primary">Touch</span></h2>
              <p className="text-muted-foreground">Have a question or want to place a large order? Reach out to us.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Location</h4>
                  <p className="text-muted-foreground">Bedian Road, Near Pakistan Pharmacy & Mian Bakers, Phase-1 Nadirabad, Lahore, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone & WhatsApp</h4>
                  <p className="text-muted-foreground">0303-4855533</p>
                  <p className="text-muted-foreground">0330-4355533</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                  <p className="text-muted-foreground">Open Daily: 11:00 AM – 2:00 AM</p>
                </div>
              </div>
            </div>

            <form className="space-y-4 pt-6 border-t border-white/10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors"
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  className="bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <textarea 
                placeholder="Message" 
                rows={4}
                className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors resize-none"
              ></textarea>
              <button 
                type="submit"
                className="bg-primary text-primary-foreground font-bold px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors w-full md:w-auto"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Map */}
          <motion.div
            id="location"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-full min-h-[400px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative group"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.5!2d74.35!3d31.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBedian+Road+Lahore!5e0!3m2!1sen!2s!4v1" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(85%)' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 transition-all duration-500 group-hover:filter-none"
            ></iframe>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-11/12 max-w-sm">
              <a 
                href="https://maps.google.com/?q=Bedian+Road+Nadirabad+Lahore" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-background/90 backdrop-blur-md border border-white/20 text-foreground py-3 px-6 rounded-full font-semibold hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-lg"
              >
                <MapPin className="w-5 h-5" />
                Get Directions
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
