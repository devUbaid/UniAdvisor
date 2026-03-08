import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  Calendar, 
  Users, 
  BookOpen, 
  Award, 
  Globe, 
  Heart, 
  FileText, 
  Trophy,
  ArrowRight,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGalleryItems } from "@/sanity/hooks";
import { urlFor } from "@/sanity/client";
import successStoriesImg from "@/assets/Success Stories.jpeg";
import workshopSessionImg from "@/assets/Workshop session.jpeg";
import teamCollaborationImg from "@/assets/Team Collaboration.jpeg";
import awardCeremoniesImg from "@/assets/Award Ceremonies.jpeg";
import globalReachImg from "@/assets/Global Reach.jpeg";
import studentSupportImg from "@/assets/Student Support.jpeg";
import applicationReviewImg from "@/assets/Application Review.jpeg";
import graduationCelebrationImg from "@/assets/Graduation Celebration.jpeg";
import testPreparationImg from "@/assets/Test Preparation.jpeg";

// Icon mapping
const iconMap: Record<string, any> = {
  GraduationCap,
  Calendar,
  Users,
  BookOpen,
  Award,
  Globe,
  Heart,
  FileText,
  Trophy
};

// Category styling
const categoryStyles: Record<string, { bg: string; text: string; cardBg: string }> = {
  achievements: {
    bg: "bg-primary/20",
    text: "text-primary",
    cardBg: "bg-gradient-to-br from-primary/5 to-primary/10"
  },
  events: {
    bg: "bg-primary/20",
    text: "text-primary",
    cardBg: "bg-gradient-to-t from-primary/5 to-primary/5"
  },
  community: {
    bg: "bg-primary/20",
    text: "text-primary",
    cardBg: "bg-gradient-to-br from-orange-50/80 to-white"
  },
  services: {
    bg: "bg-primary/20",
    text: "text-primary",
    cardBg: "bg-gradient-to-br from-red-50/80 to-white"
  },
  videos: {
    bg: "bg-rose-100",
    text: "text-rose-600",
    cardBg: "bg-gradient-to-br from-rose-50/80 to-white"
  }
};

// YouTube helpers
const getYouTubeId = (url: string): string | null => {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  return match ? match[1] : null;
};

const getYouTubeThumbnail = (url: string): string => {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "";
};

