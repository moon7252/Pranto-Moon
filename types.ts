
export interface ServiceItem {
  category: string;
  description: string;
  items: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  website: string;
}

export interface SocialMediaLinks {
  linkedin: string;
  facebook: string;
  instagram: string;
  twitter: string;
}

export interface Company {
  name: string;
  tagline: string;
  description: string;
  services: ServiceItem[];
  contact: ContactInfo;
  social_media: SocialMediaLinks;
}

export interface CompanyData {
    company: Company;
}
