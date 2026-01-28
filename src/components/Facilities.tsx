import { useLanguage } from '@/contexts/LanguageContext';
import { FlaskConical, Monitor, BookOpen, Trophy, Presentation, Building2 } from 'lucide-react';

const Facilities = () => {
  const { t } = useLanguage();

  const facilities = [
    {
      icon: FlaskConical,
      titleEn: 'Science Laboratories',
      titleNe: 'विज्ञान प्रयोगशाला',
      descEn: 'Fully equipped labs for Physics, Chemistry, and Biology with modern instruments and safety protocols.',
      descNe: 'भौतिकशास्त्र, रसायनशास्त्र र जीवविज्ञानका लागि सुसज्जित प्रयोगशाला।',
    },
    {
      icon: Monitor,
      titleEn: 'Computer Lab',
      titleNe: 'कम्प्युटर प्रयोगशाला',
      descEn: 'State-of-the-art computing facility with internet connectivity and CAD software for engineering students.',
      descNe: 'इन्टरनेट जडान र क्याड सफटवेयरसहित आधुनिक कम्प्युटर कक्षा।',
    },
    {
      icon: BookOpen,
      titleEn: 'E-Library',
      titleNe: 'ई-पुस्तकालय',
      descEn: 'Access to thousands of physical books and digital resources. An intellectual equalizer for all students.',
      descNe: 'हजारौं पुस्तक र डिजिटल स्रोतहरूमा पहुँच।',
    },
    {
      icon: Trophy,
      titleEn: 'Playground',
      titleNe: 'खेल मैदान',
      descEn: 'Spacious arena for volleyball, football, and athletics. Supports holistic student development.',
      descNe: 'भलिबल, फुटबल र एथलेटिक्सका लागि विशाल मैदान।',
    },
    {
      icon: Presentation,
      titleEn: 'Smart Classrooms',
      titleNe: 'स्मार्ट कक्षा',
      descEn: 'Multimedia-enabled learning environments with projectors and interactive teaching tools.',
      descNe: 'मल्टिमिडिया प्रक्षेपक र अन्तरक्रियात्मक शिक्षण उपकरणहरू।',
    },
    {
      icon: Building2,
      titleEn: 'Proposed Hostel',
      titleNe: 'प्रस्तावित छात्राबास',
      descEn: 'Upcoming residential facility to accommodate students from distant areas with safe and supportive environment.',
      descNe: 'टाढाका विद्यार्थीहरूका लागि नयाँ आवासीय सुविधा।',
    },
  ];

  return (
    <section id="facilities" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            {t("Modern Facilities", "आधुनिक सुविधाहरू")}
          </h2>
          <div className="w-16 h-1 bg-crimson mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl overflow-hidden shadow-card hover-lift"
            >
              {/* Icon Header */}
              <div className="bg-gradient-hero p-8 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <facility.icon className="h-8 w-8 text-primary-foreground" />
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-primary mb-3">
                  {t(facility.titleEn, facility.titleNe)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {t(facility.descEn, facility.descNe)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
