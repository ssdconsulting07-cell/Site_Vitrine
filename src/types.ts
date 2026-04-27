export type TeamMember = {
  id: string;
  name: string;
  role: string;
  skills?: string[];
  bio?: string;

  avatar?: string;     
  github?: string;
  linkedin?: string;
  twitter?: string;

  image?: string;      
};

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
  technologies: string[];
}
