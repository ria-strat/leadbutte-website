export const partner = {
  header: {
    label: "Partner & invest",
    title: "Build the leadership Butte County's future depends on.",
    subhead:
      "Employers, foundations and partners invest in LEADButte because the people it develops go on to strengthen their organizations and the county."
  },
  audiences: [
    {
      id: "employers",
      label: "For employers",
      who: "County and city agencies, schools, health systems, nonprofits, businesses",
      title: "Grow the people you're counting on next.",
      body: [
        "Sponsoring a seat gives a rising staff member ten months of leadership practice and a network across the county they'll use for years. They bring specific practices back to your team.",
        "Employers including Northern Valley Catholic Social Service and the American Red Cross have sponsored staff seats."
      ],
      quote: "[[STORY: 2–3 sentence quote from a repeat sponsor on why they keep sending people]]",
      cta: { label: "Sponsor a seat ($2,500)", href: "/contact?topic=sponsor" }
    },
    {
      id: "funders",
      label: "For foundations and funders",
      who: "Community, regional and national foundations",
      title: "An investment that keeps paying out.",
      body: [
        "A grant to LEADButte builds the cross-sector relationships and skills that every other investment in Butte County relies on to succeed. We track outcomes for each cohort, from new roles to board seats to collaborations started, and report back.",
        "[[DECISION: keep “We track outcomes…” only if the 2027–28 outcome tracking is real and staffed. Otherwise use “We'll report back on what changes.”]]"
      ],
      cta: { label: "Talk with us about a grant", href: "/contact?topic=grant" }
    },
    {
      id: "collaboratives",
      label: "For collaboratives and partner programs",
      who: "Collaboratives, coalitions, initiatives with implementation funding",
      title: "Make leadership part of the plan.",
      body: [
        "If your grant or initiative depends on people working across organizations, write LEADButte in as your leadership development partner. We'll provide budget language and deliver it with you.",
        "The Butte Resilience Collaborative's community resilience plan calls for “a community leadership program focused on cross-sector collaboration.” [[DECISION: say LEADButte is that program only if BRC confirms it in writing. The published plan does not name LEADButte.]]"
      ],
      cta: { label: "Get partner language", href: "/contact?topic=partner" }
    },
    {
      id: "business",
      label: "For local businesses",
      who: "Businesses that want to back the county's next leaders",
      title: "Put your name behind the county's next leaders.",
      body: [
        "Sponsorships from $1,000 to $10,000+ support scholarships and program costs, with recognition at events and on this site. [[DECISION: define sponsorship levels and what each includes before publishing amounts.]]"
      ],
      cta: { label: "Become a sponsor", href: "/contact?topic=sponsor" }
    }
  ],
  scholarship: {
    title: "Fund a scholarship seat.",
    body: "$2,500 sponsors a seat for a leader from a small nonprofit or a community outside Chico. You choose whether to be named.",
    cta: { label: "Fund a seat", href: "[[FACT: donation link via ARCH]]" }
  },
  sponsors: {
    label: "Current and past sponsors",
    note: "[[FACT: confirm these are current and OK to display]]",
    logos: [
      { name: "American Red Cross", src: "/images/sponsors/american-red-cross.png", width: 1187, height: 361 },
      { name: "Golden Valley Bank Community Foundation", src: "/images/sponsors/golden-valley-bank-foundation.png", width: 320, height: 113 },
      { name: "Camp Fire Collaborative", src: "/images/sponsors/camp-fire-collaborative.png", width: 600, height: 600 }
    ]
  }
};
