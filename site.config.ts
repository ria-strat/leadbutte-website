/**
 * Site-wide switches. Change these, not the components.
 *
 * launched: when true, the build fails if any [[...]] placeholder remains in content/,
 *           and search engines may index the site. Leave false until every fact is confirmed.
 * applicationsOpen: flips the Apply page from "interest list" to "applications open".
 */
export const site = {
  name: "LEADButte",
  url: "https://www.leadbutte.org",
  email: "info@leadbutte.org",
  launched: false,
  applicationsOpen: false,
  applicationUrl: "[[FACT: application form URL]]",
  cohortYear: "2027–28",
  fiscalSponsor: "[[FACT: ARCH full legal name]]",
  fiscalSponsorShort: "ARCH",
  social: [
    { label: "Instagram", href: "[[FACT: Instagram URL]]" },
    { label: "Facebook", href: "[[FACT: Facebook URL]]" },
    { label: "LinkedIn", href: "[[FACT: LinkedIn URL]]" },
    { label: "TikTok", href: "[[FACT: TikTok URL]]" }
  ],
  /** Every cohort carries a region so a second region can be added without a rebuild. */
  regions: [{ slug: "butte", name: "Butte County" }]
} as const;

export const nav = [
  { href: "/why", label: "Why Leadership" },
  { href: "/program", label: "Program" },
  { href: "/apply", label: "Apply" },
  { href: "/partner", label: "Partner" },
  { href: "/impact", label: "Impact" },
  { href: "/about", label: "About" }
];
