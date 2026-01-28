import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { id: 'about', en: 'About', ne: 'परिचय' },
    { id: 'programs', en: 'Programs', ne: 'कार्यक्रम' },
    { id: 'facilities', en: 'Facilities', ne: 'सुविधाहरू' },
    { id: 'contact', en: 'Contact', ne: 'सम्पर्क' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-hero shadow-elegant">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src="/school-logo.png"
              alt="Himalaya Secondary School Logo"
              className="h-12 w-auto object-contain bg-white rounded-md p-2"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-primary-foreground/90 hover:text-gold transition-colors font-medium text-sm"
              >
                {t(link.en, link.ne)}
              </button>
            ))}
            <Button
              onClick={toggleLanguage}
              variant="destructive"
              size="sm"
              className="bg-crimson hover:bg-crimson/90 font-semibold"
            >
              {language === 'en' ? 'नेपाली' : 'English'}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary-foreground p-2"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-primary-foreground/20 pt-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-primary-foreground/90 hover:text-gold transition-colors font-medium text-left"
                >
                  {t(link.en, link.ne)}
                </button>
              ))}
              <Button
                onClick={toggleLanguage}
                variant="destructive"
                size="sm"
                className="bg-crimson hover:bg-crimson/90 font-semibold w-fit"
              >
                {language === 'en' ? 'नेपाली' : 'English'}
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
