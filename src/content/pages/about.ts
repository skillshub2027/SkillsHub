import { img } from "@/lib/media";

/**
 * About page copy. DRAFT for the academy to review and replace. It describes
 * intent and approach only; it contains no founding dates, numbers, awards or
 * affiliations, because none have been verified.
 */
export const about = {
  hero: {
    title: "An academy built around what people can do next.",
    lead: "Skills Hub Academy teaches practical skills to adults who want to move forward, in their work and in their confidence.",
    image: img("about/about-environment.jpg"),
  },

  who: {
    title: "Who we are",
    paragraphs: [
      "Skills Hub is a training academy for people at every stage of working life: those starting out, those stepping up and those changing direction.",
      "We believe a good course should leave you able to do something you could not do before. That belief shapes what we teach, who teaches it and how each session is run.",
    ],
    image: img("about/about-story.jpg"),
  },

  mission: {
    title: "Mission",
    text: "To give people practical, well-taught learning that turns into real ability, and to make it accessible to anyone ready to put in the work.",
  },

  vision: {
    title: "Vision",
    text: "A community where learning is a normal part of working life, and where every learner has a clear next step in front of them.",
  },

  values: {
    title: "Values",
    items: [
      { title: "Knowledge", text: "We teach what is true and current, and we say so when something is uncertain." },
      { title: "Confidence", text: "We build it the honest way, through practice and feedback." },
      { title: "Progress", text: "We measure a program by what learners can do at the end of it." },
      { title: "Excellence", text: "We prepare carefully, teach attentively and keep improving our programs." },
      { title: "Opportunity", text: "We keep entry points clear so that more people can begin." },
      { title: "Human connection", text: "We keep groups small enough for people to know each other." },
    ],
  },

  philosophy: {
    title: "Educational philosophy",
    paragraphs: [
      "People learn skills by using them. Explanation matters, but it is practice with feedback that makes knowledge stick.",
      "So our programs are designed backwards from what a learner should be able to do, and every session gives time to doing it.",
    ],
    image: img("about/about-philosophy.jpg"),
  },

  methodology: {
    title: "Learning methodology",
    lead: "Every program follows the same rhythm, whatever the subject.",
    // A genuine sequence, so the steps are numbered.
    steps: [
      { title: "Show", text: "The instructor demonstrates the skill and explains the thinking behind it." },
      { title: "Practise", text: "You try it straight away on a guided exercise, with help close by." },
      { title: "Apply", text: "You use it on a realistic task or project, with less support each time." },
      { title: "Review", text: "You get specific feedback and know exactly what to work on next." },
    ],
  },

  community: {
    title: "Community and growth",
    paragraphs: [
      "A class is also a network. Learners meet people from other fields and at other stages, and many of those connections outlast the program.",
      "Because everyone learns in the same rooms, the conversations carry on over coffee and in the lounge, well after class has ended.",
    ],
    image: img("about/about-community.jpg"),
  },
};
