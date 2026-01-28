import { useLanguage } from '@/contexts/LanguageContext';
import { Users, Clock, BookOpen, FlaskConical } from 'lucide-react';

const Stats = () => {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Users,
      number: '733',
      labelEn: 'Total Students',
      labelNe: 'कुल विद्यार्थी',
    },
    {
      icon: Clock,
      number: '70+',
      labelEn: 'Years of Heritage',
      labelNe: 'वर्षको परम्परा',
    },
    {
      icon: BookOpen,
      number: '3',
      labelEn: 'Educational Streams',
      labelNe: 'शैक्षिक धाराहरू',
    },
    {
      icon: FlaskConical,
      number: '5+',
      labelEn: 'Modern Labs',
      labelNe: 'आधुनिक प्रयोगशाला',
    },
  ];

  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-gradient-card rounded-xl p-6 md:p-8 border border-border hover-lift text-center cursor-default"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="font-heading text-3xl md:text-4xl font-bold text-crimson mb-2">
                {stat.number}
              </div>
              <div className="text-muted-foreground font-medium text-sm md:text-base">
                {t(stat.labelEn, stat.labelNe)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
