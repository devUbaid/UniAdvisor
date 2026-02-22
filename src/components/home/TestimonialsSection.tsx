import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useTestimonials } from "@/sanity/hooks";
import { urlFor } from "@/sanity/client";

const defaultTestimonials = [
  { cardKey: "hk", quote: "A graduate of a program in journalism, wanted to enter a program that would give him a broad exposure to various types of media before choosing to focus on one. We were able to get him an exact match at a university on the East Coast of the US", name: "HK", university: "", rating: 5 },
  { cardKey: "ya", quote: "A graduate of the Bachelor of Engineering from King Abdul Aziz University in Saudi Arabia, expressed his desire to become a software engineer. We were able to get him admitted to a program in Computer Science. He has finished his studies and is employed by the Saudi Airline in Jeddah", name: "YA", university: "", rating: 5 },
  { cardKey: "vn", quote: "A graduate of an engineering program is now admitted and is studying towards a degree in Data Science in a mid-size university on the east coast of the US", name: "VN", university: "", rating: 5 },
];

export const TestimonialsSection = () => {
  const { data: sanityTestimonials } = useTestimonials();

  const testimonials = (() => {
    if (!sanityTestimonials?.length) return defaultTestimonials;
    const merged = defaultTestimonials.map(def => {
      const s = sanityTestimonials.find((d: any) => d.cardKey === def.cardKey);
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
    return merged;
  })();

  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl">What Our Students Say</h2>
          <p className="mt-4 text-base lg:text-lg text-muted-foreground">
            Real success stories from students who achieved their academic dreams with our guidance.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {testimonials.map((testimonial: any, index: number) => (
            <motion.div
              key={testimonial.cardKey || testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative bg-card rounded-xl lg:rounded-2xl p-6 lg:p-8 border border-border"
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
  );
};
