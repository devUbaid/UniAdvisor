import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, GraduationCap, Award, Users, BookOpen, Target, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import type { CarouselApi } from "@/components/ui/carousel";
import heroImage from "@/assets/hero-students.jpg";
import heroSlide2 from "@/assets/heroSlide2.jpeg";
import heroSlide3 from "@/assets/heroSlide3.jpeg";
import { useHeroSlides } from "@/sanity/hooks";
import { urlFor } from "@/sanity/client";

// Map Sanity icon-name strings → React nodes
const badgeIconMap: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap size={18} className="text-primary" />,
  BookOpen:      <BookOpen      size={18} className="text-primary" />,
  Sparkles:      <Sparkles      size={18} className="text-primary" />,
  Target:        <Target        size={18} className="text-primary" />,
};

interface HeroSlide {
  badge:           { icon: React.ReactNode; text: string };
  title:           { part1: string; highlight: string };
  description:     string;
  primaryButton:   { text: string; link: string };
  secondaryButton: { text: string; link: string };
  stats:           { value: string; label: string }[];
  floatingCard2:   { icon: React.ReactNode; title: string; subtitle: string };
  image:           string | null;
}

// Default hardcoded slides — used as fallbacks when Sanity has no matching document
const defaultSlides: (HeroSlide & { cardKey: string })[] = [
  {
    cardKey: "slide-1",
    badge:           { icon: <GraduationCap size={18} className="text-primary" />, text: "Your Path to Success" },
    title:           { part1: "Navigate your journey to your", highlight: "dream university" },
    description:     "Welcome to UniAdvisor, your trusted partner in navigating the university admissions process. Our expert consultants are here to guide you toward your dream university with personalized strategies.",
    primaryButton:   { text: "Schedule a consultation", link: "/contact" },
    secondaryButton: { text: "Explore our services", link: "/services" },
    stats: [
      { value: "10000+",  label: "Students Helped" },
      { value: "95%",   label: "Success Rate"    },
      { value: "100+",   label: "Top Universities"},
    ],
    floatingCard2: { icon: <Users size={20} className="text-secondary" />, title: "Expert Advisors", subtitle: "20+ Years experience." },
    image: null,
  },
  {
    cardKey: "slide-2",
    badge:           { icon: <BookOpen size={18} className="text-primary" />, text: "Expert Guidance" },
    title:           { part1: "Shape your future with", highlight: "trusted admission experts" },
    description:     "Get tailored advice from experienced consultants who understand the complexities of university admissions. We help you craft compelling applications that stand out.",
    primaryButton:   { text: "Get Started",          link: "/contact"      },
    secondaryButton: { text: "View Success Stories", link: "/testimonials" },
    stats: [
      { value: "4500+", label: "Applications Reviewed" },
      { value: "98%",   label: "Satisfaction Rate"     },
      { value: "30+",   label: "Countries Served"      },
    ],
    floatingCard2: { icon: <Award size={20} className="text-primary" />, title: "Top Rankings", subtitle: "Ivy League Focus" },
    image: heroSlide2,
  },
  {
    cardKey: "slide-3",
    badge:           { icon: <Sparkles size={18} className="text-primary" />, text: "Transform Your Future" },
    title:           { part1: "Achieve excellence with ", highlight: "strategic planning" },
    description:     "From application strategy to essay writing, we provide comprehensive support at every step. Join thousands of successful students who achieved their academic dreams.",
    primaryButton:   { text: "Start Your Journey", link: "/contact" },
    secondaryButton: { text: "Learn More",         link: "/about"   },
    stats: [
      { value: "2000+", label: "Happy Students"   },
      { value: "90%",   label: "Coverage Rate" },
      { value: "100+",  label: "Universities"     },
    ],
    floatingCard2: { icon: <Users size={20} className="text-secondary" />, title: "Global Network", subtitle: "Worldwide Reach" },
    image: heroSlide3,
  },
];

