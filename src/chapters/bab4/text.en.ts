import type { Text } from "./text.id";

const CORRELATION = ["0 unrelated", "1 always rise together"];
const COMMUNICATION = { kemudahan: "Ease", respons: "Response speed", frekuensi: "Frequency" };

/**
 * Terjemahan text.id.ts, masih draf. Istilah yang dipakai dan yang perlu dicek Ditmawa: docs/istilah-inggris.md.
 * Kalau naskah Indonesianya berubah, `npm test` menunjukkan kalimat mana yang perlu diterjemahkan ulang.
 */
const text: Text = {
  title: "Reflection and the Way Forward",
  aside: { title: "Agenda for Improvement", text: "Covers internal problems, access to funding, satisfaction with the Directorate’s services, a comparison of clusters, and five agendas for 2027." },

  ringkasan: {
    title: "Reflection and Improvement in 2026",
    text: "The challenges student organizations face, the quality of services, gaps in support, and the agenda for improvement.",
    stats: ["Answers on challenges that mention internal problems", "Perceived influence of funding support", "Satisfaction with the Directorate’s services"],
    left: "While the programme delivery rate reached 92.4%, **74.8% of the answers on challenges mention problems inside the organization**, mainly officer commitment, member participation, coordination, and succession. Funding support has the highest score for perceived influence (4.57), followed by the quality and number of people (4.44) and internal coordination (4.41). These findings show that improving performance calls for attention to **internal capacity as well as access to resources.**",
    right: "The index of satisfaction with the Directorate’s services reached **3.62 out of 5**. Mentoring was rated highest, while response speed still needs to improve. OMDA has the lowest value on seven of the eight indicators used to compare clusters. These varied needs are the basis for **five agendas for improvement**: lasting networks, proportionate support, transparent funding, succession and coordination, and predictable information and administration.",
    quote: "How can stronger internal capacity and institutional support meet the varied needs of student organizations in a lasting way?",
  },

  faktor: {
    dana: "Funding support", sdm: "Quality and number of people", koordinasi: "Internal coordination",
    partisipasi: "Participation of the wider student body", regulasi: "IPB rules and policies", fakultas: "Faculty or department support",
  },

  tantangan: {
    number: "4.1",
    title: "Internal Challenges and How They Differ by Cluster",
    headline: "Three in Four Answers Mention Internal Problems",
    names: {
      komitmen: "Officer commitment and engagement", partisipasi: "Member participation and interest", koordinasi: "Internal coordination and communication",
      sdm: "People and succession", dana: "Funds and funding", waktu: "Time and academic workload", regulasi: "Rules, administration, and permits",
      mitra: "External parties and partners", dukungan: "Faculty or Directorate support", fasilitas: "Facilities and equipment",
    },
    figure: {
      number: "Figure 22",
      title: "Challenges in Running Student Organizations",
      note: "Share of answers that mention the theme. One answer can mention several",
      legend: ["Problems inside the organization", "Other challenges"],
      tip: (n) => `${n} of 143 answers`,
      source: "Source: 2026 reports (143 answers)",
    },
    intro: "Although the programme delivery rate reached 92.4% ([Figure 6](/en/performance#figure-6)), student organizations still face a range of challenges in running their organizations. Of the 156 reporting organizations, **143 answered the question on challenges**, while the other 13 left it blank. In total, 74.8% of the answers mention at least one problem inside the organization, with an average of 3.2 themes per answer (Panel 40).",
    panel40: {
      number: "Panel 40",
      title: "Share of Internal Challenges",
      internal: "of answers mention internal problems",
      counted: "Commitment, coordination, or people among officers",
      parts: { internal: (n) => `${n} answers`, lain: (n) => `${n} others` },
      tip: (internal, other) => [`${internal} answers mention internal problems`, `${other} answers mention only other challenges`],
      themes: (n) => `${n} themes`,
      average: "on average per answer",
      note: (academic, empty) => `${academic} answers mention the burden of academic schedules. ${empty} organizations left it blank.`,
    },
    body1: "**Officer commitment and engagement (51.0%)** is the most common challenge, followed by member participation and interest (48.3%), internal coordination (42.7%), and people and succession (40.6%). Time and academic workload also appears in 35.7% of answers (Figure 22). This shows the importance of preparing future officers, dividing work, and aligning the organization’s agenda with students’ academic activities.",
    stamp: {
      text: "Officer commitment and member participation sit at the heart of the internal challenges.",
      note: (first, second, all) => `Mentioned ${first} and ${second} times in ${all} answers`,
    },
    heading1: "Internal Challenges Differ by Cluster",
    figure23: {
      number: "Figure 23",
      title: "Main Challenge in Each Cluster",
      note: "The theme mentioned most often in each cluster",
      head: "Cluster",
      lead: "Top theme",
      column: "Share of answers that mention it",
      regulation: "Mention rules",
      tie: "; ",
      tip: (n, of) => `${n} of ${of} answers`,
      source: "Source: 2026 reports (143 answers)",
      legend: ["Clusters with at least ten answers", "Central and IOMS, with only 6 and 3 answers"],
    },
    body2: "Member participation is the main challenge for Faculty-based organizations (52.2%) and OMDA (57.1%), while officer commitment dominates in UKM (64.7%) and internal coordination in Community organizations (64.7%) (Figure 23). **How varied the challenges are between clusters** shows the importance of support that fits the character of each organization and the way it is run.",
    heading2: "Funding, People, and Coordination Are Seen as Most Influential",
    figure24: {
      number: "Figure 24",
      title: "Perceived Influence of Supporting Factors on Performance",
      note: "On a scale of 1 to 5, a higher score means a stronger influence",
      colors: ["Top three factors", "Other factors"],
      head: { name: "Factor", columns: ["Influence score"], status: "Compared with 2025" },
      legend: { from: "2025", to: "2026" },
      change: (up, n) => `${up ? "up" : "down"} ${n}`,
      tip: (from, to) => `${from} in 2025, ${to} in 2026`,
      source: "Source: 2025 and 2026 reports (156 reporting, 149 for faculty support). The 2025 scores are indicative",
    },
    body3: "Among these varied internal challenges, **funding support is seen as the strongest influence on performance (4.57)**, followed by the quality and number of people (4.44) and internal coordination (4.41) (Figure 24). Compared with 2025, on an indicative basis, the score for funding rose by 0.11 points. These findings make financial support and stronger internal capacity two important parts of supporting student organizations.",
  },

  pendanaan: {
    number: "4.2",
    title: "Gaps in Delivery and Access to Funding",
    headline: "Funding Matters, but Access to It Varies",
    intro: "Funds and funding are mentioned in **38.5% of the answers on challenges** (Figure 22) and in 40.9% of the suggestions for the Directorate. In total, 88.0% of all funding comes from Non-BPPTN sources, with a median share of 78.5% among organizations that have any funding. In addition, **37 organizations recorded no BPPTN funding, and five reported total funding of zero** (Panel 41). These varied funding conditions should be considered when assessing what financial support organizations need.",
    panel41: {
      number: "Panel 41",
      title: "Composition and Reach of Funding",
      note: "Share of funding that does not come from BPPTN, the government funding distributed through IPB",
      names: ["All funding combined", "The organization in the middle (median)"],
      tips: ["Of the total funding of all reporting organizations", "Among organizations with funding above zero"],
      foot: ["organizations without BPPTN funding", "of them without any funding at all"],
    },
    heading1: "Funding Differences Do Not Always Match Delivery",
    figure: {
      number: "Figure 25",
      title: "BPPTN Funding and Delivery Rate by Cluster",
      note: "Share of organizations in each cluster that recorded no BPPTN funding, and share of their planned programmes delivered",
      legend: ["OMDA and Central, the two extremes", "Other clusters"],
      head: "Cluster",
      columns: ["No BPPTN funding", "Programmes delivered", "Not delivered"],
      tip: (without, of, done, plan) => [`${without} of ${of} organizations without BPPTN`, `${done} of ${plan} programmes delivered`],
      source: "Source: 2026 reports (156 reporting). Fewer than ten Central and IOMS organizations reported",
    },
    body1: [
      "None of the reporting OMDA recorded BPPTN funding, yet they reached a delivery rate of 88.8%. In contrast, every Central organization recorded BPPTN funding, with a delivery rate of 79.2% (Figure 25). This difference shows that having BPPTN funding does not always go with delivering more of what was planned.",
      "Total funding is strongly correlated with the number of programmes (0.68), but much more weakly with the delivery rate (0.13), based on a provisional analysis ([Panel 29](/en/performance#panel-29)). This shows that **funding relates to the volume of activities more than to delivering the plan**. Financial support needs to come with better planning and management of programmes.",
    ],
  },

  layanan: {
    number: "4.3",
    title: "The Directorate’s Services and Communication",
    headline: "Satisfaction with Services at 3.62 out of 5",
    intro: "The index of satisfaction with the Directorate’s services reached **3.62 out of 5**, with a median of 3.67, based on ratings from 156 reporting organizations. This is 0.11 points lower than in 2025, on an indicative basis. In total, 14.7% of organizations are very satisfied and 46.2% are satisfied, so **60.9% of organizations gave a positive rating** (Panel 42). Although positive ratings dominate, there is still room to improve the quality of services.",
    panel42: {
      number: "Panel 42",
      title: "Index of Satisfaction with the Directorate’s Services",
      note: "On a scale of 1 to 5. The 2025 score is indicative",
      row: "Satisfaction index",
      group: "Organizations by their average score",
      names: { sangat: "Very satisfied", puas: "Satisfied", kurang: "Less satisfied" },
      center: "satisfied",
      sub: { sangat: "Score of 4.5 and above", puas: "Score of 3.5 to 4.5", kurang: "Score below 3.5" },
      tip: (n) => `${n} of 156 organizations`,
    },
    heading1: "Mentoring Is Rated Well, Response and Facilities Need Attention",
    figure: {
      number: "Figure 26",
      title: "Satisfaction with Six Dimensions of the Directorate’s Services",
      note: "Share of organizations by answer, then the average score from 1 to 5",
      rail: "Score",
      names: {
        pendampingan: "Mentoring and guidance", pengembangan: "Development support", pembinaan: "Coaching services",
        dana: "Funding and facilities", kemudahan: "Ease of communication", respons: "Response speed",
      },
      sides: ["Less satisfied", "Neutral", "At least satisfied"],
      tip: (name, n, share) => `${name}: ${n} organizations (${share})`,
      source: "Source: 2026 reports (156 reporting)",
    },
    body1: [
      "**Mentoring and guidance has the highest score (3.76)**, with 66.7% of organizations satisfied or very satisfied. Development support and coaching each scored 3.69, a relatively positive view of the services that build organizations’ capacity (Figure 26).",
      "**Response speed has the lowest score (3.45)**, while funding and facilities has the largest share of less satisfied organizations (13.5%) (Figure 26). These findings make faster responses and a review of support for facilities the priorities for improving the Directorate’s services in the next period.",
    ],
    heading2: "Accurate Information and Administration Dominate the Feedback",
    body2: "Facilitation for organizations was chosen most often as an area to improve (37.2%), followed by services and administration (28.8%), coaching and mentoring (21.2%), and information and communication (20.5%) (Panel 43). Among 115 substantive suggestions and 96 criticisms, **accurate and clear information is the most common theme**, appearing in 47.8% of suggestions and 50.0% of criticisms, followed by administration (43.5% and 47.9%) (Figure 27). In addition, 20 organizations pointed to agendas or information shared at short notice.",
    panel43: {
      number: "Panel 43",
      title: "Priorities for Improving the Directorate’s Services",
      note: "Of 156 reporting organizations, which could choose more than one",
      names: { fasilitasi: "Facilitation for organizations", administrasi: "Services and administration", pembinaan: "Coaching and mentoring", informasi: "Information and communication" },
      tip: (n) => `${n} of 156 organizations`,
    },
    figure27: {
      number: "Figure 27",
      title: "Themes in Suggestions and Criticisms for the Directorate",
      note: "Share of suggestions and criticisms that mention the theme. One answer can mention several themes",
      names: {
        informasi: "Timely and clear information", administrasi: "Administration, bureaucracy, and permits", pendanaan: "Funding and disbursement",
        respons: "Responsiveness and communication", pembinaan: "Coaching, mentoring, and training", pemerataan: "Equal access and specific groups",
      },
      sides: ["Suggestions", "Criticisms"],
      legend: ["Top two themes", "Other themes"],
      tip: (suggestions, critiques) => `${suggestions} suggestions and ${critiques} criticisms`,
      source: "Source: 2026 reports (115 suggestions and 96 criticisms)",
    },
    heading3: "Communication Relates Positively to Satisfaction",
    body3: "In total, **26.3% of reporting organizations communicate with the Directorate only rarely**. The frequency of communication is positively correlated with the satisfaction index, at 0.58, and the result is statistically significant (Panel 44). Although this does not prove cause and effect, it supports the need for better communication through **scheduled information, clear administrative procedures, and target response times**.",
    panel44: {
      number: "Panel 44",
      title: "Communication Frequency and Its Correlation with Satisfaction",
      note: "How often organizations communicate with the Directorate. Each square is one organization",
      names: { rendah: "Low", lain: "Medium or high" },
      tip: (n) => `${n} of 156 organizations`,
      foot: { title: "Moderate and significant correlation", note: "Organizations that communicate more often tend to be more satisfied" },
      ends: CORRELATION,
    },
  },

  kesenjangan: {
    number: "4.4",
    title: "Gaps in Support Between Clusters",
    headline: "OMDA Lowest on Seven of Eight Indicators",
    intro: "**OMDA has the lowest value on seven of eight indicators**: reporting, delivery, the benefits and frequency of collaboration, faculty support, satisfaction with services, and the use of BPPTN. Faculty-based organizations, meanwhile, have the lowest share of organizations with awards (34.2%) (Panel 45). This comparison covers clusters with at least ten reporting organizations. It is a basis for support, not a ranking of how good the organizations are.",
    panel45: {
      number: "Panel 45",
      title: "Eight Indicators Compared Across Clusters",
      note: "The value of each cluster on eight indicators. Numbers without a percent sign are scores from 1 to 5",
      names: {
        cakupan: "Reporting coverage", realisasi: "Programme delivery", dampak: "Benefits of collaboration", kolaborasi: "More than five collaborations",
        fakultas: "Faculty support", kepuasan: "Satisfaction with services", bpptn: "Use BPPTN funding", prestasi: "Organizations with awards",
      },
      source: "Compares Faculty-based, UKM, Community, and OMDA, the clusters with at least ten reporting organizations",
    },
    heading1: "Five of the Nine Scores Below 4.0 Come from OMDA",
    figure: {
      number: "Figure 28",
      title: "Perceived Influence Scores Below 4.0",
      note: "The longer the bar, the further the score is below 4.0 on a scale of 1 to 5. All Faculty-based scores are 4.0 or above",
      short: { dana: "Funding support", sdm: "People", koordinasi: "Coordi\u00adnation", partisipasi: "Student partici\u00adpation", regulasi: "IPB rules", fakultas: "Faculty support" },
      tip: (n) => `Based on ${n} reporting organizations`,
      source: "Source: 2026 reports (156 reporting). Fewer than ten Central and IOMS organizations reported",
    },
    body1: "Of the nine scores below 4.0 for factors that influence performance, **five come from OMDA**: faculty support (2.87), IPB rules (3.38), student participation (3.69), and people and internal coordination (3.94) (Figure 28). These scores describe how strong the influence feels, not the quality of the support received.",
    stamp: {
      text: "OMDA has the lowest score on seven of the eight ranking indicators.",
      note: "A basis for support, not a measure of how good an organization is",
      unit: "indicators",
    },
    heading2: "Experience of Services Differs by Cluster",
    body2: "The average across seven aspects of the Directorate’s services is 3.56. OMDA averages 2.88, while Central reaches 4.00, based on six reporting organizations (Panel 46). The communication aspects scored between 3.19 and 3.53. **These different ratings are a basis for improving services in ways that better fit the needs of each cluster.**",
    panel46: {
      number: "Panel 46",
      title: "Average of Seven Aspects of the Directorate’s Services",
      note: "On a scale of 1 to 5. Includes communication frequency, so it differs from the index of six dimensions",
      all: "All organizations",
      few: (cluster, n) => `${cluster}, only ${n}\u00a0reporting`,
      group: "Communication aspects",
      names: COMMUNICATION,
    },
    heading3: "Gaps in Support Do Not Cancel Out the Potential Reach",
    body3: "Despite the lowest values on a number of indicators, **OMDA has the highest participation ratio, at 186 participants per programme** ([Figure 8](/en/performance#figure-8)). This potential leaves room to grow through help with networks, funding, and institutional support. However, OMDA’s reporting coverage of 47.1% ([Figure 5](/en/landscape#figure-5)) should be kept in mind when drawing conclusions.",
  },

  agenda: {
    number: "4.5",
    title: "Agenda for Improvement and Follow-Up",
    headline: "Five Agendas to Build on What Was Achieved",
    intro: [
      "The findings of Chapters I to IV show that growth in the number of organizations and activities needs to come with **stronger internal capacity, funding, networks, and quality of services**.",
      "Five agendas for improvement were drawn up from the evaluation as proposals for follow-up by all parties involved, with initial indicators that can be developed for the next evaluation.",
    ],
    headings: [
      "Lasting Networks and Proportionate Support",
      "Transparent Funding, Succession, and Coordination",
      "More Predictable Information and Administration",
    ],
    labels: { why: "Finding", watch: "Indicator" },
    items: {
      jejaring: {
        title: "Lasting Networks",
        who: "For the Directorate, partners, alumni, and student organizations",
        act: "Build a database of partners and alumni, and help organizations collaborate with them repeatedly.",
        why: (n) => `Private partners are seen as having the greatest impact by **${n.dampak}** of organizations, but only **${n.mudah}** find them the easiest to work with. Challenges with partners appear in **${n.mitra}** of answers.`,
        watch: () => "Number of repeat collaborations, which needs a new field in the form",
      },
      dukungan: {
        title: "Proportionate Support",
        who: "For the Directorate, faculties, and student organizations",
        act: "Adjust support schemes for OMDA and organizations without BPPTN, including a contact person at the faculty.",
        why: (n) => `**None of the reporting OMDA** recorded BPPTN funding. Their service score is **${n.omda}**, below the average of all organizations at **${n.semua}**. Structural transition is mentioned in **${n.transisi} answers**.`,
        watch: () => "OMDA’s satisfaction with services and the share of organizations using BPPTN",
      },
      dana: {
        title: "Transparent Funding",
        who: "For the Directorate and faculties",
        act: "Publish the criteria for allocating BPPTN and grants, how to apply, and the disbursement schedule.",
        why: (n) => `**${n.non}** of funding does not come from BPPTN, and **${n.tanpa} organizations** recorded no BPPTN funding at all.`,
        watch: (n) => `Service score for funding and facilities, now **${n.fasilitas}** out of 5`,
      },
      regenerasi: {
        title: "Succession and Coordination",
        who: "For student organizations and faculties",
        act: "Prepare future officers in stages, divide the work, evaluate activities, and adapt to the academic calendar.",
        why: (n) => `The answers on challenges mention officer commitment (**${n.komitmen}**), member participation (**${n.partisipasi}**), people and succession (**${n.sdm}**), and academic workload (**${n.akademik}**).`,
        watch: (n) => `Themes of the challenges and the programme delivery rate, now **${n.realisasi}**`,
      },
      informasi: {
        title: "",
        who: "For the Directorate",
        act: "A calendar for the whole term, one central information channel, procedures for permits and disbursement, and target service times.",
        why: (n) => `Criticisms point to information (**${n.informasi}**) and administration (**${n.administrasi}**). **${n.mendadak} organizations** mention agendas at short notice, and **${n.pilihan}** chose administration as an area to improve.`,
        watch: () => "Service score for communication",
      },
    },
    score: {
      title: "Service score for the Directorate’s communication",
      note: "On a scale of 1 to 5",
      names: COMMUNICATION,
    },
    heading4: "Refining the 2027 Reporting Instrument",
    body4: "The 2027 reporting instrument should be refined towards **shared definitions of indicators, measurement methods, and complete documentation of activities**. The priorities include records of participants, social media metrics, repeat collaborations, funding sources, and award categories. A shared standard is expected to make data more consistent between organizations and between years, and to give a firmer basis for evaluation and for policies that support student organizations.",
    focus: {
      title: "6 Priorities for Standardization in 2027",
      items: [
        "Definitions of registered and attending participants, with the period they cover",
        "Social media indicators and the engagement rate, so far valid for only 83 of 156 organizations",
        "Records of repeat collaborations and sources of sponsorship",
        "Award categories by campus level, unit, and event",
        "Complete evidence and documentation for the flagship programme report (LPK)",
        "A proposed risk assessment and priority matrix for the Directorate",
      ],
    },
  },

  closer: {
    title: "Awards and Good Practice",
    text: "Despite the challenges of running an organization and the need for improvement, student organizations continue to win awards and develop good practice that others can learn from. Chapter V highlights these achievements, both to recognize them and as a space for clusters to learn from each other.",
    next: "Chapter V",
  },
};

export default text;
