import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Activity } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: "Introduction", href: "#introduction" },
    { name: "Applications", href: "#applications" },
    { name: "Benefits", href: "#benefits" },
    { name: "Challenges", href: "#challenges" },
    { name: "Future", href: "#future" },
  ];

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-6 py-4",
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-shadow">
            <Activity className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-foreground">
            Medi<span className="text-primary">AI</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full py-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a 
          href="#applications"
          className="hidden md:inline-flex px-5 py-2.5 rounded-full bg-primary/10 text-primary font-medium text-sm hover:bg-primary hover:text-white transition-colors duration-300 items-center justify-center"
        >
          Explore Use Cases
        </a>
      </div>
    </motion.header>
  );
}
