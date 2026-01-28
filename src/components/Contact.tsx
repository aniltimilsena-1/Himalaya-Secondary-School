import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Clock, Send } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t('Message sent successfully!', 'सन्देश सफलतापूर्वक पठाइयो!'));
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      labelEn: 'School Name',
      labelNe: 'विद्यालयको नाम',
      valueEn: 'Shree Himalaya Secondary School',
      valueNe: 'श्री हिमालय माध्यमिक विद्यालय',
      icon: null,
    },
    {
      labelEn: 'Address',
      labelNe: 'ठेगाना',
      valueEn: 'Dadimadi, Bhairabi-4, Dailekh, Karnali Province',
      valueNe: 'डाडामाडी, भैरवी-४, दैलेख, कर्णाली प्रदेश',
      icon: MapPin,
    },
    {
      labelEn: 'Primary Phone',
      labelNe: 'मुख्य फोन',
      valueEn: '+977-985-8078079',
      valueNe: '+977-985-8078079',
      link: 'tel:+977-985-8078079',
      icon: Phone,
    },
    {
      labelEn: 'Office Hours',
      labelNe: 'कार्यालय समय',
      valueEn: 'Sun-Thu: 9AM-5PM | Fri: 9AM-3PM',
      valueNe: 'आइत-बिही: ९-५ | शुक्र: ९-३',
      icon: Clock,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            {t("Get In Touch", "हामीसँग सम्पर्क गर्नुहोस्")}
          </h2>
          <div className="w-16 h-1 bg-crimson mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-xl font-semibold text-gold mb-8">
              {t('Contact Information', 'सम्पर्क विवरण')}
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="group">
                  <div className="text-crimson text-sm font-semibold uppercase tracking-wide mb-1">
                    {t(item.labelEn, item.labelNe)}
                  </div>
                  <div className="flex items-start gap-3">
                    {item.icon && (
                      <item.icon className="h-5 w-5 text-gold mt-0.5 flex-shrink-0" />
                    )}
                    {item.link ? (
                      <a 
                        href={item.link}
                        className="text-primary-foreground hover:text-gold transition-colors text-lg"
                      >
                        {t(item.valueEn, item.valueNe)}
                      </a>
                    ) : (
                      <span className="text-primary-foreground text-lg">
                        {t(item.valueEn, item.valueNe)}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Phone */}
            <div className="mt-6">
              <div className="text-crimson text-sm font-semibold uppercase tracking-wide mb-1">
                {t('Secondary Phone', 'अन्य फोन')}
              </div>
              <a 
                href="tel:089-890361"
                className="text-primary-foreground hover:text-gold transition-colors text-lg flex items-center gap-3"
              >
                <Phone className="h-5 w-5 text-gold flex-shrink-0" />
                089-890361
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Input
                  type="text"
                  placeholder={t('Your Name', 'तपाईंको नाम')}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-card/95 border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder={t('Your Email', 'तपाईंको इमेल')}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-card/95 border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div>
                <Textarea
                  placeholder={t('Your Message', 'तपाईंको सन्देश')}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="bg-card/95 border-border text-foreground placeholder:text-muted-foreground resize-none"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gold hover:bg-gold-light text-primary font-semibold shadow-gold transition-all hover:-translate-y-1"
              >
                <Send className="h-4 w-4 mr-2" />
                {t('Send Message', 'सन्देश पठाउनुहोस्')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
