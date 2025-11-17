import { useState, useEffect } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 items-center h-20 gap-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-16 h-16 rounded-md object-contain">
             <img src={logo} alt="logo" />
            </div>
          </div>

          {/* School Name */}
          <div className="text-center">
            <h1 className="text-sm md:text-lg font-bold text-foreground leading-tight">
              École de Pilotage Moto
              <br />
              <span className="text-primary">Antiga Team33accessoires</span>
            </h1>
          </div>

          {/* Sheet Trigger */}
          <div className="flex justify-end">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-full">
                <SheetHeader>
                  <div className="flex items-start justify-start flex-col w-full mb-8">
                    <SheetTitle className="text-3xl font-bold text-primary">Menu</SheetTitle>
                   
                  </div>
                </SheetHeader>
                <div className="flex flex-col gap-6 mt-8">
                  <button
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-left text-2xl font-semibold hover:text-primary transition-all duration-300 hover:translate-x-2 py-4 border-b"
                  >
                    Welcome
                  </button>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="text-left text-2xl font-semibold hover:text-primary transition-all duration-300 hover:translate-x-2 py-4 border-b"
                  >
                    Online Booking
                  </button>
                  <button
                    onClick={() => scrollToSection('courses')}
                    className="text-left text-2xl font-semibold hover:text-primary transition-all duration-300 hover:translate-x-2 py-4 border-b"
                  >
                    List of Programs
                  </button>
                  <button
                    onClick={() => scrollToSection('shop')}
                    className="text-left text-2xl font-semibold hover:text-primary transition-all duration-300 hover:translate-x-2 py-4 border-b"
                  >
                    Shop
                  </button>
                  <button
                    onClick={() => scrollToSection('events')}
                    className="text-left text-2xl font-semibold hover:text-primary transition-all duration-300 hover:translate-x-2 py-4 border-b"
                  >
                    Events
                  </button>
                  

                   <Button className="   "
                      variant="outline"
                      size="icon"
                      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    >
                      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                      <span className="sr-only">Toggle theme</span>
                    </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
