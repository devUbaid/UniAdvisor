import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Quote, Star } from "lucide-react";
import { useTestimonials } from "@/sanity/hooks";
import { urlFor } from "@/sanity/client";

const defaultTestimonials = [
  { 
    cardKey: "hk", 
    quote: "A graduate of a program in journalism, wanted to enter a program that would give him a broad exposure to various types of media before choosing to focus on one. We were able to get him an exact match at a university on the East Coast of the US", 
    name: "HK", 
    university: "", 
    rating: 5 
  },
  { 
    cardKey: "ya", 
    quote: "A graduate of the Bachelor of Engineering from King Abdul Aziz University in Saudi Arabia, expressed his desire to become a software engineer. We were able to get him admitted to a program in Computer Science. He has finished his studies and is employed by the Saudi Airline in Jeddah", 
    name: "YA", 
    university: "", 
    rating: 5 
  },
  { 
    cardKey: "vn", 
    quote: "A graduate of an engineering program is now admitted and is studying towards a degree in Data Science in a mid-size university on the east coast of the US", 
    name: "VN", 
    university: "", 
    rating: 5 
  },
  { 
    cardKey: "ks", 
    quote: "A graduate of the Bachelor of Pharmacy program from India expressed an interest in performing data analysis in clinical research. We helped him to identify a Master's program in Healthcare Informatics. Now, he is employed in Raritan, New Jersey with a pharmaceutical firm", 
    name: "KS", 
    university: "", 
    rating: 5 
  },
  { 
    cardKey: "sp", 
    quote: "A student of Bachelor of Engineering had high scores on almost all of his subjects. In a career discussion with us, he expressed his interest in a program of cybersecurity. We were able to select a university that met his needs in terms of tuition and location. Now, he has graduated from the Master's program in Cybersecurity and is employed by an insurance company in Dallas, Texas", 
    name: "SP", 
    university: "", 
    rating: 5 
  },
  { 
    cardKey: "jk", 
    quote: "A student of Bachelor of Commerce, from a remote place in India expressed an interest in preparing for a career in Information Technology. Using her academic performance, we were able to help her to get admitted to a leading university's Master of Science program in Information Technology. As JK was a hard worker, she was able to finish the program and is now employed by a bank in St. Louis, Missouri.", 
    name: "JK", 
    university: "", 
    rating: 5 
  },
];

const Testimonials = () => {
  const { data: sanityTestimonials } = useTestimonials();

  // Page config is the testimonial document with cardKey === 'page-config'
  const page = sanityTestimonials?.find((t: any) => t.cardKey === 'page-config');

  const heroTitle       = page?.heroTitle       || "Student Success Stories";
  const heroDescription = page?.heroDescription || "Real stories from students who achieved their academic dreams with our guidance and support.";

  const stats = [
    { value: page?.stat1Value || "2000+", label: page?.stat1Label || "Students Helped" },
    { value: page?.stat2Value || "95%",  label: page?.stat2Label || "Acceptance Rate" },
    { value: page?.stat3Value || "100+",  label: page?.stat3Label || "Top Universities" },
    { value: page?.stat4Value || "$2M+", label: page?.stat4Label || "Scholarships Secured" },
  ];

  // Exclude the page-config document from the testimonial cards
  const cardData = sanityTestimonials?.filter((t: any) => t.cardKey !== 'page-config');

  const testimonials = (() => {
    if (!cardData?.length) return defaultTestimonials;
    const merged = defaultTestimonials.map(def => {
      const s = cardData.find((d: any) => d.cardKey === def.cardKey);
      if (!s) return def;
      return {
        ...def,
        name:       s.name       || def.name,
        university: s.university || def.university,
        quote:      s.quote      || def.quote,
        rating:     s.rating     || def.rating,
        image:      s.image      || null,
      };
    });
    const brandNew = cardData.filter(
      (s: any) => !s.cardKey || !defaultTestimonials.some(d => d.cardKey === s.cardKey)
    );
    return [...merged, ...brandNew];
  })();

  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1>{heroTitle}</h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              {heroDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-heading font-heading">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial: any, index: number) => (
              <motion.div
                key={testimonial.cardKey || testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative bg-card rounded-2xl p-8 border border-border"
              >
                {/* Quote Icon */}
                <div className="absolute -top-4 left-8">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <Quote size={16} className="text-primary-foreground" />
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4 mt-2">
                  {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                    <Star key={i} size={16} className="text-accent fill-accent" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground/90 leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="border-t border-border pt-4 flex items-center gap-3">
                  {testimonial.image && (
                    <img
                      src={urlFor(testimonial.image).width(48).height(48).fit("crop").url()}
                      alt={testimonial.name}
                      loading="lazy"
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                  )}
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    {testimonial.university && (
                      <div className="text-sm text-muted-foreground">{testimonial.university}</div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Testimonials;
