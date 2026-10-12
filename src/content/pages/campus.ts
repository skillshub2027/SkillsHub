import { img } from "@/lib/media";

/** Icons a facility can use. The admin offers these by name. */
export const facilityIcons = ["classroom", "computer", "coffee", "lounge", "library", "projects", "wifi", "accessible"] as const;
export type FacilityIcon = (typeof facilityIcons)[number];

/**
 * Campus page: the starting content, used until it is edited in the admin.
 *
 * DRAFT. It reflects what the academy has said about the space: that teaching
 * happens on site, that rooms are fully equipped, and that there is somewhere
 * to have a coffee and rest. Anything more specific (numbers of rooms, kinds
 * of equipment, opening times) should be added only once confirmed. The
 * photographs are stock placeholders for real photos of the academy.
 */
export const campus = {
  title: "A place you will want to come and learn.",
  lead: "Every Skills Hub class happens here, in person: in bright, fully equipped rooms, with a coffee corner and a lounge for the time in between.",
  image: img("about/about-environment.jpg"),

  introTitle: "Built for learning together",
  introText:
    "Skills Hub is a real place, not a login. You come in, sit down with your instructor and your group, and work side by side. We have set the academy up so that being here is a pleasure: comfortable, well equipped and easy to settle into.",

  facilitiesTitle: "What you will find here",
  facilities: [
    {
      icon: "classroom" as FacilityIcon,
      title: "Bright, comfortable classrooms",
      text: "Rooms laid out for working together, with space to move and screens everyone can see.",
    },
    {
      icon: "computer" as FacilityIcon,
      title: "Fully equipped",
      text: "Everything a class needs is already in the room, so you can walk in and start.",
    },
    {
      icon: "coffee" as FacilityIcon,
      title: "Coffee corner",
      text: "Make a coffee or a tea before class, or take one into the break.",
    },
    {
      icon: "lounge" as FacilityIcon,
      title: "A lounge to rest in",
      text: "Somewhere comfortable to sit down, catch your breath and talk between sessions.",
    },
    {
      icon: "projects" as FacilityIcon,
      title: "Room for projects",
      text: "Tables for group work, and space to spread out when a project needs it.",
    },
    {
      icon: "accessible" as FacilityIcon,
      title: "Rest rooms and the essentials",
      text: "Clean, well-kept facilities, so a long day of learning stays a comfortable one.",
    },
  ],

  galleryTitle: "Take a look around",

  visitTitle: "Come and see it for yourself.",
  visitText: "The best way to judge a place is to walk around it. Get in touch and we will show you the academy.",
};
