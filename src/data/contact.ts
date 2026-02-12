import { Mail, Phone, MapPin, Instagram, Linkedin, ExternalLink } from "lucide-react";
import type { ContactInfo, SocialLink } from "@/types";

export const contactInfo: ContactInfo[] = [
  {
    icon: Mail,
    label: "Email",
    value: "business@appscenture.com",
    href: "mailto:business@appscenture.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+62 812 3456 7890",
    href: "tel:+6281234567890",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Jakarta, Indonesia",
    href: "https://maps.google.com/?q=Jakarta+Indonesia",
  },
];

export const socialLinks: SocialLink[] = [
  { name: "Instagram", icon: Instagram, href: "https://instagram.com/bluedge.me" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/bluedge" },
  { name: "Behance", icon: ExternalLink, href: "https://behance.net/bluedge" },
];

export const officeHours = {
  weekdays: "Monday - Friday: 9:00 AM - 6:00 PM",
  saturday: "Saturday: 10:00 AM - 2:00 PM",
  sunday: "Sunday: Closed",
  timezone: "WIB (UTC+7) Jakarta",
};
