import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Calendar } from "lucide-react";
import { useResourceItems } from "@/sanity/hooks";
import { urlFor } from "@/sanity/client";
import essayWritingImg from "@/assets/Essay writing.jpeg";
import testPrepImg from "@/assets/Test Prep.jpeg";
import applicationTipsImg from "@/assets/Application Tips.jpeg";
import admissionsStrategyImg from "@/assets/Admission Strategy.jpeg";
import interviewPrepImg from "@/assets/Interview Prep.jpeg";
import planningImg from "@/assets/Planning.jpeg";

// Default resource items (fallback when Sanity is empty)
const defaultArticles = [
  {
    cardKey: "college-essay",
    title: "How to Write a Standout College Essay",
    excerpt: "Learn the key elements that make college essays memorable and effective in capturing admissions officers' attention.",
    category: "Essay Writing",
    date: "Jan 10, 2026",
    readMoreLink: "#",
    image: essayWritingImg,
  },
  {
    cardKey: "ace-the-sat",
    title: "Top Tips for Acing the SAT",
    excerpt: "Expert strategies and study techniques to maximize your SAT score and stand out in the admissions process.",
    category: "Test Prep",
    date: "Jan 8, 2026",
    readMoreLink: "#",
    image: testPrepImg,
  },
  {
    cardKey: "extracurricular-activities",
    title: "Choosing the Right Extracurricular Activities",
    excerpt: "A comprehensive guide to selecting and presenting extracurricular activities that strengthen your application.",
    category: "Application Tips",
    date: "Jan 5, 2026",
    readMoreLink: "#",
    image: applicationTipsImg,
  },
  {
    cardKey: "early-vs-regular-decision",
    title: "Early Decision vs. Regular Decision",
    excerpt: "Understanding the differences between admission types and which strategy is right for your situation.",
    category: "Admissions Strategy",
    date: "Jan 3, 2026",
    readMoreLink: "#",
    image: admissionsStrategyImg,
  },
  {
    cardKey: "university-interviews",
    title: "Insider Tips for University Interviews",
    excerpt: "Prepare for your admissions interview with these expert tips from former admissions officers.",
    category: "Interview Prep",
    date: "Dec 28, 2025",
    readMoreLink: "#",
    image: interviewPrepImg,
  },
  {
    cardKey: "application-timeline",
    title: "Building a Strong Application Timeline",
    excerpt: "Month-by-month guide to organizing your college application process for maximum success.",
    category: "Planning",
    date: "Dec 20, 2025",
    readMoreLink: "#",
    image: planningImg,
  },
];

// Format Sanity date (YYYY-MM-DD) to readable format
const formatDate = (dateStr: string) => {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const Resources = () => {
  const { data: resourceItems } = useResourceItems();

  // Extract page config for hero title/subtitle
  const pageConfig   = resourceItems?.find((s: any) => s.cardKey === 'page-config');
  const heroTitle    = pageConfig?.heroTitle    || "Resources & Blog";
  const heroSubtitle = pageConfig?.heroSubtitle || "Articles, guides, and resources to help you navigate the college admissions process with confidence.";

  // Merge Sanity data with defaults — exclude page-config from article cards
  const articles = (() => {
    const cardData = resourceItems?.filter((s: any) => s.cardKey !== 'page-config');
    if (!cardData?.length) return defaultArticles;

    const merged = defaultArticles.map(def => {
      const s = cardData.find((d: any) => d.cardKey === def.cardKey);
      if (!s) return def;
      return {
        ...def,
        title:        s.title        || def.title,
        excerpt:      s.excerpt      || def.excerpt,
        category:     s.category     || def.category,
        date:         s.date         || def.date,
        image:        s.image        || def.image || null,
        readMoreLink: s.readMoreLink || def.readMoreLink,
      };
    });

    const brandNew = cardData.filter(
      (s: any) => !defaultArticles.some(d => d.cardKey === s.cardKey)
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

      {/* Articles Grid */}
      <section className="pt-6 pb-8 md:pt-16 md:pb-16 lg:pt-16 lg:pb-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article: any, index: number) => (
              <motion.article
                key={article.cardKey || article.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                {/* Image or default placeholder */}
                {article.image ? (
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={typeof article.image === 'string' ? article.image : urlFor(article.image).width(600).height(340).fit("crop").url()}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/9] bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                    <BookOpen size={40} className="text-primary/40" />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {article.date ? (typeof article.date === "string" && article.date.includes("-") ? formatDate(article.date) : article.date) : ""}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground text-sm">
                    {article.excerpt}
                  </p>
                  <a
                    href={article.readMoreLink || "#"}
                    target={article.readMoreLink && article.readMoreLink !== "#" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-primary hover:gap-3 transition-all"
                  >
                    Read More
                    <ArrowRight size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2>Stay updated</h2>
            <p className="mt-4 text-muted-foreground">
              Subscribe to our newsletter for the latest tips, guides, and
              university admissions updates.
            </p>
            <form className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button type="submit">Subscribe</Button>
            </form>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Resources;
