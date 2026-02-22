import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useCtaSection } from "@/sanity/hooks";

const defaultBenefits = [
  "Personalized admission strategy",
  "Expert test preparation",
  "Application review & feedback",
  "Scholarship guidance",
];

export const CTASection = () => {
  const { data: cta } = useCtaSection();

  const title           = cta?.title           || "Ready to Start Your Journey?";
  const description     = cta?.description     || "Schedule your consultation today and take the first step toward a successful academic journey. Our expert advisors are ready to help you achieve your dreams.";
  const cardLabel       = cta?.cardLabel       || "Get Started Today";
  const cardTitle       = cta?.cardTitle       || "Free Consultation";
  const cardDescription = cta?.cardDescription || "30-minute discovery call to discuss your goals";
  const buttonText      = cta?.buttonText      || "Book Your Consultation";
  const buttonLink      = cta?.buttonLink      || "/contact";

  const benefits = [
    cta?.benefit1 || defaultBenefits[0],
    cta?.benefit2 || defaultBenefits[1],
    cta?.benefit3 || defaultBenefits[2],
    cta?.benefit4 || defaultBenefits[3],
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-primary/10 via-secondary/5 to-muted">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-card rounded-2xl lg:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 border border-border shadow-lg overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-48 h-48 lg:w-64 lg:h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 lg:w-48 lg:h-48 bg-secondary/5 rounded-full blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content */}
            <div className="space-y-4 lg:space-y-6">
              <h2 className="text-2xl md:text-3xl lg:text-4xl">{title}</h2>
              <p className="text-base lg:text-lg text-muted-foreground">{description}</p>

              <ul className="space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-primary flex-shrink-0" />
                    <span className="text-foreground/90">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA card */}
            <div className="space-y-4 lg:space-y-6">
              <div className="bg-muted rounded-xl lg:rounded-2xl p-6 lg:p-8">
                <div className="text-xs lg:text-sm text-muted-foreground mb-2">{cardLabel}</div>
                <div className="text-3xl lg:text-4xl font-bold text-heading font-heading mb-3 lg:mb-4">
                  {cardTitle}
                </div>
                <p className="text-sm lg:text-base text-muted-foreground mb-4 lg:mb-6">{cardDescription}</p>
                <Button size="lg" className="w-full" asChild>
                  <Link to={buttonLink} className="gap-2">
                    {buttonText}
                    <ArrowRight size={18} />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
