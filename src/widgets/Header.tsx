import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  scrollProgress: number;
}

export function Header({ activeSection, scrollProgress }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'process', label: 'Process' },
    { id: 'benefits', label: 'Benefits' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-500"
      initial={{ backgroundColor: 'rgba(250, 249, 247, 0)' }}
      animate={{
        backgroundColor: isScrolled ? 'rgba(250, 249, 247, 0.95)' : 'rgba(250, 249, 247, 0)',
        backdropFilter: isScrolled ? 'blur(20px)' : 'blur(0px)',
      }}
      style={{
        borderBottom: isScrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent',
      }}
    >
      <div className="max-w-[1600px] mx-auto px-8 lg:px-16 py-6 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="text-2xl tracking-tight cursor-pointer"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        >
          <span className="font-light">PURE</span>
          <span className="font-normal">ESSENCE</span>
        </motion.div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-12">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              className="relative text-sm tracking-wide uppercase cursor-pointer"
              whileHover={{ x: 2 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <span className={`transition-colors duration-300 ${
                activeSection === item.id ? 'text-black' : 'text-black/50'
              }`}>
                {item.label}
              </span>
              
              {/* Active indicator */}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -bottom-1 left-0 right-0 h-[1px] bg-black"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              
              {/* Hover effect */}
              {hoveredItem === item.id && activeSection !== item.id && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  className="absolute -bottom-1 left-0 right-0 h-[1px] bg-black/30"
                  transition={{ duration: 0.2 }}
                />
              )}
            </motion.button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="absolute top-full right-8 mt-4 bg-white shadow-2xl rounded-lg p-6 min-w-[200px]"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => {
                      scrollToSection(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-left text-sm tracking-wide uppercase"
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  >
                    <span className={`transition-colors duration-300 ${
                      activeSection === item.id ? 'text-black' : 'text-black/50'
                    }`}>
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-black/5">
          <motion.div
            className="h-full bg-black/20"
            style={{ width: `${scrollProgress * 100}%` }}
            transition={{ ease: 'linear' }}
          />
        </div>
      </div>
    </motion.header>
  );
}