import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useContactPage, useSiteSettings } from "@/sanity/hooks";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { data: cp } = useContactPage();
  const { data: siteSettings } = useSiteSettings();

  // Page-level text — from contactPage, then hardcoded defaults
  const heroTitle        = cp?.heroTitle          || "Contact us";
  const heroDescription  = cp?.heroDescription    || "Ready to get started? Contact us today to schedule your consultation and take the first step toward your academic goals.";
  const formTitle        = cp?.formTitle          || "Send us a message";
  const contactInfoTitle = cp?.contactInfoTitle   || "Get in touch";
  const contactInfoDesc  = cp?.contactInfoDescription || "We're here to answer any questions you may have about our services. Reach out and we'll respond as soon as we can.";

  // Contact details — contactPage fields override, then fall back to Footer (siteSettings),
  // then hardcoded defaults. Admin only needs to enter contact info once (in Footer settings).
  // const siteAddress = siteSettings?.contactInfo?.address?.split('\n') ?? [];
  const phone        = cp?.phone       || siteSettings?.contactInfo?.phone                 || "+1 (914) 860-6950";
  const emailAddr    = cp?.email       || siteSettings?.contactInfo?.email                 || "info@uniadvisor.us";
  // const addressLine1 = cp?.addressLine1 || siteAddress[0]                                 || "123 Education Avenue, Suite 100";
  // const addressLine2 = cp?.addressLine2 || siteAddress[1]                                 || "Academic City, AC 12345";
  // const officeHours1 = cp?.officeHours1 || siteSettings?.officeHours?.weekdays            || "Monday - Friday: 9:00 AM - 6:00 PM";
  // const officeHours2 = cp?.officeHours2 || siteSettings?.officeHours?.saturday            || "Saturday: 10:00 AM - 2:00 PM";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      // Create professional email subject with user info
      const firstName = formData.get('first_name') || '';
      const lastName = formData.get('last_name') || '';
      const userEmail = formData.get('from_email') || '';

      // Use full name if available, otherwise use email
      const userName = firstName && lastName
        ? `${firstName} ${lastName}`
        : userEmail;

      const professionalSubject = `${userName} Form Submission - UniAdvisor`;

      // Update the subject field
      formData.set('_subject', professionalSubject);

      // Submit to FormSubmit.co - completely free and unlimited
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        toast({
          title: "Message sent successfully!",
          description: "We'll get back to you within 24 hours.",
        });
        form.reset();
      } else {
        throw new Error("Something went wrong");
      }
    } catch (error) {
      toast({
        title: "Failed to send message",
        description: error instanceof Error ? error.message : "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
              {heroDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="pt-6 pb-8 md:pt-16 md:pb-16 lg:pt-16 lg:pb-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6">{formTitle}</h2>
              <form
                onSubmit={handleSubmit}
                action="https://formsubmit.co/arshadsmohi@gmail.com"
                method="POST"
                className="space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <Input name="first_name" placeholder="John" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <Input name="last_name" placeholder="Doe" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input name="from_email" type="email" placeholder="john@example.com" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <Input name="phone" type="tel" placeholder="(555) 123-4567" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <Input name="subject" placeholder="How can we help you?" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <Textarea
                    name="message"
                    placeholder="Tell us about your goals and how we can assist you..."
                    rows={5}
                    required
                  />
                </div>

                {/* Hidden fields for FormSubmit configuration */}
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_subject" value="New Contact Form Submission - UniAdvisor" />
                <input type="hidden" name="_template" value="table" />

                <Button type="submit" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send size={18} />
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="mb-6">{contactInfoTitle}</h2>
                <p className="text-muted-foreground">{contactInfoDesc}</p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Phone</h4>
                    <p className="text-muted-foreground">{phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Email</h4>
                    <p className="text-muted-foreground">{emailAddr}</p>
                  </div>
                </div>

                {/* <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Address</h4>
                    <p className="text-muted-foreground">
                      {addressLine1}<br />
                      {addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={22} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Office Hours</h4>
                    <p className="text-muted-foreground">
                      {officeHours1}<br />
                      {officeHours2}
                    </p>
                  </div>
                </div> */}
              </div>

              {/* Map placeholder */}
              <div className="bg-muted rounded-2xl h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={40} className="text-primary/40 mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">Map </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
