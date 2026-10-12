import { img } from "@/lib/media";

/**
 * Homepage copy: the starting content, used until it is edited in the admin.
 * DRAFT wording for review: it makes no claims about results, rankings,
 * accreditation or partners, and should stay that way unless the academy can
 * evidence them.
 */
export const home = {
  hero: {
    headlineStart: "Learn with purpose.",
    headlineAccent: "Grow with confidence.",
    lead: "Discover practical, expert-led learning experiences designed to help you build skills, unlock opportunities, and shape your future.",
    main: img("hero/hero-main.jpg"),
    detail: img("hero/hero-detail.jpg"),
    // The two small floating cards over the photos.
    badgeOne: { label: "Every class", value: "In person, on campus" },
    badgeTwo: { label: "Between sessions", value: "Coffee corner and lounge" },
  },

  why: {
    title: "Why learn with Skills Hub",
    lead: "Six things you can expect from every program, whatever you study.",
    image: img("about/about-philosophy.jpg"),
    reasons: [
      {
        title: "Experienced instructors",
        text: "You learn from people who have done the work they teach, and who know how to explain it.",
      },
      {
        title: "Practical learning",
        text: "Most of your time goes on doing: exercises, case studies and tasks, with guidance as you go.",
      },
      {
        title: "Structured programs",
        text: "Each program follows a planned sequence of modules, so skills build on each other in a sensible order.",
      },
      {
        title: "A supportive environment",
        text: "Groups are kept to a size where questions are welcome and nobody is left behind.",
      },
      {
        title: "Skills for real-world use",
        text: "You finish with work you have made yourself and methods you can apply the next day.",
      },
      {
        title: "Continuous development",
        text: "Programs connect, so when you are ready for the next step there is a clear one to take.",
      },
    ],
  },

  categories: {
    title: "Find your field",
    lead: "Browse by subject area to see what is on offer.",
  },

  experience: {
    title: "How learning happens here",
    lead: "A Skills Hub class is something you take part in, not something you sit through.",
    rows: [
      {
        large: img("experience/instructor-led.jpg"),
        small: img("experience/discussion.jpg"),
        facets: [
          {
            title: "Instructor-led sessions",
            text: "Every class is taught live by an instructor who demonstrates, explains and answers questions as they come up.",
          },
          {
            title: "Interactive discussions",
            text: "You compare approaches, question assumptions and learn from the experience of the people around you.",
          },
        ],
      },
      {
        large: img("experience/practical.jpg"),
        small: img("experience/projects.jpg"),
        facets: [
          {
            title: "Practical activities",
            text: "New ideas are followed straight away by exercises, so you find out what you have understood while help is at hand.",
          },
          {
            title: "Hands-on projects",
            text: "Longer programs build towards a project of your own that brings the skills together.",
          },
        ],
      },
      {
        large: img("experience/collaboration.jpg"),
        small: img("experience/support.jpg"),
        facets: [
          {
            title: "Collaboration",
            text: "You work in pairs and small groups, the way most real work gets done.",
          },
          {
            title: "Learning support",
            text: "Instructors give individual feedback, and advisors help with anything from schedules to choosing what to study next.",
          },
        ],
      },
    ],
  },

  stories: {
    title: "Student stories",
    lead: "What learners made, and what they have to say about it.",
  },

  admissions: {
    title: "Your next chapter starts here.",
    lead: "Browse the programs, or talk it through with an advisor first. Either way, there is no obligation.",
  },

  faq: {
    title: "Questions, answered",
    lead: "If yours is not here, an advisor will be glad to help.",
  },
};

/** Wording for the labelled placeholder shown while no real student stories exist. Not editable: it is not content. */
export const storiesPlaceholder = {
  note: "Layout preview. No student has been quoted here: this section is waiting for real stories, shared with consent, and is hidden on the live site until there is one.",
  quote: "A learner's own words about their experience will appear here once they have agreed to share them.",
  name: "Student name",
  program: "Program completed",
  achievement: "A project or achievement the student is proud of",
};
