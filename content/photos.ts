// Photos from the LEAD folder (cohort retreat, day sessions, graduations, the old website).
// Confirm everyone pictured is fine with appearing on the public site before launch.
import type { PhotoData } from "@/components/Photo";

export const photos = {
  conversation: { src: "/images/photos/session-conversation.webp", alt: "Two participants in a lively conversation at a monthly day session", width: 1800, height: 1200, position: "30% 40%" },
  room: { src: "/images/photos/session-room.webp", alt: "A full room of cohort members at round tables during a day session", width: 1800, height: 1200 },
  retreat: { src: "/images/photos/retreat-session.webp", alt: "A facilitator speaks to the cohort at the leadership weekend retreat", width: 1600, height: 1105 },
  lounge: { src: "/images/photos/retreat-lounge.webp", alt: "Small-group discussion on couches during the retreat", width: 1600, height: 1066, position: "30% center" },
  graduation: { src: "/images/photos/graduation-stage.webp", alt: "Two speakers at the podium during a cohort graduation", width: 1600, height: 1067 },
  cohortGroup: { src: "/images/photos/cohort-group.webp", alt: "A LEADButte cohort posing together indoors", width: 1800, height: 1350 },
  groupOutdoor: { src: "/images/photos/group-outdoor.webp", alt: "A LEADButte cohort group portrait outdoors under palm trees", width: 942, height: 564 },
  dayBehavioral: { src: "/images/photos/day-behavioral-health.webp", alt: "Participants working through materials at a behavioral health day session", width: 960, height: 1076 },
  dayHealth: { src: "/images/photos/day-health.webp", alt: "Cohort members at tables during a health care day session", width: 952, height: 1067 },
  dayEducation: { src: "/images/photos/day-education.webp", alt: "The cohort gathered outside during an education day session", width: 958, height: 1076 }
} satisfies Record<string, PhotoData>;
