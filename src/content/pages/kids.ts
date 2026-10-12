import { img } from "@/lib/media";

/**
 * Coding for Kids page: the starting content, used until it is edited in the admin.
 *
 * DRAFT. The academy has confirmed that it teaches coding to kids, on site.
 * The details here (what a course covers, how classes run) are plausible
 * placeholders to be replaced with the real ones. No ages, prices or results
 * are stated, because none have been confirmed.
 */
export const kids = {
  headlineStart: "Coding for kids.",
  headlineAccent: "Play, build, create.",
  lead: "Kids do not just use technology here, they make it. In small, friendly classes at the academy, they build their own games, stories and animations, and learn to think like programmers along the way.",
  /** Shown beside the animated code blocks on wide screens. Optional. */
  image: img("kids/kids-cover.jpg"),
  /** The program this page books. Its slug, from Programs. */
  programSlug: "coding-for-kids",

  // The stack of code blocks in the hero. Short lines work best.
  blocks: ["when ▶ clicked", "move 10 steps", "repeat 4 times", "say “Hello!”", "play a sound"],

  exploreTitle: "What they will make",
  exploreLead: "Every class ends with something on the screen that was not there before.",
  explore: [
    { title: "Games", text: "Characters that move, jump and keep score, built from an idea of their own." },
    { title: "Stories and animations", text: "Scenes, dialogue and sound, brought to life one block at a time." },
    { title: "Puzzles and challenges", text: "Small problems to crack, each one teaching a new trick." },
    { title: "A project of their own", text: "Planned, built and presented by them, to show family and friends." },
  ],

  skillsTitle: "What they take home",
  skillsLead: "Coding is the tool. These are the lasting gains.",
  skills: [
    { title: "Problem solving", text: "Breaking a big idea into small steps they can actually do." },
    { title: "Patience and persistence", text: "Things break. They learn to find out why and fix it." },
    { title: "Creativity", text: "A blank screen becomes whatever they can imagine and build." },
    { title: "Confidence", text: "Standing up and showing something they made themselves." },
  ],

  classTitle: "How a class works",
  classPoints: [
    "Taught in person at the academy, in a fully equipped classroom.",
    "Small groups, so every child gets help the moment they are stuck.",
    "A short demonstration, then most of the time spent building.",
    "A calm, friendly room where questions are welcome.",
  ],

  parentsTitle: "For parents",
  parents: [
    {
      question: "Does my child need any experience?",
      answer: "No. Classes start from the very beginning and move at the group's pace.",
    },
    {
      question: "Do we need to bring a computer?",
      answer: "No. Everything your child needs is in the classroom.",
    },
    {
      question: "Can I wait at the academy?",
      answer: "Yes. Parents are welcome to use the lounge and coffee corner while class is on.",
    },
    {
      question: "How do I book a place?",
      answer: "Choose a start date on the Booking page and send a booking request. An advisor will confirm the place and the fee.",
    },
  ],

  ctaTitle: "Ready for their first line of code?",
  ctaLead: "See the next start dates and reserve a place.",
};
