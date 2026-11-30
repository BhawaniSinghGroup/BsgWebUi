export interface CardItem { title: string; text: string; eyebrow?: string; }
export interface ServiceItem extends CardItem { value: string; }

export const services: ServiceItem[] = [
  { title: 'Website updates & fixes', text: 'Improve an existing website, fix issues, refresh key pages or add a clearly scoped feature without starting over.', value: 'Make the changes your business needs now.' },
  { title: 'Web app features', text: 'Add a feature, improve a workflow or build a focused internal tool that fits the way your team already works.', value: 'Move your existing digital product forward.' },
  { title: 'Automation & integration', text: 'Connect everyday tools, work with APIs and reduce repetitive tasks with practical integrations.', value: 'Make the systems you already use work better together.' },
  { title: 'Freelance & contract development', text: 'Get focused development support for a short project, a defined backlog item or a temporary gap in your team.', value: 'Add experienced hands for a specific piece of work.' },
  { title: 'Prototypes & technical guidance', text: 'Validate an idea, build a small proof of concept or get a clear second opinion before committing to a bigger build.', value: 'Find the right next step before investing more.' }
];

export const industries = ['Healthcare', 'Financial services', 'Retail', 'Professional services', 'Technology', 'Logistics', 'Startups', 'Small & medium businesses', 'Enterprise'];
export const technologies = { Web: ['Angular', 'TypeScript', 'Responsive design'], Backend: ['.NET', 'ASP.NET Core', 'C#'], Integration: ['REST APIs', 'Automation', 'Practical workflows'], Delivery: ['GitHub', 'Docker', 'CI/CD'], Data: ['PostgreSQL', 'SQL Server'] };
export const principles = ['Honest communication', 'Useful work over empty promises', 'Care for people and the planet', 'Thoughtful, practical decisions', 'Quality in the details', 'Long-term thinking'];
