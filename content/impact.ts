export const impact = {
  ready: false, // Leave out of the nav until the January alumni check-in returns.
  header: {
    label: "Alumni & impact",
    title: "The proof is in who they've become.",
    subhead: "[[FACT: alumni count]] leaders from [[FACT: number of cohorts]] cohorts now working across Butte County."
  },
  outcomes: [
    { value: "[[FACT: X of Y]]", label: "took on a new role or promotion" },
    { value: "[[FACT: X of Y]]", label: "reach out to cohort contacts for work" },
    { value: "[[FACT: X]]", label: "employers have sponsored seats" },
    { value: "[[FACT: X]]", label: "serve on boards, commissions or advisory groups" }
  ],
  stories: [
    {
      name: "[[FACT: alum name]]",
      role: "[[FACT: role, organization, class]]",
      body: "[[STORY: 100–150 words, third person: who they are, what they did differently because of LEADButte, what changed. Written permission from check-in question 6.]]"
    },
    {
      name: "[[FACT: alum name]]",
      role: "[[FACT: role, organization, class]]",
      body: "[[STORY: second alumni story, same format]]"
    }
  ],
  classes: [
    { year: "2023", region: "butte", members: ["[[FACT: Class of 2023 roster, name and organization, with consent]]"] },
    { year: "2024", region: "butte", members: ["[[FACT: Class of 2024 roster]]"] },
    { year: "2025", region: "butte", members: ["[[FACT: Class of 2025 roster]]"] }
  ],
  alumniCta: {
    title: "You're the reason this works.",
    body: "Nominate someone for 2027–28, host a session, or ask your employer to sponsor a seat.",
    actions: [
      { label: "Nominate a leader", href: "/apply#interest" },
      { label: "Get involved", href: "/contact?topic=alumni" }
    ]
  }
};
