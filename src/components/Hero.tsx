import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';


const Hero = () => {
  const { t } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/hero-school.jpg')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90" />
      </div>

      {/* Decorative Element */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-gold/10 blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-mountain-blue/10 blur-3xl animate-float" style={{ animationDelay: '3s' }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-slide-up">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
          {t(
            'Empowering Karnali Through Excellence',
            'कर्णालीको शैक्षिक उन्नयनमा समर्पित'
          )}
        </h1>

        <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-8 leading-relaxed">
          {t(
            'Welcome to Shree Himalaya Secondary School, the first designated "Model School" in Dailekh District. Established in 1956, we blend seven decades of heritage with modern Civil Engineering and Management education.',
            'दैलेख जिल्लाकै पहिलो "नमूना विद्यालय" श्री हिमालय माध्यमिक विद्यालयमा यहाँहरूलाई स्वागत छ। वि.सं. २०१३ मा स्थापित यस विद्यालयले सात दशक लामो इतिहासलाई आत्मसात गर्दै आधुनिक सिभिल इन्जिनियरिङ र व्यवस्थापन संकाय मार्फत राष्ट्रका कर्णधारहरू उत्पादन गरिरहेको छ।'
          )}
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-10">
          <Button
            size="lg"
            className="bg-gold hover:bg-gold-light text-primary font-semibold px-8 shadow-gold transition-all hover:-translate-y-1"
          >
            {t('Admission Form', 'भर्ना फारम')}
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollToSection('contact')}
            className="border-2 border-crimson bg-crimson text-primary-foreground hover:bg-crimson/90 hover:border-crimson/90 font-semibold px-8"
          >
            {t('Contact Us', 'सम्पर्क गर्नुहोस्')}
          </Button>
        </div>

        {/* Notice Scroller */}
        <div className="max-w-4xl mx-auto bg-sky-light/95 backdrop-blur rounded-lg p-4 border-l-4 border-crimson shadow-card">
          <div className="flex items-center gap-2 text-crimson font-semibold text-sm mb-2">
            <Volume2 className="h-4 w-4" />
            <span>{t('Latest Notices', 'नवीनतम सूचना')}</span>
          </div>
          <div className="overflow-hidden">
            <p className="animate-scroll whitespace-nowrap text-foreground">
              {t(
                '• SEE Examination Results 2081 Released • Civil Engineering Admissions Open • Board Exams Schedule Available • New Computer Lab Inaugurated',
                '• एसइइ परीक्षा २०८१ को नतिजा प्रकाशित • सिभिल इन्जिनियरिङ भर्ना खुला • बोर्ड परीक्षा समय सारणी उपलब्ध • नयाँ कम्प्युटर ल्याब उद्घाटन'
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
