import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  BookOpen,
  FileEdit,
  Search,
  MessageSquare,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { useServices } from "@/sanity/hooks";
import { urlFor } from "@/sanity/client";
import admissionCounsellingImg from "@/assets/Admission counselling.jpg.jpeg";
import testPreparationImg from "@/assets/Test preparation.jpg.jpeg";
import applicationAssistanceImg from "@/assets/Application assistance.jpg.jpeg";
import scholarshipImg from "@/assets/Scholarship.jpg.jpeg";
import interviewCoachingImg from "@/assets/Interview coaching.jpeg";

// Icon mapping
const iconMap: Record<string, any> = {
  GraduationCap,
  BookOpen,
  FileEdit,
  Search,
  MessageSquare,
};

// Default services (fallback when Sanity is empty)
const defaultServices = [
  {
    cardKey: "admissions",
    iconName: "GraduationCap",
    title: "Admissions counseling",
    description: "Our experienced consultants will work with you to create a customized admissions strategy.",
    features: [
      "Identifying target schools based on your profile",
      "Crafting compelling personal statements",
      "Securing letters of recommendation",
      "Maximizing your extracurricular profile",
      "Strategic application timeline planning",
    ],
    image: admissionCounsellingImg,
  },
  {
    cardKey: "test-prep",
    iconName: "BookOpen",
    title: "Test preparation",
    description: "Prepare with confidence for standardized tests with our expert tutors and personalized study plans.",
    features: [
      "SAT, ACT, GRE, GMAT preparation",
      "Personalized study plans",
      "Practice tests with detailed analysis",
      "One-on-one tutoring sessions",
      "Score improvement guarantee",
    ],
    image: testPreparationImg,
  },
  {
    cardKey: "application",
    iconName: "FileEdit",
    title: "Application assistance",
    description: "Navigate the complex university application process with ease and comprehensive support.",
    features: [
      "Essay writing and editing",
      "Resume and CV building",
      "Portfolio preparation",
      "Document compilation",
      "Application review and feedback",
    ],
    image: applicationAssistanceImg,
  },
  {
    cardKey: "scholarship",
    iconName: "Search",
    title: "Scholarship search",
    description: "Discover scholarships and financial aid opportunities tailored to your profile.",
    features: [
      "Comprehensive scholarship database access",
      "Merit-based scholarship identification",
      "Financial aid application guidance",
      "Award letter negotiation support",
      "Deadline tracking and reminders",
    ],
    image: scholarshipImg,
  },
  {
    cardKey: "interview",
    iconName: "MessageSquare",
    title: "Interview coaching",
    description: "Prepare for university interviews with mock sessions and personalized feedback.",
    features: [
      "Mock interview sessions",
      "Common question preparation",
      "Body language coaching",
      "Virtual interview training",
      "Personalized feedback reports",
    ],
    image: interviewCoachingImg,
  },
];

const Services = () => {
  const { data: sanityServices } = useServices();

  // Extract page config for hero title/subtitle
  const pageConfig   = sanityServices?.find((s: any) => s.cardKey === 'page-config');
  const heroTitle    = pageConfig?.heroTitle    || "Our services";
  const heroSubtitle = pageConfig?.heroSubtitle || "Comprehensive support throughout your university application journey, tailored to meet your unique needs and academic goals.";

  // Merge Sanity data with defaults — per-field fallbacks, no all-or-nothing bug
  const services = (() => {
    const cardData = sanityServices?.filter((s: any) => s.cardKey !== 'page-config');
    if (!cardData?.length) return defaultServices;

    const merged = defaultServices.map(def => {
      const s = cardData.find((d: any) => d.cardKey === def.cardKey);
      if (!s) return def;
      return {
        ...def,
        title:       s.title       || def.title,
        description: s.description || def.description,
        features: [
          s.feature1 || def.features[0],
          s.feature2 || def.features[1],
          s.feature3 || def.features[2],
          s.feature4 || def.features[3],
          s.feature5 || def.features[4],
        ],
        image:    s.image || def.image || null,
        iconName: s.icon  || def.iconName,
      };
    });

    const brandNew = cardData.filter(
      (s: any) => !defaultServices.some(d => d.cardKey === s.cardKey)
    );

    return [...merged, ...brandNew];
  })();

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-12 pb-8 md:pt-28 md:pb-16 lg:pt-16 lg:pb-10 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1>{heroTitle}</h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              {heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="pt-6 pb-8 md:pt-16 md:pb-16 lg:pt-16 lg:pb-16">
        <div className="container-custom space-y-16">
          {services.map((service: any, index: number) => {
            const IconComponent = iconMap[service.iconName || service.icon] || GraduationCap;

            return (
              <motion.div
                key={service.cardKey || service.title}
                id={service.cardKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Text Content */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <IconComponent size={28} className="text-primary" />
                  </div>
                  <h2>{service.title}</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {(service.features || []).map((feature: string) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground/90">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-8" asChild>
                    <Link to="/contact" className="gap-2">
                      Get Started
                      <ArrowRight size={18} />
                    </Link>
                  </Button>
                </div>

                {/* Image or Icon Placeholder */}
                <div className={`bg-muted rounded-2xl p-0 md:p-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  {service.image ? (
                    <div className="aspect-video rounded-xl overflow-hidden">
                      <img
                        src={typeof service.image === 'string' ? service.image : urlFor(service.image).width(700).height(400).fit("crop").url()}
                        alt={service.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center">
                      <IconComponent size={80} className="text-primary/30" />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2>Ready to Get Started?</h2>
            <p className="mt-4 text-muted-foreground">
              Schedule a free consultation to discuss your goals and create a
              personalized plan for your success.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link to="/contact" className="gap-2">
                Book Free Consultation
                <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
