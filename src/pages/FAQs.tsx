import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useFAQs } from "@/sanity/hooks";

const defaultFAQs = [
  { cardKey: "faq-1", question: "When should I start working with a university advisor?", answer: "It's never too early to begin planning for college! We recommend reaching out to us during your sophomore or junior year of high school to maximize your preparation time. However, we've successfully helped students who started later in the process as well." },
  { cardKey: "faq-2", question: "How much do your services cost?", answer: "Our fees vary depending on the services you require and the complexity of your situation. We offer individual services as well as comprehensive packages. Contact us for a personalized quote based on your specific needs and goals." },
  { cardKey: "faq-3", question: "What universities do your students typically get accepted to?", answer: "Our students have been accepted to a wide range of institutions, including Ivy League schools, top research universities, liberal arts colleges, and specialized programs. Our 95% success rate reflects acceptances to students' target schools across various selectivity levels." },
  { cardKey: "faq-4", question: "Do you offer test preparation for international tests?", answer: "Yes! We offer preparation for SAT, ACT, GRE, GMAT, TOEFL, IELTS, and other standardized tests. Our tutors develop personalized study plans based on your current level and target scores." },
  { cardKey: "faq-5", question: "Can you help with scholarship applications?", answer: "Absolutely. Our scholarship search service helps identify merit-based and need-based opportunities that match your profile. We also provide guidance on scholarship essays and application materials." },
  { cardKey: "faq-6", question: "What makes UniAdvisor different from other consultants?", answer: "Our team includes former admissions officers from top universities, giving us insider knowledge of the admissions process. We provide highly personalized attention, limiting our client roster to ensure quality service for each student." },
  { cardKey: "faq-7", question: "Do you offer virtual consulting sessions?", answer: "Yes, we offer both in-person and virtual consulting sessions. Our online platform allows students from anywhere in the world to access our services through video calls, screen sharing, and collaborative document editing." },
  { cardKey: "faq-8", question: "How long does the admissions counseling process take?", answer: "The comprehensive admissions counseling process typically spans 6-12 months, depending on when you start and how many schools you're applying to. We work with your application deadlines to create a customized timeline." },
];

const FAQs = () => {
  const { data: sanityFAQs } = useFAQs();

  // Extract page config document
  const pageConfig = sanityFAQs?.find((f: any) => f.cardKey === 'page-config');
  const heroTitle    = pageConfig?.heroTitle    || "Frequently Asked Questions";
  const heroSubtitle = pageConfig?.heroSubtitle || "Answers to common questions about university admissions and our consulting services.";

  // Exclude page-config from FAQ cards
  const cardData = sanityFAQs?.filter((f: any) => f.cardKey !== 'page-config');

  const faqs = (() => {
    if (!cardData?.length) return defaultFAQs;
    const merged = defaultFAQs.map(defaultItem => {
      const sanityMatch = cardData.find((s: any) => s.cardKey === defaultItem.cardKey);
      return sanityMatch ? { ...defaultItem, ...sanityMatch } : defaultItem;
    });
    const brandNew = cardData.filter(
      (s: any) => !s.cardKey || !defaultFAQs.some(d => d.cardKey === s.cardKey)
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
              {heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq: any, index: number) => (
                <AccordionItem
                  key={faq.cardKey || index}
                  value={`item-${faq.cardKey || index}`}
                  className="bg-card border border-border rounded-xl px-6"
                >
                  <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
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
            <h2>Still Have Questions?</h2>
            <p className="mt-4 text-muted-foreground">
              We're here to help. Reach out to our team for personalized answers 
              to your specific questions.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link to="/contact" className="gap-2">
                Contact Us
                <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQs;
