import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  BookOpen, 
  FileEdit, 
  Search, 
  MessageSquare,
  ArrowRight 
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: GraduationCap,
    title: "Admissions Counseling",
    description: "Personalized strategy to identify target schools, craft compelling personal statements, and maximize your extracurricular profile.",
    link: "/services#admissions",
  },
  {
    icon: BookOpen,
    title: "Test Preparation",
    description: "Expert preparation for SAT, ACT, GRE, and more with personalized study plans to help you achieve your target scores.",
    link: "/services#test-prep",
  },
  {
    icon: FileEdit,
    title: "Application Assistance",
    description: "Comprehensive support for essay writing, resume building, portfolio preparation, and document compilation.",
    link: "/services#application",
  },
  {
    icon: Search,
    title: "Scholarship Search",
    description: "Discover scholarships and financial aid opportunities that match your profile and academic achievements.",
    link: "/services#scholarship",
  },
  {
    icon: MessageSquare,
    title: "Interview Coaching",
    description: "Prepare with confidence through mock interviews and personalized feedback from experienced coaches.",
    link: "/services#interview",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export const ServicesOverview = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl">Our Services</h2>
          <p className="mt-4 text-base lg:text-lg text-muted-foreground">
            Comprehensive support throughout your university application journey, 
            tailored to meet your unique needs and goals.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className={`group relative bg-card rounded-xl lg:rounded-2xl p-5 lg:p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg ${
                index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className="flex flex-col h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon size={24} className="text-primary" />
                </div>
                
                <h3 className="text-base lg:text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm flex-1 mb-4">
                  {service.description}
                </p>
                
                <Link 
                  to={service.link}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" asChild>
            <Link to="/services" className="gap-2">
              View All Services
              <ArrowRight size={18} />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
