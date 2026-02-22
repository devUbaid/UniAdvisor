import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { GraduationCap, Target, Heart, Users } from "lucide-react";
import { useAboutPage, useValues, useTeamMembers } from "@/sanity/hooks";
import { urlFor } from "@/sanity/client";
import arvindAcharyaImg from "@/assets/Arvind Acharya.jpeg";

// Default values (fallback)
const defaultValues = [
  { cardKey: "excellence",   icon: Target,        title: "Excellence",    description: "We strive for excellence in every aspect of our service, ensuring the best outcomes for our students." },
  { cardKey: "dedication",   icon: Heart,         title: "Dedication",    description: "We're dedicated to each student's success, providing personalized attention throughout their journey." },
  { cardKey: "collaboration",icon: Users,         title: "Collaboration", description: "We work closely with students and families, building strong partnerships for success." },
  { cardKey: "expertise",    icon: GraduationCap, title: "Expertise",     description: "Our team brings years of experience in university admissions and academic counseling." },
];

const defaultTeam = [
  { cardKey: "Arvind-Acharya",  name: "Arvind Acharya", role: "Founder & CEO",         bio: "Global Head | University Affiliations & Admissions New Rochelle, NY, USA.", image: arvindAcharyaImg },
  { cardKey: "michael-chen",   name: "Michael Chen",       role: "Lead Consultant",       bio: "Stanford MBA graduate specializing in competitive admissions strategies and test preparation." },
  { cardKey: "emily-rodriguez", name: "Emily Rodriguez",   role: "Admissions Specialist", bio: "Expert in essay writing and application review with experience at top-20 universities." },
];


const iconMap: Record<string, any> = { Target, Heart, Users, GraduationCap };

const About = () => {
  const { data: aboutPage } = useAboutPage();
  const { data: sanityValues } = useValues();
  const { data: sanityTeam } = useTeamMembers();

  // Merge with defaults
  const heroTitle       = aboutPage?.heroTitle       || "About UniAdvisor";
  const heroDescription = aboutPage?.heroDescription || "At UniAdvisor, we believe that every student deserves the opportunity to pursue their educational goals with confidence. Our team of experienced advisors is dedicated to providing comprehensive support throughout the university application process.";
  const missionTitle    = aboutPage?.missionTitle    || "Our Mission";
  const missionP1       = aboutPage?.missionParagraph1 || "With years of experience and a deep understanding of the admissions landscape, we tailor our services to meet the unique needs of each student. From college selection to application assistance, we're committed to helping you achieve your academic aspirations.";
  const missionP2       = aboutPage?.missionParagraph2 || "We've helped countless students secure admissions to top universities worldwide through our personalized approach and proven strategies.";
  const stats = [
    { value: aboutPage?.stat1Value || "2000+", label: aboutPage?.stat1Label || "Students Helped" },
    { value: aboutPage?.stat2Value || "95%",  label: aboutPage?.stat2Label || "Success Rate" },
    { value: aboutPage?.stat3Value || "20+",  label: aboutPage?.stat3Label || "Years Experience" },
    { value: aboutPage?.stat4Value || "100+",  label: aboutPage?.stat4Label || "Top Universities" },
  ];
  const valuesTitle     = aboutPage?.valuesTitle     || "Our Values";
  const valuesSubtitle  = aboutPage?.valuesSubtitle  || "The principles that guide our work and define our commitment to students.";
  const teamTitle       = aboutPage?.teamTitle       || "Meet Our Team";
  const teamSubtitle    = aboutPage?.teamSubtitle    || "Experienced professionals dedicated to your success.";

  const values = (() => {
    if (!sanityValues?.length) return defaultValues;
    const merged = defaultValues.map(def => {
      const s = sanityValues.find((d: any) => d.cardKey === def.cardKey);
      if (!s) return def;
      return {
        ...def,
        title:       s.title       || def.title,
        description: s.description || def.description,
        icon:        s.icon        ? (iconMap[s.icon] || def.icon) : def.icon,
      };
    });
    const brandNew = sanityValues.filter(
      (s: any) => !s.cardKey || !defaultValues.some(d => d.cardKey === s.cardKey)
    );
    return [...merged, ...brandNew];
  })();
  const team = (() => {
    if (!sanityTeam?.length) return defaultTeam;
    const merged = defaultTeam.map(def => {
      const s = sanityTeam.find((d: any) => d.cardKey === def.cardKey);
      if (!s) return def;
      return {
        ...def,
        name:  s.name  || def.name,
        role:  s.role  || def.role,
        bio:   s.bio   || def.bio,
        image: s.image || def.image || null,
      };
    });
    const brandNew = sanityTeam.filter(
      (s: any) => !s.cardKey || !defaultTeam.some(d => d.cardKey === s.cardKey)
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
            <h1 className="text-4xl md:text-4xl lg:text-5xl">{heroTitle}</h1>
            <p className="mt-4 md:mt-6 text-md md:text-base lg:text-lg text-muted-foreground leading-relaxed">
              {heroDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl lg:text-4xl">{missionTitle}</h2>
              <p className="mt-3 md:mt-4 text-md md:text-base text-muted-foreground leading-relaxed">{missionP1}</p>
              <p className="mt-3 md:mt-4 text-md md:text-base text-muted-foreground leading-relaxed">{missionP2}</p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-muted rounded-xl lg:rounded-2xl p-4 md:p-6 lg:p-8"
            >
              <div className="grid grid-cols-2 gap-3 md:gap-4 lg:gap-6">
                {stats.map((stat: any) => (
                  <div key={stat.label} className="text-center p-4 md:p-5 lg:p-6 bg-card rounded-lg lg:rounded-xl border border-border">
                    <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-heading font-heading">{stat.value}</div>
                    <div className="text-xs md:text-sm text-muted-foreground mt-1 md:mt-2">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-muted/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-8 md:mb-10 lg:mb-12"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl">{valuesTitle}</h2>
            <p className="mt-3 md:mt-4 text-sm md:text-base text-muted-foreground">{valuesSubtitle}</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
            {values.map((value: any, index: number) => {
              const IconComponent = iconMap[value.icon] || value.icon || Target;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl lg:rounded-2xl p-5 md:p-6 border border-border text-center"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <IconComponent size={20} className="text-primary md:w-6 md:h-6" />
                  </div>
                  <h3 className="text-base md:text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-8 md:mb-10 lg:mb-12"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl">{teamTitle}</h2>
            <p className="mt-3 md:mt-4 text-sm md:text-base text-muted-foreground">{teamSubtitle}</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8">
            {team.map((member: any, index: number) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                {/* Photo or initials avatar */}
                {member.image ? (
                  <div className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full mx-auto mb-4 md:mb-5 lg:mb-6 overflow-hidden">
                    <img
                      src={typeof member.image === 'string' ? member.image : urlFor(member.image).width(128).height(128).fit("crop").url()}
                      alt={member.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mx-auto mb-4 md:mb-5 lg:mb-6 flex items-center justify-center">
                    <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary/60">
                      {member.name.split(' ').map((n: string) => n[0]).join('')}
                    </span>
                  </div>
                )}
                <h3 className="text-lg md:text-xl font-semibold">{member.name}</h3>
                <div className="text-primary font-medium text-xs md:text-sm mt-1">{member.role}</div>
                <p className="text-muted-foreground text-xs md:text-sm mt-2 md:mt-3">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
