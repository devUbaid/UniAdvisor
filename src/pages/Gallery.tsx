import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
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
  X,
  ChevronLeft,
  ChevronRight,
  Play
} from "lucide-react";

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

// Category styling - matches reference design
const categoryStyles: Record<string, { bg: string; text: string; cardBg: string }> = {
  achievements: {
    bg: "bg-primary/20",
    text: "text-primary",
    cardBg: "inset-0 bg-gradient-to-br from-primary/5 to-primary/10 opacity-60 group-hover:opacity-90 transition-opacity duration-300"
  },
  events: {
    bg: "bg-primary/20",
    text: "text-primary",
    cardBg: " inset-0 bg-gradient-to-t bg-primary/5 to-primary/5 group-hover:bg-primary/10 transition-colors duration-300"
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

// Helper: extract YouTube video ID from various URL formats
const getYouTubeId = (url: string): string | null => {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  return match ? match[1] : null;
};

// Helper: get YouTube thumbnail URL
const getYouTubeThumbnail = (url: string): string => {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "";
};

// Helper: get YouTube embed URL
const getYouTubeEmbed = (url: string): string => {
  const id = getYouTubeId(url);
  return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : url;
};

// Default gallery items (fallback when Sanity is empty)
// Each item has its own unique images array. Add more images to enable carousel navigation.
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
  // Video items — replace videoUrl with your actual YouTube links
  { cardKey: "intro-video", title: "Prof. Joe Alicastro discussing the role of technology", description: "Prof. Joe Alicastro showing the state-of-the-art equipment available for use of the graduate students for the Master of Media Production programme.", category: "videos", icon: "GraduationCap", images: [], videoUrl: "https://youtube.com/shorts/cafJ6qtpTh4?si=-JFV9VLp8s4yHyOm" },
  { cardKey: "success-video", title: "A student discusses available facilities", description: "Hear directlyAn Indian student in the USA describing opportunities and the environment to improve technical skills and enhance learning.", category: "videos", icon: "Trophy", images: [], videoUrl: "https://youtube.com/shorts/oImc2F92gGw?si=9v2FkPPIxceI2Y3E" },  
  { cardKey: "joe-background-video", title: "A brief background of Prof. Joe Alicastro", description: "Prof. Joe Alicastro discussing his background at the New York Film Academy before arriving at Sacred Heart University.", category: "videos", icon: "GraduationCap", images: [], videoUrl: "https://youtube.com/shorts/Tj4rqQ1Qrqw?si=_uMEAHqu4CequhTe" },];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { data: galleryItems } = useGalleryItems();

  // Merge Sanity data with defaults:
  // - Sanity item with matching cardKey overrides that specific default card
  // - Unmatched defaults still show unchanged
  // - New Sanity items (no cardKey / new card) are added at the end
  const items = (() => {
    if (!galleryItems || galleryItems.length === 0) return defaultGalleryItems;

    // Replace matching defaults with Sanity versions (match by cardKey)
    const merged = defaultGalleryItems.map(defaultItem => {
      const sanityMatch = galleryItems.find(
        (s: any) => s.cardKey === defaultItem.cardKey
      );
      if (!sanityMatch) return defaultItem;
      
      // Handle images: prioritize 'images' array, fallback to 'image', then default
      let itemImages = defaultItem.images;
      if (sanityMatch.images && sanityMatch.images.length > 0) {
        itemImages = sanityMatch.images;
      } else if (sanityMatch.image) {
        // Convert single image to array for consistency
        itemImages = [sanityMatch.image];
      }
      
      return {
        ...defaultItem,
        title:       sanityMatch.title       || defaultItem.title,
        description: sanityMatch.description || defaultItem.description,
        icon:        sanityMatch.icon        || defaultItem.icon,
        images:      itemImages,
        // Use Sanity category if provided, else keep the default
        category:    sanityMatch.category    || defaultItem.category,
        // Use Sanity videoUrl if provided, else keep the default
        videoUrl:    sanityMatch.videoUrl    || (defaultItem as any).videoUrl,
      };
    });

    // Add any brand-new Sanity items that have no cardKey (completely new cards)
    const brandNew = galleryItems.filter(
      (s: any) => !s.cardKey || !defaultGalleryItems.some(d => d.cardKey === s.cardKey)
    );

    return [...merged, ...brandNew];
  })();

  const filters = [
    { value: "all", label: "All" },
    { value: "achievements", label: "Achievements" },
    { value: "events", label: "Events" },
    { value: "community", label: "Community" },
    { value: "services", label: "Services" },
    { value: "videos", label: "Videos" }
  ];

  const filteredItems = (() => {
    if (activeFilter !== "all") {
      return items.filter((item: any) => item.category === activeFilter);
    }
    // "All" view: show max 2 cards per category in their natural order
    const countPerCategory: Record<string, number> = {};
    return items.filter((item: any) => {
      const cat = item.category || "other";
      countPerCategory[cat] = (countPerCategory[cat] || 0) + 1;
      return countPerCategory[cat] <= 2;
    });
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
            <h1 className="text-4xl md:text-4xl lg:text-5xl xl:text-6xl font-bold font-heading text-heading mb-4 md:mb-6">
              Our gallery
            </h1>
            <p className="text-md md:text-base lg:text-lg text-muted-foreground leading-relaxed">
              Explore moments from our journey helping students achieve their academic dreams.
              From success stories to community events, see how we make a difference.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-1.5 mb-8 md:mb-10 lg:mb-12">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`
                  px-4 md:px-5 py-1.5 rounded-full bg-muted font-medium text-sm md:text-md transition-all duration-200
                  ${activeFilter === filter.value
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-card text-muted-foreground"
                  }
                `}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
            {filteredItems.map((item: any, index: number) => {
              const Icon = iconMap[item.icon] || BookOpen;
              const categoryStyle = categoryStyles[item.category] || categoryStyles.services;

              return (
                <motion.div
                  key={item._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => {
                    setSelectedItem(item);
                    setCurrentImageIndex(0); // Reset to first image
                  }}
                  className={`group relative rounded-xl lg:rounded-2xl p-4 md:p-5 lg:p-7 border border-slate-250 hover:shadow-lg transition-all duration-300 cursor-pointer ${categoryStyle.cardBg}`}
                >
                  {/* Image or Icon */}
                  <div className="mb-3 md:mb-4">
                    {item.category === "videos" && item.videoUrl ? (
                      // Video thumbnail with play button overlay
                      <div className="w-full h-48 md:h-56 lg:h-64 rounded-lg md:rounded-xl overflow-hidden relative">
                        <img
                          src={getYouTubeThumbnail(item.videoUrl)}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                          <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                            <Play size={24} className="text-rose-600 ml-1" fill="currentColor" />
                          </div>
                        </div>
                      </div>
                    ) : (item.images && item.images.length > 0) ? (
                      <div className="w-full h-48 md:h-56 lg:h-64 rounded-lg md:rounded-xl overflow-hidden relative">
                        <img
                          src={typeof item.images[0] === 'string' ? item.images[0] : urlFor(item.images[0]).width(600).height(300).fit("crop").url()}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {/* Multiple images indicator */}
                        {item.images.length > 1 && (
                          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                            +{item.images.length - 1}
                          </div>
                        )}
                      </div>
                    ) : item.image ? (
                      <div className="w-full h-48 md:h-56 lg:h-64 rounded-lg md:rounded-xl overflow-hidden">
                        <img
                          src={typeof item.image === 'string' ? item.image : urlFor(item.image).width(600).height(300).fit("crop").url()}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="py-3 md:py-4 flex justify-center">
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg md:rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          {item.category === "videos" ? (
                            <svg viewBox="0 0 24 24" className="w-9 h-9 md:w-10 md:h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <rect x="0" y="4" width="24" height="16" rx="4" fill="#FF0000" />
                              <polygon points="9.5,8 9.5,16 16.5,12" fill="white" />
                            </svg>
                          ) : (
                            <Icon size={32} className="text-primary md:w-9 md:h-9" strokeWidth={1.5} />
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Category Badge */}
                  <div className="mb-3 md:mb-4">
                    <span className={`inline-block px-2.5 md:px-3 py-1 rounded-full text-xs font-medium ${categoryStyle.bg} ${categoryStyle.text}`}>
                      {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg md:text-xl font-semibold text-heading font-heading mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-8 md:py-10 lg:py-12">
              <p className="text-muted-foreground text-base md:text-lg">
                No gallery items found in this category.
              </p>4
            </div>
          )}
        </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setSelectedItem(null);
              setCurrentImageIndex(0);
            }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl lg:rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="p-4 md:p-6 lg:p-7">
                {/* Header with Icon, Badge and Close Button */}
                <div className="flex items-start justify-between mb-3 md:mb-4">
                  <div className="flex items-start gap-3 md:gap-4">
                    {/* Icon */}
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl border border-gray-100 flex items-center justify-center flex-shrink-0 ${selectedItem.category === 'videos' ? 'bg-white' : 'bg-primary/10'}`}>
                      {selectedItem.category === "videos" ? (
                        <svg viewBox="0 0 24 24" className="w-7 h-7 md:w-8 md:h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="0" y="4" width="24" height="16" rx="4" fill="#FF0000" />
                          <polygon points="9.5,8 9.5,16 16.5,12" fill="white" />
                        </svg>
                      ) : (() => {
                        const Icon = iconMap[selectedItem.icon] || BookOpen;
                        return <Icon size={24} className="text-primary md:w-7 md:h-7" strokeWidth={1.5} />;
                      })()}
                    </div>
                    {/* Badge and Title */}
                    <div>
                      <span className={`inline-block px-2.5 md:px-3 py-1 rounded-full text-xs font-medium ${categoryStyles[selectedItem.category]?.bg || categoryStyles.services.bg} ${categoryStyles[selectedItem.category]?.text || categoryStyles.services.text}`}>
                        {selectedItem.category.charAt(0).toUpperCase() + selectedItem.category.slice(1)}
                      </span>
                      <h2 className="text-xl md:text-2xl font-bold text-heading mt-2 md:mt-3 font-heading">
                        {selectedItem.title}
                      </h2>
                    </div>
                  </div>
                  {/* Close Button */}
                  <button
                    onClick={() => {
                      setSelectedItem(null);
                      setCurrentImageIndex(0);
                    }}
                    className="p-1 border-2 border-primary hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                  >
                    <X size={16} className="text-muted-foreground" />
                  </button>
                </div>

                {/* Description */}
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-3 md:mb-4">
                  {selectedItem.description}
                </p>

                {/* Image Carousel */}
                {selectedItem.category === "videos" && selectedItem.videoUrl ? (
                  // Embedded YouTube player
                  <div className="relative rounded-lg md:rounded-xl overflow-hidden border border-gray-200 aspect-video">
                    <iframe
                      src={getYouTubeEmbed(selectedItem.videoUrl)}
                      title={selectedItem.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                ) : (selectedItem.images && selectedItem.images.length > 0) ? (
                  <div className="relative rounded-lg md:rounded-xl overflow-hidden border border-gray-200">
                    {/* Main Image */}
                    <img
                      src={typeof selectedItem.images[currentImageIndex] === 'string' 
                        ? selectedItem.images[currentImageIndex] 
                        : urlFor(selectedItem.images[currentImageIndex]).width(800).height(500).fit("crop").url()}
                      alt={`${selectedItem.title} - Image ${currentImageIndex + 1}`}
                      loading="lazy"
                      className="w-full h-80 md:h-80 lg:h-96 object-cover"
                    />
                    
                    {/* Navigation Arrows */}
                    {selectedItem.images.length > 1 && (
                      <>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex((prev) => 
                              prev === 0 ? selectedItem.images.length - 1 : prev - 1
                            );
                          }}
                          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                        >
                          <ChevronLeft size={24} className="text-gray-700" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex((prev) => 
                              prev === selectedItem.images.length - 1 ? 0 : prev + 1
                            );
                          }}
                          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                        >
                          <ChevronRight size={24} className="text-gray-700" />
                        </button>
                      </>
                    )}
                    
                    {/* Image Indicators */}
                    {selectedItem.images.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {selectedItem.images.map((_: any, index: number) => (
                          <button
                            key={index}
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentImageIndex(index);
                            }}
                            className={`w-2 h-2 rounded-full transition-all ${
                              index === currentImageIndex 
                                ? 'bg-white w-6' 
                                : 'bg-white/50 hover:bg-white/75'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ) : selectedItem.image ? (
                  <div className="rounded-xl overflow-hidden border border-gray-200">
                    <img
                      src={typeof selectedItem.image === 'string' ? selectedItem.image : urlFor(selectedItem.image).width(800).height(500).fit("crop").url()}
                      alt={selectedItem.title}
                      loading="lazy"
                      className="w-full h-80 md:h-96 object-cover"
                    />
                  </div>
                ) : (
                  <div className={`rounded-xl p-16 border border-gray-200 flex items-center justify-center ${categoryStyles[selectedItem.category]?.cardBg || categoryStyles.services.cardBg}`}>
                    {(() => {
                      const Icon = iconMap[selectedItem.icon] || BookOpen;
                      return <Icon size={80} className="text-primary opacity-80" strokeWidth={1.5} />;
                    })()}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </section>
    </Layout>
  );
};

export default Gallery;
