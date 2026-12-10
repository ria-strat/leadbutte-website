export const about = {
  header: { label: "About", title: "Built in Butte County, by people who live here." },
  story: [
    "LEADButte began in 2022, growing out of the Community Leadership Program at the North Valley Community Foundation. It started from a simple observation: the county's toughest moments, including the 2018 Camp Fire, showed how much depends on people who can lead across organizations, and how few of them there were. [[FACT: confirm this matches how the founders describe the origin, including whether the Camp Fire shaped the 2022 founding]]",
    "Since then, [[FACT: cohorts]] cohorts and [[FACT: alumni count]] alumni have come through the program.",
    "Today LEADButte is a program of [[FACT: ARCH full legal name]] (ARCH), a 501(c)(3) nonprofit, which serves as its fiscal home. After a pause year with open community workshops, the full cohort returns in 2027–28."
  ],
  regional:
    "We're focused on Butte County first. Over time, we hope to share what we've learned with neighboring communities across the North State. [[DECISION: the November 19 meeting deferred regional expansion. Keep, soften or cut this line.]]",
  governance:
    "LEADButte is guided by an Advisory Team of local leaders from [[FACT: sectors represented on the current team]]. ARCH provides fiscal sponsorship and governance oversight.",
  // Headshots and names from the previous website's Advisory Team photos. Confirm who is on the team now.
  team: [
    { name: "Laura Cootsona", title: "Advisory Team Chair · Good | Well Consulting", photo: "/images/team/cootsona-laura.webp" },
    { name: "Jeff Boian", title: "[[FACT: title, organization]]", photo: "/images/team/boian-jeff.webp" },
    { name: "Joc Clark", title: "[[FACT: title, organization]]", photo: "/images/team/clark-joc.webp" },
    { name: "Gloria Halley", title: "[[FACT: title, organization]]", photo: "/images/team/halley-gloria.webp" },
    { name: "Keesha Hills", title: "[[FACT: title, organization]]", photo: "/images/team/hills-keesha.webp" },
    { name: "Norma Lacy", title: "[[FACT: title, organization]]", photo: "/images/team/lacy-norma.webp" },
    { name: "[[FACT: Tray or Travon]] Robinson", title: "[[FACT: title, organization]]", photo: "/images/team/robinson-tray.webp" },
    { name: "Jovanni Tricerri", title: "[[FACT: title, organization]]", photo: "/images/team/tricerri-jovanni.webp" },
    { name: "Evan Tuchinsky", title: "[[FACT: title, organization]]", photo: "/images/team/tuchinsky-evan.webp" },
    { name: "Scott Winter", title: "[[FACT: title, organization]]", photo: "/images/team/winter-scott.webp" }
  ] as { name: string; title: string; photo?: string }[],
  teamNote: "[[DECISION: this roster comes from the old website photos. Confirm who serves now, and add anyone missing (e.g. Liz Thrasher-Wheatley, Monica Wigman, Nathaniel Millard).]]"
};
