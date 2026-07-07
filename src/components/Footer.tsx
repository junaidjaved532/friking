import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary tracking-tight">Fri-Kings</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Serving Lahore's Favorite Pizza, Burgers, Shawarma, Wraps & Fast Food. Fresh, crispy, and deliciously made just for you.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors border border-white/5">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors border border-white/5">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors border border-white/5">
                <FaTiktok className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>0303-4855533</li>
              <li>0330-4355533</li>
              <li>Bedian Road, Near Pakistan Pharmacy</li>
              <li>Phase-1 Nadirabad, Lahore</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Monday - Sunday</span>
                <span className="font-medium text-foreground">11:00 AM - 2:00 AM</span>
              </li>
              <li className="pt-2 text-primary text-xs font-semibold">
                Delivery Available
              </li>
              <li className="text-xs">
                Minimum Order: Rs. 80/-
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="text-center pt-8 border-t border-white/5 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Fri-Kings Pizza & Fast Food. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
