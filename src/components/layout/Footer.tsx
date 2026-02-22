import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Linkedin, Instagram, Youtube, Send } from "lucide-react";
import { useSiteSettings } from "@/sanity/hooks";
import { urlFor } from "@/sanity/client";
import logo from "@/assets/logo.png";

// Default fallback content - shows when Sanity content is not available
const defaultContactInfo = {
  phone: "+1 (914) 860-6950",
  email: "info@uniadvisor.us",
  // address: "123 Education Ave, Suite 100\nAcademic City, AC 12345"
};

const defaultSocialMedia = {
  facebook: "https://www.facebook.com/UniAdvisor",
  twitter: "http://uniadvisor.us/",
  linkedin: "http://uniadvisor.us/",
  instagram: "http://uniadvisor.us/",
  youtube: "http://uniadvisor.us/",
  telegram: "http://uniadvisor.us/",
};

export const Footer = () => {
  const { data: siteSettings } = useSiteSettings();

  const contactInfo = siteSettings?.contactInfo || defaultContactInfo;
  const socialMedia = siteSettings?.socialMedia || defaultSocialMedia;

  const footerTagline = siteSettings?.footerTagline ||
    "Your trusted partner in navigating the university admissions process. Expert guidance for your academic journey.";

  const officeHours = {
    weekdays: siteSettings?.officeHours?.weekdays || "Monday - Friday: 9:00 AM - 6:00 PM",
    saturday: siteSettings?.officeHours?.saturday || "Saturday: 10:00 AM - 2:00 PM",
  };

  const footerServices = [
    siteSettings?.footerService1 || "Admissions Counseling",
    siteSettings?.footerService2 || "Test Preparation",
    siteSettings?.footerService3 || "Application Assistance",
    siteSettings?.footerService4 || "Scholarship Search",
    siteSettings?.footerService5 || "Interview Coaching",
  ];

  return (
    <footer className="bg-muted border-t border-border">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={siteSettings?.logo ? urlFor(siteSettings.logo).width(150).url() : logo}
                alt={siteSettings?.siteName || "UniAdvisor"}
                className="h-10 w-auto"
              />
              <span className="font-heading font-bold text-lg text-heading">
                {siteSettings?.siteName || "UniAdvisor"}
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {footerTagline}
            </p>
            <div className="flex gap-4">
              {socialMedia?.facebook && (
                <a
                  href={socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
              )}
              {socialMedia?.twitter && (
                <a
                  href={socialMedia.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="X (Twitter)"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                  </svg>
                </a>
              )}
              {socialMedia?.linkedin && (
                <a
                  href={socialMedia.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              )}
              {socialMedia?.instagram && (
                <a
                  href={socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
              )}
              {socialMedia?.youtube && (
                <a
                  href={socialMedia.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube size={20} />
                </a>
              )}
              {socialMedia?.telegram && (
                <a
                  href={socialMedia.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="Telegram"
                >
                  <Send size={20} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: siteSettings?.footerLink1 || "About Us",     path: "/about" },
                { name: siteSettings?.footerLink2 || "Services",     path: "/services" },
                { name: siteSettings?.footerLink3 || "Resources",    path: "/resources" },
                { name: siteSettings?.footerLink4 || "Testimonials", path: "/testimonials" },
                { name: siteSettings?.footerLink5 || "FAQs",         path: "/faqs" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Our Services</h4>
            <ul className="space-y-3">
              {footerServices.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-3">
              {contactInfo.phone && (
                <li className="flex items-start gap-3 text-muted-foreground text-sm">
                  <Phone size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                  <span>{contactInfo.phone}</span>
                </li>
              )}
              {contactInfo.email && (
                <li className="flex items-start gap-3 text-muted-foreground text-sm">
                  <Mail size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                  <span>{contactInfo.email}</span>
                </li>
              )}
              {/* {contactInfo.address && (
                <li className="flex items-start gap-3 text-muted-foreground text-sm">
                  <MapPin size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                  <span dangerouslySetInnerHTML={{ __html: contactInfo.address.replace(/\n/g, '<br />') }} />
                </li>
              )} */}
              {/* <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <Clock size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                <span>
                  <span className="block whitespace-nowrap">{officeHours.weekdays}</span>
                  <span className="block whitespace-nowrap">{officeHours.saturday}</span>
                </span>
              </li> */}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} {siteSettings?.siteName || "UniAdvisor"}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