export const HeroSection = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const { data: sanitySlides } = useHeroSlides();

  // Merge Sanity data into defaults by cardKey — each field falls back to default if not set
  const slides: HeroSlide[] = defaultSlides.map((def) => {
    const s = sanitySlides?.find((d: any) => d.cardKey === def.cardKey);
    if (!s) return def;
    return {
      badge: {
        icon: badgeIconMap[s.badgeIcon] || def.badge.icon,
        text: s.badgeText || def.badge.text,
      },
      title: {
        part1:     s.title         || def.title.part1,
        highlight: s.highlightText || def.title.highlight,
      },
      description:     s.description              || def.description,
      primaryButton: {
        text: s.primaryButton?.text || def.primaryButton.text,
        link: s.primaryButton?.link || def.primaryButton.link,
      },
      secondaryButton: {
        text: s.secondaryButton?.text || def.secondaryButton.text,
        link: s.secondaryButton?.link || def.secondaryButton.link,
      },
      stats: [
        { value: s.stat1Value || def.stats[0].value, label: s.stat1Label || def.stats[0].label },
        { value: s.stat2Value || def.stats[1].value, label: s.stat2Label || def.stats[1].label },
        { value: s.stat3Value || def.stats[2].value, label: s.stat3Label || def.stats[2].label },
      ],
      floatingCard2: {
        icon:     def.floatingCard2.icon,
        title:    s.floatingCardTitle    || def.floatingCard2.title,
        subtitle: s.floatingCardSubtitle || def.floatingCard2.subtitle,
      },
      image: s.image ? urlFor(s.image).width(800).url() : def.image,
    };
  });

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  // Auto-play — change slide every 6 seconds
  useEffect(() => {
    if (!api) return;
    const interval = setInterval(() => api.scrollNext(), 6000);
    return () => clearInterval(interval);
  }, [api]);

  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden py-8 lg:py-0">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-background" />

      {/* Decorative blobs - reduced on mobile */}
      <div className="absolute top-20 right-10 w-48 h-48 lg:w-72 lg:h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-56 h-56 lg:w-96 lg:h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10 w-full">
        <Carousel setApi={setApi} className="w-full" opts={{ loop: true }}>
          <CarouselContent>
            {slides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center py-4 lg:py-8">
                  {/* Content */}
                  <motion.div
                    key={`content-${index}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: current === index ? 1 : 0, y: current === index ? 0 : 30 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-4 lg:space-y-8"
                  >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 lg:px-4 lg:py-2 bg-primary/10 rounded-full">
                      {slide.badge.icon}
                      <span className="text-xs lg:text-sm font-medium text-primary">{slide.badge.text}</span>
                    </div>

                    <h1 className="text-balance text-4xl md:text-4xl lg:text-5xl xl:text-6xl">
                      {slide.title.part1}{" "}
                      <span className="text-primary">{slide.title.highlight}</span>
                    </h1>

                    <p className="text-md md:text-base lg:text-lg text-muted-foreground max-w-xl leading-relaxed">
                      {slide.description}
                    </p>

                    {/* Image on mobile - shown after description */}
                    <div className="lg:hidden">
                      <div className="relative">
                        <div className="bg-card rounded-xl shadow-lg p-2 border border-border">
                          <img
                            src={slide.image || heroImage}
                            alt="Happy graduates celebrating their success"
                            loading={index === 0 ? "eager" : "lazy"}
                            className="aspect-[4/3] object-cover rounded-lg w-full"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 lg:gap-4">
                      <Button size="lg" className="w-full sm:w-auto" asChild>
                        <Link to={slide.primaryButton.link} className="gap-2">
                          {slide.primaryButton.text}
                          <ArrowRight size={18} />
                        </Link>
                      </Button>
                      <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                        <Link to={slide.secondaryButton.link}>{slide.secondaryButton.text}</Link>
                      </Button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6 pt-6 lg:pt-8 border-t border-border">
                      {slide.stats.map((stat, statIndex) => (
                        <div key={statIndex}>
                          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-heading font-heading">{stat.value}</div>
                          <div className="text-xs lg:text-sm text-muted-foreground">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Visual - Desktop only */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative hidden lg:block"
                  >
                    <div className="relative">
                      {/* Main image card */}
                      <div className="bg-card rounded-xl lg:rounded-2xl shadow-lg p-2 lg:p-4 border border-border">
                        <img
                          src={slide.image || heroImage}
                          alt="Happy graduates celebrating their success"
                          loading={index === 0 ? "eager" : "lazy"}
                          className="aspect-[4/3] object-cover rounded-lg lg:rounded-xl w-full"
                        />
                      </div>

                      {/* Floating card - hidden on mobile for cleaner look */}
                      <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                        className="hidden lg:block absolute -bottom-6 -left-6 bg-card rounded-xl shadow-lg p-4 border border-border z-10"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                            {slide.floatingCard2.icon}
                          </div>
                          <div>
                            <div className="text-sm font-semibold">{slide.floatingCard2.title}</div>
                            <div className="text-xs text-muted-foreground">{slide.floatingCard2.subtitle}</div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Carousel indicators */}
        <div className="flex justify-center gap-2 mt-6 lg:mt-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`h-2 rounded-full transition-all ${
                current === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
