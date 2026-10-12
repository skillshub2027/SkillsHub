import { img } from "@/lib/media";
import type { Category } from "./types";

/**
 * DEMO categories. They illustrate the layout and are not a statement of what
 * Skills Hub teaches. Edit, remove or add entries freely; programs point at a
 * category through `categoryId`.
 */
export const categories: Category[] = [
  {
    id: "technology",
    slug: "technology-digital-skills",
    name: "Technology and Digital Skills",
    description: "Build, analyse and automate with the tools modern workplaces run on.",
    image: img("categories/technology.jpg"),
    order: 1,
    demo: true,
  },
  {
    id: "business",
    slug: "business-management",
    name: "Business and Management",
    description: "Plan projects, read the numbers and run teams with more confidence.",
    image: img("categories/business.jpg"),
    order: 2,
    demo: true,
  },
  {
    id: "languages",
    slug: "languages-communication",
    name: "Languages and Communication",
    description: "Speak, write and present clearly in the settings that matter to you.",
    image: img("categories/languages.jpg"),
    order: 3,
    demo: true,
  },
  {
    id: "creative",
    slug: "creative-arts-design",
    name: "Creative Arts and Design",
    description: "Turn ideas into considered, well-made visual and digital work.",
    image: img("categories/creative.jpg"),
    order: 4,
    demo: true,
  },
  {
    id: "professional",
    slug: "professional-development",
    name: "Professional Development",
    description: "Strengthen the habits and judgement that carry a career forward.",
    image: img("categories/professional.jpg"),
    order: 5,
    demo: true,
  },
  {
    id: "workshops",
    slug: "workshops-specialized-training",
    name: "Workshops and Specialized Training",
    description: "Short, focused sessions on one skill, taught hands-on.",
    image: img("categories/workshops.jpg"),
    order: 6,
    demo: true,
  },
  {
    id: "kids",
    slug: "coding-for-kids",
    name: "Coding for Kids",
    description: "Young learners build games, stories and animations while learning to think like programmers.",
    image: img("kids/kids-cover.jpg"),
    order: 7,
    demo: true,
  },
];
