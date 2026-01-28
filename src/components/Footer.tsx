import { useLanguage } from '@/contexts/LanguageContext';
import { Mountain } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { en: 'About Us', ne: 'हाम्रो बारेमा', id: 'about' },
    { en: 'Programs', ne: 'कार्यक्रम', id: 'programs' },
    { en: 'Facilities', ne: 'सुविधाहरू', id: 'facilities' },
    { en: 'Contact', ne: 'सम्पर्क', id: 'contact' },
    { en: 'Admissions', ne: 'भर्ना', id: '' },
    { en: 'Results', ne: 'नतिजा', id: '' },
  ];

  const scrollToSection = (id: string) => {
    if (id) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-[hsl(180_35%_8%)] border-t-4 border-crimson">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-6">
            <Mountain className="h-8 w-8 text-gold" />
            <div className="text-primary-foreground">
              <div className="font-heading font-bold text-xl text-gold">
                {t('Shree Himalaya Secondary School', 'श्री हिमालय माध्यमिक विद्यालय')}
              </div>
            </div>
          </div>

          {/* Address */}
          <p className="text-primary-foreground/80 mb-6">
            {t(
              'Dadimadi, Bhairabi-4, Dailekh, Karnali Province, Nepal',
              'डाडामाडी, भैरवी-४, दैलेख, कर्णाली प्रदेश, नेपाल'
            )}
          </p>

          {/* Quick Links */}
          <div className="flex flex-wrap gap-4 md:gap-6 justify-center mb-8">
            {quickLinks.map((link, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(link.id)}
                className="text-gold hover:text-crimson transition-colors text-sm"
              >
                {t(link.en, link.ne)}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-primary-foreground/20 mb-6" />

          {/* Copyright */}
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} {t(
              'Shree Himalaya Secondary School. All rights reserved.',
              'श्री हिमालय माध्यमिक विद्यालय। सर्वाधिकार सुरक्षित।'
            )}
          </p>
          <p className="text-primary-foreground/40 text-xs mt-2">
            {t(
              'The First Model School of Dailekh District',
              'दैलेख जिल्लाकै पहिलो नमूना विद्यालय'
            )}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