// Default gallery items (same as Gallery.tsx)
const defaultGalleryItems = [
  { cardKey: "student-success-stories", title: "Student Success Stories", description: "Celebrating our student's acceptance letters from top universities worldwide.", category: "achievements", icon: "GraduationCap", images: [successStoriesImg] },
  { cardKey: "workshop-sessions", title: "Workshop Sessions", description: "Interactive workshops helping students prepare for their application journey.", category: "events", icon: "Calendar", images: [workshopSessionImg] },
  { cardKey: "team-collaboration", title: "Team Collaboration", description: "Our dedicated team working together to support student success.", category: "community", icon: "Users", images: [teamCollaborationImg] },
  { cardKey: "award-ceremonies", title: "Award Ceremonies", description: "Recognizing outstanding achievements and milestones in student journeys.", category: "achievements", icon: "Award", images: [awardCeremoniesImg] },
  { cardKey: "global-reach", title: "Global Reach", description: "Students from around the world achieving their academic dreams.", category: "community", icon: "Globe", images: [globalReachImg] },
  { cardKey: "student-support", title: "Student Support", description: "One-on-one consultations providing personalized guidance and support.", category: "community", icon: "Heart", images: [studentSupportImg] },
  { cardKey: "application-reviews", title: "Application Reviews", description: "Expert review sessions helping students perfect their applications.", category: "services", icon: "FileText", images: [applicationReviewImg] },
  { cardKey: "graduation-celebrations", title: "Graduation Celebrations", description: "Celebrating our students as they embark on their university journey.", category: "achievements", icon: "Trophy", images: [graduationCelebrationImg] },
  { cardKey: "test-preparation", title: "Test Preparation", description: "Comprehensive test prep sessions for SAT, ACT, and other standardized tests.", category: "services", icon: "BookOpen", images: [testPreparationImg] },
  { cardKey: "intro-video", title: "Prof. Joe Alicastro discussing the role of technology", description: "Prof. Joe Alicastro showing the state-of-the-art equipment available for use of the graduate students for the Master of Media Production programme.", category: "videos", icon: "GraduationCap", images: [], videoUrl: "https://youtube.com/shorts/cafJ6qtpTh4?si=-JFV9VLp8s4yHyOm" },
  { cardKey: "success-video", title: "A student discusses available facilities", description: "Hear directlyAn Indian student in the USA describing opportunities and the environment to improve technical skills and enhance learning.", category: "videos", icon: "Trophy", images: [], videoUrl: "https://youtube.com/shorts/oImc2F92gGw?si=9v2FkPPIxceI2Y3E" },
  { cardKey: "joe-background-video", title: "A brief background of Prof. Joe Alicastro", description: "Prof. Joe Alicastro discussing his background at the New York Film Academy before arriving at Sacred Heart University.", category: "videos", icon: "GraduationCap", images: [], videoUrl: "https://youtube.com/shorts/Tj4rqQ1Qrqw?si=_uMEAHqu4CequhTe" },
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

export const GalleryOverview = () => {
  const { data: galleryItems } = useGalleryItems();

  // Merge Sanity data with defaults (same logic as Gallery.tsx)
  const items = (() => {
    if (!galleryItems || galleryItems.length === 0) return defaultGalleryItems;

    const merged = defaultGalleryItems.map(defaultItem => {
      const sanityMatch = galleryItems.find(
        (s: any) => s.cardKey === defaultItem.cardKey
      );
      if (!sanityMatch) return defaultItem;
      
      let itemImages = defaultItem.images;
      if (sanityMatch.images && sanityMatch.images.length > 0) {
        itemImages = sanityMatch.images;
      } else if (sanityMatch.image) {
        itemImages = [sanityMatch.image];
      }
      
      return {
        ...defaultItem,
        title:       sanityMatch.title       || defaultItem.title,
        description: sanityMatch.description || defaultItem.description,
        icon:        sanityMatch.icon        || defaultItem.icon,
        images:      itemImages,
        category:    sanityMatch.category    || defaultItem.category,
        videoUrl:    sanityMatch.videoUrl    || (defaultItem as any).videoUrl,
      };
    });

    const brandNew = galleryItems.filter(
      (s: any) => !s.cardKey || !defaultGalleryItems.some(d => d.cardKey === s.cardKey)
    );

    return [...merged, ...brandNew];
  })();

  // Select 6 cards for home page: ensure variety across all categories
  const homeGalleryItems = (() => {
    const categoryLimits: Record<string, number> = {
      achievements: 2,
      events: 1,
      community: 1,
      services: 1,
      videos: 1
    };
    const countPerCategory: Record<string, number> = {};
    
    return items
      .filter((item: any) => {
        const cat = item.category || "other";
        const limit = categoryLimits[cat] || 1;
        countPerCategory[cat] = (countPerCategory[cat] || 0) + 1;
        return countPerCategory[cat] <= limit;
      })
      .slice(0, 6);
  })();

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl">Our Gallery</h2>
          <p className="mt-4 text-base lg:text-lg text-muted-foreground">
            Explore moments from our journey helping students achieve their academic dreams.
            From success stories to community events, see how we make a difference.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
        >
          {homeGalleryItems.map((item: any, index: number) => {
            const Icon = iconMap[item.icon] || BookOpen;
            const categoryStyle = categoryStyles[item.category] || categoryStyles.services;
            
            // Get the first image (Sanity or default)
            const firstImage = item.images && item.images.length > 0 
              ? (typeof item.images[0] === 'string' 
                  ? item.images[0] 
                  : urlFor(item.images[0]).width(600).height(400).fit("crop").url())
              : null;

            return (
              <motion.div
                key={item.cardKey || index}
                variants={itemVariants}
                className="h-full"
              >
                <Link 
                  to="/gallery"
                  className={`group flex flex-col h-full relative rounded-xl lg:rounded-2xl p-4 lg:p-5 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg ${categoryStyle.cardBg}`}
                >
                  {/* Image or Icon */}
                  <div className="mb-3 md:mb-4">
                    {item.category === "videos" && item.videoUrl ? (
                      // Video thumbnail
                      <div className="w-full h-40 md:h-48 rounded-lg overflow-hidden relative">
                        <img
                          src={getYouTubeThumbnail(item.videoUrl)}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                            <Play size={20} className="text-rose-600 ml-1" fill="currentColor" />
                          </div>
                        </div>
                      </div>
                    ) : firstImage ? (
                      // Image
                      <div className="w-full h-48 md:h-48 rounded-lg overflow-hidden">
                        <img
                          src={firstImage}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      // Icon fallback — same height as images
                      <div className="w-full h-40 md:h-48 rounded-lg bg-white/60 border border-gray-100 flex items-center justify-center">
                        {item.category === "videos" ? (
                          <svg viewBox="0 0 24 24" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0" y="4" width="24" height="16" rx="4" fill="#FF0000" />
                            <polygon points="9.5,8 9.5,16 16.5,12" fill="white" />
                          </svg>
                        ) : (
                          <Icon size={40} className="text-primary" strokeWidth={1.5} />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Category Badge */}
                  <div className="mb-2">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${categoryStyle.bg} ${categoryStyle.text}`}>
                      {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                    </span>
                  </div>

                  {/* Content — grows to fill remaining space */}
                  <div className="flex flex-col flex-1">
                    <h3 className="text-base lg:text-lg font-semibold text-heading mb-2 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" asChild>
            <Link to="/gallery" className="gap-2">
              View Full Gallery
              <ArrowRight size={18} />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
