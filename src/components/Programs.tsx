import { useLanguage } from '@/contexts/LanguageContext';
import { BookOpen, Briefcase, GraduationCap, HardHat } from 'lucide-react';

const Programs = () => {
  const { t } = useLanguage();

  const programs = [
    {
      icon: BookOpen,
      titleEn: 'School Level (Nursery - Grade 10)',
      titleNe: 'विद्यालय तह (नर्सरी - कक्षा १०)',
      descEn: 'A robust curriculum following the National Framework, emphasizing English language proficiency and computer literacy from an early age. Includes science education, mathematics, and cultural awareness.',
      descNe: 'राष्ट्रिय पाठ्यक्रम ढाँचा अनुसार अंग्रेजी र कम्प्युटर शिक्षामा विशेष जोड। विज्ञान शिक्षा, गणित र सांस्कृतिक जागरणसहित।',
    },
    {
      icon: Briefcase,
      titleEn: 'Management (+2)',
      titleNe: 'व्यवस्थापन (+२)',
      descEn: 'Developing financial literacy and business acumen. Students study Accountancy, Economics, and Business Studies, preparing them for banking, cooperative, and commercial sectors.',
      descNe: 'लेखा, अर्थशास्त्र र व्यावसायिक सीप विकास। आर्थिक साक्षरता र ब्यावसायिक दक्षता विकास।',
    },
    {
      icon: GraduationCap,
      titleEn: 'Education (+2)',
      titleNe: 'शिक्षा (+२)',
      descEn: 'Training the next generation of teachers for Karnali Province. Emphasizes pedagogy, curriculum design, and inclusive educational practices for rural communities.',
      descNe: 'दक्ष शिक्षण विधि र शैक्षिक नेतृत्व विकास। कर्णालीका भावी शिक्षक तयार गर्ने कार्यक्रम।',
    },
    {
      icon: HardHat,
      titleEn: 'Civil Engineering (CTE)',
      titleNe: 'सिभिल इन्जिनियरिङ (CTE)',
      descEn: 'A specialized technical stream designed to produce Sub-Overseers capable of leading local infrastructure projects. Includes field surveying, CAD training, and construction management.',
      descNe: 'स्थानीय पूर्वाधार विकासमा नेतृत्व गर्न सक्ने "सब-ओभरसियर" उत्पादन। फिल्ड सर्भे, क्याड तालिम र निर्माण व्यवस्थापन।',
    },
  ];

  return (
    <section id="programs" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            {t("Our Academic Programs", "हाम्रा शैक्षिक कार्यक्रमहरू")}
          </h2>
          <div className="w-16 h-1 bg-crimson mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-xl p-8 border-2 border-border hover:border-crimson transition-all duration-300 hover-lift overflow-hidden"
            >
              {/* Top Gradient Bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-crimson to-gold" />
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-hero mb-6 group-hover:scale-110 transition-transform">
                  <program.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                
                <h3 className="font-heading text-xl font-bold text-primary mb-4">
                  {t(program.titleEn, program.titleNe)}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {t(program.descEn, program.descNe)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
