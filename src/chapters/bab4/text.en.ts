import type { Text } from "./text.id";

const CORRELATION = ["0 unrelated", "1 always rise together"];
const COMMUNICATION = { kemudahan: "Ease", respons: "Response speed", frekuensi: "Frequency" };

/**
 * Judul, paragraf, dan kutipannya dari halaman Inggris buku (bagian ENG di Figma); catatan grafiknya ditulis di sini dengan
 * istilah yang sama. Istilahnya: docs/istilah-inggris.md. Kalau naskah Indonesianya berubah, `npm test` menunjukkan kalimat
 * mana yang perlu dicocokkan ulang.
 */
const text: Text = {
  title: "Performance Review & Strengthening",
  aside: { title: "Action Agenda", text: "Covers internal issues, funding access, Ditmawa service satisfaction, cluster scorecards, and five 2027 agendas." },

  ringkasan: {
    title: "Review & Agenda 2026",
    text: "Mapping organisational challenges, service quality, support gaps, and SO strengthening agendas.",
    stats: ["Issue replies citing internal problems", "Perceived impact score: funding", "Ditmawa service satisfaction index"],
    left: "Despite programme realisation reaching **92.4%**, some **74.8%** of constraint responses cite internal issues, chiefly board commitment, member participation, coordination, and HR renewal. **Funding scored highest** for perceived impact (**4.57**), followed by HR quality and size (4.44) and internal coordination (4.41). These findings indicate that stronger performance requires attention to both internal capacity and resource access.",
    right: "Ditmawa’s service satisfaction index stands at **3.62 out of 5**; mentoring scored highest, while response speed needs improvement. OMDA ranked lowest on **seven of eight** cross-cluster benchmark indicators. These diverse needs shape **five strengthening agendas**: sustainable networks, proportional support, funding transparency, renewal and coordination, plus reliable information and administration.",
    quote: "How can internal capacity and institutional support sustainably address the diverse needs of Student Organisations?",
  },

  faktor: {
    dana: "Funding support", sdm: "HR quality & size", koordinasi: "Internal coordination",
    partisipasi: "General student turnout", regulasi: "IPB rules & policies", fakultas: "Faculty / department support",
  },

  tantangan: {
    number: "4.1",
    title: "Internal Governance Challenges & Cluster Dynamics",
    headline: "Three in Four Replies Cite Internal Issues",
    names: {
      komitmen: "Board commitment & activity", partisipasi: "Member turnout & interest", koordinasi: "Internal coordination & comms",
      sdm: "HR & renewal", dana: "Funds & funding", waktu: "Time, schedules & coursework", regulasi: "Rules, admin & permits",
      mitra: "External / partners", dukungan: "Faculty / Ditmawa support", fasilitas: "Facilities & gear",
    },
    figure: {
      number: "Figure 22",
      title: "Distribution of SO Management Constraint Themes",
      note: "Share of replies citing the theme. One reply can cite several",
      legend: ["Internal issues", "Other themes"],
      tip: (n) => `${n} of 143 replies`,
      source: "Source: SO LPJ 2026 (143 replies)",
    },
    intro: "Although programme realisation reached **92.4%** ([Figure 6](/en/performance#figure-6)), Student Organisations still face operational challenges. Of 156 reporting SOs, **143 submitted** constraint responses while 13 left the field blank. Some **74.8%** of responses cited at least one internal organisational issue, averaging **3.2 constraint themes** per reply (Panel 40).",
    panel40: {
      number: "Panel 40",
      title: "Share of Internal SO Management Constraints",
      internal: "of replies cite internal issues",
      counted: "Commitment, coordination, or HR within the board",
      parts: { internal: (n) => `${n} replies`, lain: (n) => `${n} others` },
      tip: (internal, other) => [`${internal} replies cite internal issues`, `${other} replies cite only other constraints`],
      themes: (n) => `${n} themes`,
      average: "average per reply",
      note: (academic, empty) => `${academic} replies cite academic workloads. ${empty} SOs left it blank.`,
    },
    body1: "**Board commitment and activity (51.0%)** led all constraints, followed by member turnout and interest (48.3%), internal coordination (42.7%), and HR renewal (40.6%). Time and coursework pressures also appeared in 35.7% of replies (Figure 22). These patterns highlight the need for stronger cadre pipelines, clearer task division, and SO schedules aligned with academic calendars.",
    stamp: {
      text: "Board commitment and member turnout anchor internal constraints.",
      note: (first, second, all) => `Cited ${first} and ${second} times in ${all} replies`,
    },
    heading1: "Internal Challenges Vary by Cluster",
    figure23: {
      number: "Figure 23",
      title: "Primary Constraint Themes by SO Cluster",
      note: "The theme cited most often in each cluster",
      head: "Cluster",
      lead: "Top constraint theme",
      column: "Share of replies citing it",
      regulation: "Cite rules / admin",
      tie: "; ",
      tip: (n, of) => `${n} of ${of} replies`,
      source: "Source: SO LPJ 2026 (143 replies)",
      legend: ["Clusters with at least ten replies", "Central and IOMS, a small base of 6 and 3 replies"],
    },
    body2: "Member turnout leads constraints in Regional (**52.2%**) and OMDA (**57.1%**), whereas UKM faces board commitment issues (**64.7%**) and Community cites internal coordination (64.7%) (Figure 23). This variation across clusters underscores the need for **tailored mentoring** aligned with each organisation’s structure and management needs.",
    heading2: "Funding, HR, and Coordination Rank Most Impactful",
    figure24: {
      number: "Figure 24",
      title: "Perceived Impact of Enabling Factors on SO Performance",
      note: "On a scale of 1 to 5, a higher score means a stronger perceived impact",
      colors: ["Top three factors", "Other factors"],
      head: { name: "Factor", columns: ["Impact score"], status: "Compared with 2025" },
      legend: { from: "2025", to: "2026" },
      change: (up, n) => `${up ? "up" : "down"} ${n}`,
      tip: (from, to) => `${from} in 2025, ${to} in 2026`,
      source: "Source: SO LPJ 2025 and 2026 (156 reporters, 149 for faculty support). The 2025 scores are indicative",
    },
    body3: "Amid varied internal barriers, funding scored highest for performance impact (**4.57**), followed by HR quality and size (**4.44**) and internal coordination (**4.41**) (Figure 24). Indicatively versus 2025, funding’s score rose **0.11 points**. This places financial support and internal capacity building side by side as twin pillars of SO mentoring.",
  },

  pendanaan: {
    number: "4.2",
    title: "Realisation Gaps and Funding Access",
    headline: "Funding Matters Most, Yet Access Stays Uneven",
    intro: "Funding was cited in **38.5%** of constraint responses (Figure 22) and 40.9% of suggestions submitted to Ditmawa. Non-BPPTN sources provide **88.0%** of total funding, with a median share of **78.5%** among positively funded Student Organisations. In addition, **37 Student Organisations** recorded no BPPTN funding and five reported zero total funds (Panel 41). This disparity in funding conditions provides essential context for assessing financial support needs.",
    panel41: {
      number: "Panel 41",
      title: "SO Funding Mix and Coverage",
      note: "Share of funding that does not come from BPPTN, the government funding distributed through IPB",
      names: ["Total funding sum", "Median per SO"],
      tips: ["Of the total funding of all reporting SOs", "Among SOs with funding above zero"],
      foot: ["SOs with no BPPTN funding", "of them with zero total funds"],
    },
    heading1: "Funding Gaps Do Not Always Mirror Realisation",
    figure: {
      number: "Figure 25",
      title: "BPPTN Funding Access vs Realisation Rate by Cluster",
      note: "Share of SOs in each cluster with no BPPTN funding, and share of their planned programmes realised",
      legend: ["OMDA and Central, the two extremes", "Other clusters"],
      head: "SO Cluster",
      columns: ["No BPPTN funding", "Programme realisation", "Gap"],
      tip: (without, of, done, plan) => [`${without} of ${of} SOs with no BPPTN funding`, `${done} of ${plan} programmes realised`],
      source: "Source: SO LPJ 2026 (156 reporters). Central and IOMS have a small base, with fewer than ten reporters",
    },
    body1: [
      "No reporting OMDA recorded BPPTN funding, yet they hit **88.8%** realisation. By contrast, all Central SOs received BPPTN funding while reaching **79.2%** realisation (Figure 25). This gap shows that **BPPTN access** does not automatically translate into higher programme completion.",
      "Total funding correlates strongly with programme count (**0.68**) yet weakly with realisation rate (**0.13**) in interim analysis ([Panel 29](/en/performance#panel-29)). Thus, funding tracks **activity volume** more closely than plan completion. Financial support should therefore be paired with stronger work-programme planning and execution.",
    ],
  },

  layanan: {
    number: "4.3",
    title: "Ditmawa Service Quality and Communication",
    headline: "Service Rating 3.62 of 5",
    intro: "Ditmawa’s service satisfaction index reached **3.62 out of 5**, with a median of 3.67 across 156 reporting Student Organisations, down **0.11 points** indicatively compared with 2025. Overall, 14.7% rated services very satisfied and 46.2% satisfied, bringing positive assessments to **60.9%** (Panel 42). Although favourable views predominate, meaningful room remains to improve service quality.",
    panel42: {
      number: "Panel 42",
      title: "Ditmawa Service Satisfaction Index",
      note: "Ditmawa is IPB’s Directorate of Student Affairs. On a scale of 1 to 5, and the 2025 score is indicative",
      row: "Satisfaction index",
      group: "SOs by their average score",
      names: { sangat: "Very satisfied", puas: "Satisfied", kurang: "Low" },
      center: "satisfied",
      sub: { sangat: "Score of 4.5 and above", puas: "Score of 3.5 to 4.5", kurang: "Score below 3.5" },
      tip: (n) => `${n} of 156 SOs`,
    },
    heading1: "Mentoring Scores High; Speed & Facilities Lag",
    figure: {
      number: "Figure 26",
      title: "Satisfaction Across Six Ditmawa Service Dimensions",
      note: "Share of SOs by answer, then the mean score from 1 to 5",
      rail: "Mean",
      names: {
        pendampingan: "Mentoring & guidance", pengembangan: "Development support", pembinaan: "Coaching services",
        dana: "Funds & facilities", kemudahan: "Ease of communication", respons: "Response speed",
      },
      sides: ["Dissatisfied", "Neutral", "Satisfied / very satisfied"],
      tip: (name, n, share) => `${name}: ${n} SOs (${share})`,
      source: "Source: SO LPJ 2026 (156 reporters)",
    },
    body1: [
      "**Mentoring and guidance achieved the highest rating (3.76)**, with 66.7% of Student Organisations satisfied or very satisfied. Development support and coaching services each scored 3.69, indicating broadly favourable views of capacity-building support (Figure 26).",
      "**Response speed scored lowest (3.45)**, while funds and facilities drew the largest dissatisfied share (13.5%) (Figure 26). These results prioritise faster response times and a review of facility support as core targets for Ditmawa service improvements next cycle.",
    ],
    heading2: "Timely Info and Admin Lead Feedback Themes",
    body2: "Student Organisation facilitation was the most frequently selected improvement area (**37.2%**), ahead of service and administration (28.8%), coaching and mentoring (21.2%), and information and communication (20.5%) (Panel 43). Across 115 suggestions and 96 substantive critiques, timely and clear information ranked first, in **47.8%** of suggestions and **50.0%** of critiques, followed by administration (43.5% and 47.9%) (Figure 27). A further **20 Student Organisations** highlighted abrupt schedules or notices.",
    panel43: {
      number: "Panel 43",
      title: "Ditmawa Service Improvement Priorities",
      note: "Of 156 reporting SOs, multiple choice",
      names: { fasilitasi: "SO facilitation", administrasi: "Service & administration", pembinaan: "Coaching & mentoring", informasi: "Information & communication" },
      tip: (n) => `${n} of 156 SOs`,
    },
    figure27: {
      number: "Figure 27",
      title: "Themes of SO Feedback and Criticism Towards Ditmawa",
      note: "Share of suggestions and critiques citing the theme. One answer can cite several themes",
      names: {
        informasi: "Timely & clear info", administrasi: "Admin, red tape & permits", pendanaan: "Funding & disbursement",
        respons: "Responsiveness & comms", pembinaan: "Coaching, mentoring & training", pemerataan: "Equity & cluster attention",
        fasilitas: "Facilities & gear", pelibatan: "SO voice & engagement", jadwal: "Event schedule & timeline", apresiasi: "Appreciation",
        eksternal: "External partners & networks", kelembagaan: "Institutional alignment", lain: "Others",
      },
      sides: ["Suggestions", "Critiques"],
      legend: ["Top two themes", "Other themes"],
      tip: (suggestions, critiques) => `${suggestions} suggestions and ${critiques} critiques`,
      source: "Source: SO LPJ 2026 (115 suggestions and 96 critiques)",
    },
    heading3: "Communication Links Positively to Satisfaction",
    body3: "Some **26.3%** of reporting Student Organisations report low communication frequency with Ditmawa. Communication frequency correlates positively with the satisfaction index at **0.58** and is statistically significant (Panel 44). While not establishing causation, this supports stronger communication through **scheduled updates**, clearer administrative workflows, and defined service response targets.",
    panel44: {
      number: "Panel 44",
      title: "Communication Frequency & Satisfaction Correlation",
      note: "How often SOs communicate with Ditmawa. Each square is one SO",
      names: { rendah: "Low", lain: "Moderate to high" },
      tip: (n) => `${n} of 156 SOs`,
      foot: { title: "Moderate and significant correlation", note: "SOs that communicate more often tend to be more satisfied" },
      ends: CORRELATION,
    },
  },

  kesenjangan: {
    number: "4.4",
    title: "Mapping Cross-Cluster Support Gaps",
    headline: "OMDA Lowest on Seven of Eight Indicators",
    intro: "**OMDA recorded the lowest scores on seven of eight indicators**, covering reporting, realisation, collaboration value and frequency, faculty support, service satisfaction, and BPPTN utilisation. Meanwhile, Regional posted the lowest share of award-winning Student Organisations (34.2%) (Panel 45). Covering clusters with at least ten reporting units, this comparison informs support rather than quality ranking.",
    panel45: {
      number: "Panel 45",
      title: "Eight Cross-Cluster Benchmark Indicators",
      note: "The value of each cluster on eight indicators. Numbers without a percent sign are scores from 1 to 5",
      names: {
        cakupan: "LPJ coverage", realisasi: "Programme realisation", dampak: "Collaboration impact", kolaborasi: "More than five collaborations",
        fakultas: "Faculty support", kepuasan: "Ditmawa rating", bpptn: "BPPTN access", prestasi: "Award share",
      },
      source: "Compares Regional, UKM, Community, and OMDA, the clusters with at least ten reporters",
    },
    heading1: "Five of Nine Scores Below 4.0 Come from OMDA",
    figure: {
      number: "Figure 28",
      title: "Perceived Factor-Impact Scores by Cluster (Scale 1–5)",
      note: "The longer the bar, the further the score is below 4.0. Scores of 4.0 or above, including all Regional ones, are not shown",
      short: { dana: "Funding support", sdm: "HR", koordinasi: "Coordi\u00adnation", partisipasi: "Student turnout", regulasi: "IPB rules", fakultas: "Faculty support" },
      tip: (n) => `Based on ${n} reporting SOs`,
      source: "Source: SO LPJ 2026 (156 reporters). Central and IOMS have a small base, with fewer than ten reporters",
    },
    body1: "Of **nine factor-impact scores** below 4.0, five came from OMDA: faculty support (**2.87**), IPB rules (**3.38**), student turnout (3.69), plus HR and internal coordination (**3.94**) (Figure 28). These ratings reflect perceived influence on performance, not the quality of support received.",
    stamp: {
      text: "OMDA ranked lowest on seven of eight benchmark indicators.",
      note: "A basis for support, not a quality ranking",
      unit: "indicators",
    },
    heading2: "Service Experience Differs Across Clusters",
    body2: "Across seven Ditmawa service aspects, the average is **3.56**: OMDA sits at **2.88**, whereas Central reaches **4.00** across six reporters (Panel 46). Communication aspects scored between **3.19 and 3.53**. These gaps provide a basis for tailoring service delivery more closely to each cluster’s specific needs.",
    panel46: {
      number: "Panel 46",
      title: "Average Rating Across Seven Ditmawa Service Aspects",
      note: "On a scale of 1 to 5. Includes communication frequency, so it differs from the six-item index",
      all: "Overall",
      few: (cluster, n) => `${cluster}, only ${n}\u00a0reporters`,
      group: "Communication aspects",
      names: COMMUNICATION,
    },
    heading3: "Support Gaps Do Not Erase Reach Potential",
    body3: "Despite trailing on several indicators, OMDA achieved the highest turnout ratio at **186 participants** per programme ([Figure 8](/en/performance#figure-8)). This potential merits **targeted network**, funding, and institutional support. Still, OMDA’s **47.1%** reporting coverage ([Figure 5](/en/landscape#figure-5)) must be weighed when drawing conclusions.",
  },

  agenda: {
    number: "4.5",
    title: "Strengthening Agenda and Follow-Up",
    headline: "Five Strengthening Agendas to Build on Progress",
    intro: [
      "Chapters I to IV show that growth in SO numbers and programme delivery must go hand in hand with stronger **internal capacity**, funding, networks, and **service quality**.",
      "**Five strengthening agendas** translate these evaluation findings into proposed cross-stakeholder actions, accompanied by **initial indicators** ready for refinement next cycle.",
    ],
    headings: [
      "Sustainable Networks and Proportional Support",
      "Funding Transparency, Renewal and Coordination",
      "More Predictable Information and Administration",
    ],
    labels: { why: "Evidence", watch: "Metric" },
    items: {
      jejaring: {
        title: "Sustainable Networks",
        who: "For Ditmawa, partners, alumni, and SOs",
        act: "Build a partner and alumni hub, and foster repeat collaborations.",
        why: (n) => `The private sector is rated highest for impact by **${n.dampak}** of SOs, yet only **${n.mudah}** find it the easiest to engage. Partner issues are cited in **${n.mitra}** of replies.`,
        watch: () => "Repeat partnerships, which need a new item in the form",
      },
      dukungan: {
        title: "Proportional Support",
        who: "For Ditmawa, faculties, and SOs",
        act: "Tailor support schemes for OMDA and non-BPPTN SOs, including faculty focal points.",
        why: (n) => `**No reporting OMDA** recorded BPPTN funding. Their service rating is **${n.omda}**, below the overall average of **${n.semua}**. Structural shift is cited in **${n.transisi} replies**.`,
        watch: () => "OMDA’s service rating and the share of SOs with BPPTN funding",
      },
      dana: {
        title: "Funding Transparency",
        who: "For Ditmawa and faculties",
        act: "Publish BPPTN criteria and allocations, plus competitive grants for non-BPPTN SOs (OMDA and Community).",
        why: (n) => `**${n.non}** of funds are non-BPPTN, rising to **${n.nonOmda}** in OMDA and **${n.nonKomunitas}** in Community.`,
        watch: (n) => `Service rating for funds and facilities, now **${n.fasilitas}** out of 5`,
      },
      regenerasi: {
        title: "Renewal & Coordination",
        who: "For SOs and faculties",
        act: "Tiered onboarding, task clarity, event reviews, and a fit with the academic calendar.",
        why: (n) => `Replies on constraints cite board commitment (**${n.komitmen}**), member turnout (**${n.partisipasi}**), HR and renewal (**${n.sdm}**), and academic schedules (**${n.akademik}**).`,
        watch: (n) => `Constraint themes and the realisation rate, now **${n.realisasi}**`,
      },
      informasi: {
        title: "",
        who: "For Ditmawa",
        act: "An annual calendar, a central information hub, permit and payout procedures, and service response targets.",
        why: (n) => `Critiques point to information (**${n.informasi}**) and administration (**${n.administrasi}**). **${n.mendadak} SOs** cite rush notices, and **${n.pilihan}** chose administration as an improvement area.`,
        watch: () => "Service rating for communication",
      },
    },
    score: {
      title: "Ditmawa communication service scores",
      note: "On a scale of 1 to 5",
      names: COMMUNICATION,
    },
    heading4: "Refining the 2027 Reporting Tool",
    body4: "Refining the **2027 reporting instrument** should prioritise unified indicator definitions, consistent measurement methods, and thorough event documentation. Key priorities include participant tracking, social media metrics, repeat partnerships, funding sources, and award categories. This **standardisation** aims to strengthen **data consistency** across organisations and years while reinforcing evidence-based evaluation and mentoring policy.",
    focus: {
      title: "6 Standardisation Areas 2027",
      items: [
        "Registered vs attending counts & measurement period",
        "Social media metrics & engagement rate (only 83 of 156 SOs valid)",
        "Tracking repeat partnerships & sponsor sources",
        "Award categories by level, unit & competition",
        "Full evidence & LPK documentation",
        "Proposed risk scoring & Ditmawa priority matrix",
      ],
    },
  },

  closer: {
    title: "SO Achievements & Best Practices",
    text: "Despite operational constraints and support gaps, Student Organisations still delivered achievements and best practices worth sharing. Chapter V highlights these outcomes both as recognition and as peer learning across clusters.",
    next: "Chapter V",
  },
};

export default text;
