// No longer used, but kept to prevent wouter blank screens if imported
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="text-center space-y-6">
        <h1 className="text-8xl font-bold text-primary">404</h1>
        <p className="text-2xl font-light">Oops! Page not found.</p>
        <p className="text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
        <button 
          onClick={() => setLocation("/")}
          className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-all mt-4"
        >
          Return Home
        </button>
      </div>
    </div>
  );
}
