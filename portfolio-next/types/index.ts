export interface ProjectTag {
  label: string;
  color: string;
  border: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: ProjectTag[];
  imageUrl: string;
  imageAlt: string;
  reversed?: boolean;
  figmaUrl?: string;
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  iconColor: string;
  hoverText: string;
  hoverBg: string;
  iconBg: string;
}

export interface ProcessStep {
  id: number;
  icon: string;
  title: string;
  description: string;
}
