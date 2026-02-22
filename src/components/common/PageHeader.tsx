import { motion } from "framer-motion";
import { ANIMATION_VARIANTS } from "@/lib/constants";

interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "outline";
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  badge,
  badgeVariant = "default",
  className = ""
}) => {
  return (
    <section className={`bg-gradient-to-b from-primary/5 to-white py-20 ${className}`}>
      <div className="container-custom">
        <motion.div
          initial="initial"
          animate="animate"
          variants={ANIMATION_VARIANTS.fadeIn}
          className="text-center max-w-3xl mx-auto"
        >
          {badge && (
            <div className="inline-block mb-4">
              <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary">
                {badge}
              </span>
            </div>
          )}
          <h1 className="text-4xl md:text-5xl font-bold text-heading mb-4 font-heading">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-muted-foreground">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
