export interface Profile {
  name: string;
  brand: string;
  designation: string;
  location: string;
  github: string;
  description: string;
  email: string | null;
  linkedin: string | null;
  resume: string | null;
  about: {
    label: string;
    identity: string;
    heading: string;
    paragraphs: string[];
    portrait: { src: string; alt: string; width: number; height: number };
    cta: { label: string; href: string };
  };
}

export interface NavigationItem { label: string; href: string }
export interface Skill {
  id: string;
  name: string;
  category: string;
  logo: string | null;
  logoAlt: string;
  description: string;
}
export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  overview: string | null;
  technologies: string[];
  features: string[];
  preview: string | null;
  imageAlt: string;
  featured: boolean;
  order: number;
  status: string | null;
  github: string | null;
  website: string | null;
  role: string | null;
  responsibilities: string[];
}
export interface Education { institution: string; qualification: string }
export interface Experience { organization: string; role: string }
export interface Certification { title: string; issuer: string }

