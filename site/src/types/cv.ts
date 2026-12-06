export interface Experience {
  company: string;
  time: string;
  title: string;
  location?: string;
  description?: string;
}

export interface Education {
  school: string;
  time: string;
  degree: string;
  location?: string;
  description?: string;
}

export interface Award {
  title: string;
  time: string;
  description?: string;
}

export interface Role {
  title: string;
  time: string;
}

export interface Skill {
  title: string;
  description: string;
}

export interface Publication {
  title: string;
  authors: string;
  journal: string;
  time: string;
  link?: string;
  abstract?: string | string[];
}

export interface Presentation {
  title: string;
  event: string;
  location: string;
  time: string;
  link?: string;
  abstract?: string | string[];
}

export function isExperience(
  element: Experience | Education,
): element is Experience {
  return "title" in element && "company" in element;
}

export function isEducation(
  element: Education | Experience,
): element is Education {
  return "school" in element && "degree" in element;
}

export function isSkill(
  element: Skill | Publication | Presentation,
): element is Skill {
  return "description" in element;
}

export function isPublication(
  element: Skill | Publication,
): element is Publication {
  return "authors" in element;
}

export function isPresentation(
  element: Skill | Presentation,
): element is Presentation {
  return "event" in element;
}
