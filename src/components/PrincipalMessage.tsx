import { useLanguage } from '@/contexts/LanguageContext';
import { Quote } from 'lucide-react';

const PrincipalMessage = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            {t("Message from the Principal", "प्रधानाध्यापकको सन्देश")}
          </h2>
          <div className="w-16 h-1 bg-crimson mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Text Content */}
          <div className="order-2 md:order-1">
            <div className="relative">
              <Quote className="absolute -top-4 -left-4 h-10 w-10 text-gold/30" />
              <h3 className="font-heading text-xl md:text-2xl text-crimson font-semibold mb-6">
                {t('A Vision for Excellence', 'उत्कर्षताको दृष्टिकोण')}
              </h3>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  {t(
                    'Dear Students, Parents, and Guardians, it is an honor to lead Shree Himalaya Secondary School at this transformative juncture. Our selection as a Model School is a testament to our relentless pursuit of quality.',
                    'आदरणीय अभिभावक, विद्यार्थी तथा शुभचिन्तक महानुभावहरू, भैरवी गाउँपालिकाको वडा नं ३, ४ र ५ को संगमस्थल डाडामाडीमा अवस्थित श्री हिमालय माध्यमिक विद्यालय परिवारको तर्फबाट यहाँहरूलाई हार्दिक स्वागत गर्दछु।'
                  )}
                </p>
                <p>
                  {t(
                    'We have upgraded our infrastructure with modern Science and Computer Labs and, starting 2080, launched the Civil Engineering stream to address the region\'s technical needs. Our mission is clear: to provide world-class education to the underprivileged communities of Dailekh.',
                    'हामीले भौतिक पूर्वाधार विकास, अत्याधुनिक विज्ञान र कम्प्युटर प्रयोगशालाको स्थापना, र शैक्षिक सत्र २०८० देखि सिभिल इन्जिनियरिङ धारको अध्यापन सुरु गरेका छौं।'
                  )}
                </p>
                <p>
                  {t(
                    'We are moving towards full digital governance to ensure transparency and efficiency. No child will be left behind due to economic constraints.',
                    'हाम्रो मुख्य लक्ष्य विपन्न समुदायका बालबालिकालाई मूलधारको गुणस्तरीय शिक्षामा पहुँच पुर्‍याउँदै दक्ष जनशक्ति उत्पादन गर्नु हो।'
                  )}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <div className="font-heading font-semibold text-primary text-lg">
                  {t('Mr. Madhav Prasad Timilsena', 'माधव प्रसाद तिमिल्सेना')}
                </div>
                <div className="text-muted-foreground">
                  {t('Principal', 'प्रधानाध्यापक')}
                </div>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="bg-gradient-hero rounded-2xl aspect-[4/5] flex items-center justify-center shadow-elegant overflow-hidden">
                <img
                  src="/principal.jpg"
                  alt={t("Principal Madhav Prasad Timilsena", "प्रधानाध्यापक माधव प्रसाद तिमिल्सेना")}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold/20 rounded-full blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrincipalMessage;
