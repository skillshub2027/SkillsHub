import { img } from "@/lib/media";
import type { Instructor } from "./types";

/**
 * DEMO instructors. These people do not exist: the names, biographies and
 * stock portraits are placeholders that show how a faculty profile is laid out.
 * Replace every entry with a real instructor (with their approval) before launch.
 *
 * Which programs an instructor teaches is not stored here. It is derived from
 * each program's `instructorIds`, so the two can never disagree.
 */
export const instructors: Instructor[] = [
  {
    id: "i-01",
    slug: "layla-haddad",
    fullName: "Layla Haddad",
    title: "Lead Instructor, Web Development",
    specialty: "Front-end development",
    portrait: img("instructors/portrait-01.jpg"),
    intro:
      "Layla teaches people to write code they understand. Her classes move in small steps, with every concept practised straight away, so beginners build real confidence instead of copying examples they cannot explain.",
    biography: [
      "Sample biography. Layla has spent her career building websites and web applications, and the last several years teaching others to do the same.",
      "She is known for patient, structured teaching and for insisting that learners explain their own code. Replace this text with the instructor's approved biography.",
    ],
    expertise: ["HTML and CSS", "JavaScript", "Responsive design", "Web accessibility"],
    qualifications: ["Sample qualification: degree in a computing discipline", "Sample qualification: teaching or training certificate"],
    experience: [
      { role: "Sample role: Senior Front-end Developer", organisation: "Organisation name", period: "Years" },
      { role: "Sample role: Web Development Trainer", organisation: "Organisation name", period: "Years" },
    ],
    teachingPhilosophy: "If you cannot explain a line of code, you have not finished learning it. We slow down until you can.",
    social: {},
    status: "published",
    demo: true,
  },
  {
    id: "i-02",
    slug: "daniel-okafor",
    fullName: "Daniel Okafor",
    title: "Instructor, Data and Analytics",
    specialty: "Data analysis and reporting",
    portrait: img("instructors/portrait-02.jpg"),
    intro:
      "Daniel helps professionals get answers out of their data. He teaches with real business datasets and focuses on the question behind each report, so learners leave able to analyse, not just operate the software.",
    biography: [
      "Sample biography. Daniel has worked as an analyst across several industries, building the reports and dashboards that managers rely on.",
      "His teaching starts from the decision a report needs to support and works backwards to the data. Replace this text with the instructor's approved biography.",
    ],
    expertise: ["Excel", "Power BI", "Data modelling", "Data storytelling"],
    qualifications: ["Sample qualification: degree in a quantitative discipline", "Sample qualification: vendor certification in analytics tools"],
    experience: [
      { role: "Sample role: Business Intelligence Analyst", organisation: "Organisation name", period: "Years" },
      { role: "Sample role: Analytics Trainer", organisation: "Organisation name", period: "Years" },
    ],
    teachingPhilosophy: "A dashboard is only as good as the question it answers. We start with the question.",
    social: {},
    status: "published",
    demo: true,
  },
  {
    id: "i-03",
    slug: "sofia-marin",
    fullName: "Sofia Marin",
    title: "Instructor, Design",
    specialty: "UX and interface design",
    portrait: img("instructors/portrait-03.jpg"),
    intro:
      "Sofia teaches design as a way of solving problems for people. Her learners spend as much time talking to users and testing ideas as they do in Figma, and finish with work they can explain and defend.",
    biography: [
      "Sample biography. Sofia has designed digital products for organisations of different sizes, from early ideas through to launch.",
      "She brings studio practice into the classroom through critique sessions, where learners present work and learn to give and take feedback. Replace this text with the instructor's approved biography.",
    ],
    expertise: ["User research", "Wireframing and prototyping", "Interface design", "Figma"],
    qualifications: ["Sample qualification: degree in a design discipline", "Sample qualification: professional design portfolio"],
    experience: [
      { role: "Sample role: Product Designer", organisation: "Organisation name", period: "Years" },
      { role: "Sample role: Design Tutor", organisation: "Organisation name", period: "Years" },
    ],
    teachingPhilosophy: "Design decisions should have reasons. I teach learners to find them and to say them out loud.",
    social: {},
    status: "published",
    demo: true,
  },
  {
    id: "i-04",
    slug: "omar-rahman",
    fullName: "Omar Rahman",
    title: "Senior Instructor, Business and Leadership",
    specialty: "Project management and leadership",
    portrait: img("instructors/portrait-04.jpg"),
    intro:
      "Omar draws on years of running projects and teams to teach management as a practical craft. His sessions are built on case studies and role-play, and he is direct about what tends to work and what does not.",
    biography: [
      "Sample biography. Omar has led projects and managed teams in a range of settings before moving into training and coaching.",
      "He teaches both project management and leadership programs, and works with organisations on training designed for their teams. Replace this text with the instructor's approved biography.",
    ],
    expertise: ["Project planning", "Risk management", "Team leadership", "Coaching"],
    qualifications: ["Sample qualification: postgraduate degree in management", "Sample qualification: professional project management certification"],
    experience: [
      { role: "Sample role: Programme Manager", organisation: "Organisation name", period: "Years" },
      { role: "Sample role: Leadership Facilitator", organisation: "Organisation name", period: "Years" },
    ],
    teachingPhilosophy: "Management is learned by practising the hard conversations, so we practise them.",
    social: {},
    status: "published",
    demo: true,
  },
  {
    id: "i-05",
    slug: "hannah-becker",
    fullName: "Hannah Becker",
    title: "Instructor, Languages and Communication",
    specialty: "Business English and presentation skills",
    portrait: img("instructors/portrait-05.jpg"),
    intro:
      "Hannah works with professionals who need to communicate clearly under pressure. Her classes are active and conversational, and she gives precise, kind feedback that helps learners hear how they sound to others.",
    biography: [
      "Sample biography. Hannah has taught English and communication skills to adult professionals for many years, in classrooms and inside companies.",
      "She leads the Business English program and the presentation skills workshop. Replace this text with the instructor's approved biography.",
    ],
    expertise: ["Business English", "Presentation coaching", "Professional writing", "Intercultural communication"],
    qualifications: ["Sample qualification: recognised English language teaching qualification", "Sample qualification: degree in languages or linguistics"],
    experience: [
      { role: "Sample role: Corporate Language Trainer", organisation: "Organisation name", period: "Years" },
      { role: "Sample role: Communication Coach", organisation: "Organisation name", period: "Years" },
    ],
    social: {},
    status: "published",
    demo: true,
  },
  {
    id: "i-06",
    slug: "karim-nasser",
    fullName: "Karim Nasser",
    title: "Instructor, Marketing",
    specialty: "Digital marketing strategy",
    portrait: img("instructors/portrait-06.jpg"),
    intro:
      "Karim teaches marketing as a discipline of choices: who to reach, where, and how to tell whether it worked. Learners plan campaigns for real organisations and present them as they would to a client.",
    biography: [
      "Sample biography. Karim has planned and run digital campaigns for businesses of different sizes, on both agency and client sides.",
      "His teaching focuses on strategy and measurement rather than platform tricks that date quickly. Replace this text with the instructor's approved biography.",
    ],
    expertise: ["Campaign strategy", "Search and content", "Social media", "Marketing analytics"],
    qualifications: ["Sample qualification: degree in marketing or business", "Sample qualification: platform advertising certifications"],
    experience: [
      { role: "Sample role: Digital Marketing Manager", organisation: "Organisation name", period: "Years" },
      { role: "Sample role: Marketing Trainer", organisation: "Organisation name", period: "Years" },
    ],
    teachingPhilosophy: "Platforms change every year. Knowing your audience does not.",
    social: {},
    status: "published",
    demo: true,
  },
];
