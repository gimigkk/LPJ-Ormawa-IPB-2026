import type { Text } from "./text.id";

const CORRELATION = ["0 unrelated", "1 always rise together"];

/**
 * Judul, paragraf, dan kutipannya dari halaman Inggris buku (bagian ENG di Figma); catatan grafiknya ditulis di sini dengan
 * istilah yang sama. Istilahnya: docs/istilah-inggris.md. Kalau naskah Indonesianya berubah, `npm test` menunjukkan kalimat
 * mana yang perlu dicocokkan ulang.
 */
const text: Text = {
  title: "Networks & SO Reach",
  aside: { title: "Connectivity Patterns", text: "Covers collaboration intensity, partner mix, benefit index, network correlations, and social media reach." },

  ringkasan: {
    title: "Networks & Reach 2026",
    text: "Partnerships, collaboration benefits, and social media’s role in expanding SO activity reach.",
    stats: ["SOs collaborating at least three times", "Perceived collaboration impact", "See social media lift participation"],
    left: "Overall, **68.6%** of Student Organisations collaborate at least three times a year, with the education sector accounting for **50.5%** of all partner mentions. Collaboration achieves a benefit index of **4.44 out of 5**, mainly in developing insight and work programmes. However, private firms, rated most impactful (**35.3%**), are selected by only 9.0% of Student Organisations as easiest to engage. This disparity highlights the need to widen partnership access beyond established networks.",
    right: "Collaboration frequency and partner diversity correlate positively with programme volume, but show no significant link with realisation rate. Digitally, **89.1%** of SOs deem social media effective for reaching audiences, and **82.1%** report higher participation. Follower count correlates positively with participant totals (ρ = 0.406). These findings support strengthening networks and public outreach oriented not merely towards intensity, but also tangible benefit and reach.",
    quote: "How far can partnerships and digital reach strengthen Student Organisation capacity and widen student participation?",
  },

  intensitas: {
    number: "3.1",
    title: "Collaboration Intensity & Cross-Cluster Patterns",
    headline: "68.6% of SOs Collaborate at Least Three Times",
    names: { tidak: "Never", jarang: "1–2 times", sedang: "3–5 times", sering: "More than 5 times" },
    figure: {
      number: "Figure 15",
      title: "Collaboration Frequency Distribution by SO Cluster",
      note: "The figure on the right is the share collaborating more than five times. Central and IOMS have fewer than ten reporters",
      all: "All",
      tip: (name, n, share) => `${name}: ${n} SOs (${share})`,
      source: "Source: SO LPJ 2026 (156 reporters)",
    },
    intro: "Beyond funding and internal capacity, external networks serve as a supporting resource for Student Organisation programme delivery. Among **156 reporting Student Organisations**, **68.6%** collaborate at least three times a year, with **41.7% (65 organisations)** collaborating more than five times (Panel 30). This shows collaboration is central to most organisations’ activity.",
    panel30: {
      number: "Panel 30",
      title: "External Collaboration Frequency of SOs",
      note: "Over one year. Each square is one reporting SO",
      tip: (share) => `${share} of 156 reporting SOs`,
      often: (n, share) => `**${n} of 156 SOs** (${share}) collaborate at least three times`,
    },
    heading1: "Regional Most Intensive, OMDA Still Limited",
    body1: [
      "Among clusters with at least ten reporting SOs, Regional records the highest share of more than five collaborations at **48.7%**, followed by UKM (**44.4%**) and Community (42.1%). Conversely, **81.2% of OMDA** collaborate at most twice, and none report collaborating more than five times (Figure 15). This gap creates room to strengthen networks, particularly for OMDA.",
      "Despite relatively low collaboration frequency, OMDA achieves the highest participation ratio at **186 participants per programme** ([Figure 8](/en/performance#figure-8)). This contrast shows strong participant reach does not always accompany frequent collaboration. However, OMDA’s **47.1% reporting coverage** should be noted when interpreting this finding ([Figure 5](/en/landscape#figure-5)).",
    ],
    heading2: "Est. Minimum 558 Collaborations Across 2026",
    body2: "Based on the lower bound of each frequency category, total collaborations are estimated to reach **at least 558**. This figure cannot yet be compared directly with **328 collaborations in 2025** owing to differing recording methods. In addition, **seven Student Organisations** stated they never collaborated externally despite listing student organisations as partners. This shows the need to align definitions and standardise reporting in the next cycle.",
  },

  partners: {
    ormawa: "Student Organisations", swasta: "Firms / Private Sector", akademik: "Academic Institutions",
    pemerintah: "Government", ngo: "CSO / NGO", konsultan: "Consultants",
  },

  mitra: {
    number: "3.2",
    title: "Partner Mix and Diversity",
    headline: "Education Dominates SO Partnership Networks",
    intro: "Beyond collaboration intensity, partner diversity reflects the breadth of Student Organisation networks. Of **469 partner-type selections**, education dominates with **50.5%**, followed by industry and private sector (**22.2%**), government (13.4%), NGOs and CSOs (12.6%), and others (1.3%) (Panel 31). On average, each SO lists three partner types. This composition reflects the variety of partner choices rather than executed collaboration counts.",
    groups: { pendidikan: "Education", swasta: "Private", pemerintah: "Government", ngo: "NGO", lainnya: "Others" },
    panel31: {
      number: "Panel 31",
      title: "Composition of SO Partner Types",
      note: "Education combines student organisations and academic institutions",
      center: "education",
      tip: (n) => `${n} of 469 partner-type selections`,
    },
    heading1: "Student Organisations Are the Most Common Partner",
    body1: "Some **95.5%**, or **149 of 156 reporting Student Organisations**, list other student organisations as partners (Panel 32). This is the most common pattern across every cluster (Figure 16), highlighting the strong potential of peer networks for knowledge exchange, capacity building, and cross-faculty collaboration.",
    panel32: {
      number: "Panel 32",
      title: "Share of SOs by Partner Type",
      note: "Of 156 reporting SOs, multiple choice",
      tip: (n) => `${n} of 156 SOs`,
    },
    figure: {
      number: "Figure 16",
      title: "Partner Type Distribution by SO Cluster",
      note: "Share of SOs in each cluster with this partner type. Central and IOMS have a small base",
      head: "Partner Category",
      sub: (n) => `${n} reporters`,
      tip: (share, cluster) => `${share} of ${cluster} SOs`,
      source: "Source: SO LPJ 2026 (156 reporters). Communities, alumni, experts, and international bodies are not shown",
    },
    heading2: "Partnerships Beyond Education Begin to Emerge",
    body2: [
      "Indicatively, education’s share fell **12 percentage points**, from **62.5% in 2025 to 50.5% in 2026**, while industry and private sector held steady at **22.2%** (Panel 31 for 2026 data).",
      "Some **72% of Regional SOs** partner with industry and private firms, versus **19% of OMDA** (Figure 16). This gap signals clear scope to build professional networks, especially for OMDA.",
    ],
    change: {
      title: "Change in Partner Mix, 2025–2026",
      note: "Indicative. The 2025 shares are based on collaborations, the 2026 shares on partner-type selections",
      diff: (v, n) => (Math.abs(v) < 1 ? "about the same" : `${v < 0 ? "down" : "up"} ${n} points`),
      tip: (now, then) => [`${now} in 2026`, `${then} in 2025`],
    },
  },

  manfaat: {
    number: "3.3",
    title: "Collaboration Benefits & Partner Access",
    headline: "Collaboration Seen as Beneficial, Yet Partner Access Lags",
    intro: [
      "The perceived collaboration benefit index reaches **4.44 out of 5**, with scores of **4.51** for added insight and skills and 4.36 for impact on work programmes. Overall, **64.1%** of Student Organisations judge that collaboration greatly adds insight, while 52.6% rate its programme impact as very high (Panel 33).",
      "Among clusters with at least ten reporting SOs, Regional (4.51), UKM (4.50), and Community (4.50) post comparable scores, whereas **OMDA records 4.00**. This difference informs benefit reviews and partnership development, particularly for OMDA.",
    ],
    panel33: {
      number: "Panel 33",
      title: "Perceived Collaboration Benefit Index",
      note: "On a scale of 1 to 5, a higher score means a greater benefit. The index is the average of the two scores",
      index: "Index",
      scores: ["Added insight", "Programme impact"],
      group: "Index by cluster",
      foot: ["of SOs say it greatly adds insight", "of SOs rate programme impact as very high"],
    },
    heading1: "Programme & Capacity Growth Are Top Priorities",
    body1: "Work-programme development is chosen by **85.9%** of Student Organisations as a collaboration goal, followed by member education and training (**80.1%**) and funding and sponsorship (**60.9%**). Community service is chosen by 43.6%, research and scholarship by 29.5%, and other options by 7.7% (Panel 34). This orientation aligns with the dominance of competence and leadership in Chapter II ([Figure 9](/en/performance#figure-9)). The large funding-goal share also contextualises the **88.0% Non-BPPTN funding share** ([Panel 23](/en/performance#panel-23)), but does not prove collaboration generated those funds. Goals should therefore be read alongside ease of engaging each partner type below.",
    panel34: {
      number: "Panel 34",
      title: "Distribution of SO Collaboration Purposes",
      note: "Of 156 reporting SOs, multiple choice",
      names: {
        program: "Work-programme development", edukasi: "Member education & training", dana: "Funding & sponsorship",
        pengabdian: "Community service", ilmu: "Research & scholarship", lainnya: "Others",
      },
      tip: (n) => `${n} of 156 SOs`,
    },
    stamps: [
      {
        text: "Boards and programmes drive collaboration; funding access needs swift bridging.",
        note: "On average, one SO chose three collaboration goals at once",
      },
      {
        text: "Expanding access, not replacing peer student networks.",
        note: "55 SOs picked the private sector as the greatest impact, and 14 as the easiest to engage",
        unit: "times",
      },
    ],
    heading2: "Private Sector Rated Most Impactful, Student Organisations Easiest to Engage",
    figure: {
      number: "Figure 17",
      title: "Perceived Impact vs. Ease of Partnering",
      note: "Each SO picked one partner type for each question",
      sides: ["Greatest impact", "Easiest to engage"],
      legend: ["Most common answer", "Other answers"],
      gap: (v) => `${v} points apart`,
      source: "Source: SO LPJ 2026 (156 reporters)",
    },
    body2: "Private companies and firms are most frequently selected as the highest-impact partner (**35.3%**), yet only **9.0%** choose them as the easiest to engage, a gap of **26.3 percentage points**. Conversely, student organisations are most often selected as the easiest partner to engage (**70.5%**), compared with 32.1% rating them as highest impact (Figure 17 and Panel 35). Only 52.6% of Student Organisations choose the same partner category on both assessments.",
    panel35: {
      number: "Panel 35",
      title: "Is the Highest-Impact Partner Also the Easiest?",
      note: "SOs grouped by the partner they rate as having the greatest impact",
      of: (n) => `of ${n}`,
      legend: ["Also the easiest to engage", "Another partner is easier"],
      tip: (n, of) => [`${n} of ${of} SOs also find it the easiest to engage`],
      same: (n, share) => `**${n} of 156 SOs** (${share}) pick the same partner category for both, including one that picked consultants`,
    },
    heading3: "Expanding Access, Not Merely Adding Partner Counts",
    body3: "The divergence between **perceived impact and ease of partnering** justifies stronger partnership facilitation. Introducing prospective partners and linking SOs with **private and public sectors** can widen collaboration opportunities, without sidelining established peer networks among student organisations. This direction informs recommendations in Chapter IV.",
  },

  kaitan: {
    number: "3.4",
    title: "Collaboration Links to Programme Performance",
    headline: "Intensity and Partner Diversity Link to Programme Volume",
    figure: {
      number: "Figure 18",
      title: "Correlation of Collaboration Intensity & Partner Diversity with SO Performance",
      note: "A correlation of 0 means unrelated, 1 means they always rise together. The final figure accounts for board size. Those not significant may be down to chance",
      head: { name: "Performance metric", columns: ["Collaboration frequency", "Partner diversity"], status: "Post-control status" },
      ends: { from: "initial", to: "final" },
      names: { volume: "Programme volume", peserta: "Total participants", realisasi: "Realisation rate", prestasi: "Achievement count" },
      status: { volume: "Remains significant", peserta: "No longer significant", realisasi: "Not significant", prestasi: "Not significant" },
      tip: (column, from, to, p) => `${column} ${from}, then ${to} after accounting for board size (${p})`,
      source: "Source: SO LPJ 2026 (156 reporters; 154 for the realisation rate)",
    },
    intro: [
      "Like funding in Chapter II, network intensity correlates with realised programme count. Correlations reach **0.44** for collaboration frequency and **0.51** for partner diversity, **remaining significant** after statistical adjustment (Figure 18).",
      "Conversely, the relationship between networks and realisation rate is very weak, with correlations of **0.05 and 0.08**. This finding indicates that broader networks relate more closely to **activity volume** than to completing planned work programmes.",
    ],
    heading1: "Board Scale Relates to the Strength of Network Ties",
    body1: [
      "Collaboration frequency and partner diversity also correlate with board size, at **0.45 and 0.57** respectively. Once board size is accounted for, correlations with programme volume weaken to **0.27 and 0.29**, yet both **remain statistically significant** (Figure 18). This indicates that the link between networks and activity volume is not entirely explained by board size.",
      "Relationships between networks and participant totals weaken from **0.23 and 0.30 to 0.07 and 0.11** after accounting for board size. The link with achievement count is likewise **not significant**. Accordingly, collaboration intensity alone does not sufficiently explain participant reach or achievements, so digital communication requires closer examination.",
    ],
  },

  medsos: {
    number: "3.5",
    title: "Social Media’s Role in Activity Publicity",
    headline: "Instagram Serves as SOs’ Primary Publicity Channel",
    intro: "Beyond institutional partnerships, social media serves as a means for Student Organisations to build relationships with students and the public. Some **99.4%** of reporting SOs use digital media for publicity. Instagram is used by **100%** of respondents on platform indicators and chosen as most effective by **98.7%**. Meanwhile, TikTok is used by **45.5%**, yet only 26.3% select it as most effective (Panel 36).",
    panel36: {
      number: "Panel 36",
      title: "Social Media Platform Usage and Perceived Effectiveness",
      note: "Of 156 SOs, multiple choice. These were separate questions, so a platform can be rated effective without being used",
      names: ["Used", "Most effective"],
      tip: (used, best) => [`Used by ${used} SOs`, `Most effective for ${best} SOs`],
    },
    heading1: "Publicity Focuses on Information and Activity Access",
    figure: {
      number: "Figure 19",
      title: "Distribution of SO Social Media Content Types",
      note: "Of 156 reporting SOs, multiple choice",
      names: { acara: "Event / activity info", pendaftaran: "Registration details", edukasi: "Education / social campaigns", prestasi: "Achievements & awards", hiburan: "Entertainment" },
      legend: ["Information and activity access", "Other content types"],
      tip: (n) => `${n} of 156 SOs`,
      source: "Source: SO LPJ 2026 (156 reporters)",
    },
    body1: [
      "Event information is the most common content uploaded (**100%**), followed by registration details (**73.1%**), education and social campaigns (**71.8%**), and achievements (**62.8%**) (Figure 19).",
      "This pattern shows social media serves not only as documentation, but also as a channel for student **information and participation access**. These findings complement the prominence of publication activities in Chapter II ([Panel 20](/en/performance#panel-20)).",
    ],
    heading2: "89.1% of SOs Rate Publicity Reach as Effective",
    body2: "Overall, **89.1%** of SOs rate social media at least effective at reaching target audiences, including **47.4%** rating it very effective. In 2025, very effective stood at **48.8%**, an indicative gap of **−1.4 percentage points** (Panel 37). Similar platform choices do not explain cross-SO reach variation. To evaluate social media more fully, perceptions must be read alongside participant counts and digital metrics.",
    panel37: {
      number: "Panel 37",
      title: "Perceived Social Media Reach Effectiveness",
      note: "Number of SOs giving each answer",
      names: { tidak: "Not effective", cukup: "Fairly effective", efektif: "Effective", sangat: "Very effective" },
      tip: (n, share) => [`${n} of 156 SOs`, share],
    },
  },

  digital: {
    number: "3.6",
    title: "Digital Reach and Activity Participation",
    headline: "82.1% of SOs See Social Media Boosting Participation",
    intro: "Overall, **82.1%** of Student Organisations assess that social media increases activity participation, including **42.3%** who report a major increase (Panel 38). The share rating a major increase is lower than **45.1%** in 2025, an indicative gap of **2.8 percentage points**. Nevertheless, these assessments remain perceptual and should be read alongside actual activity participation data.",
    panel38: {
      number: "Panel 38",
      title: "Perceived Participation Lift via Social Media",
      note: "Share of SOs by answer. The 2025 figures are indicative",
      names: { sangat: "Major increase", meningkat: "Increase", cukup: "Some increase", tidak: "No increase" },
    },
    heading1: "Follower Count Moderately Correlates with Participants",
    figure: {
      number: "Figure 20",
      title: "Social Media Followers vs. Total Programme Participants",
      note: "Each square is one SO, and the dashed line shows the trend. Select a cluster to highlight it",
      axes: { x: "Main account followers (each line is 10 times the last)", y: "Total participants" },
      stat: { title: "Moderate correlation", note: "An association, not causation: SOs with more followers tend to have more participants", ends: CORRELATION },
      star: (cluster) => `(${cluster})`,
      anon: { name: "Anonymous SO", line: "Far below the trend", key: "Six negative outliers, anonymised on purpose" },
      tip: (cluster, x, y) => [cluster, `${x} followers`, `${y} participants`],
      source: "Source: SO LPJ 2026 (156 reporters, four with a value of zero cannot be shown on this scale)",
    },
    body1: [
      "Follower count is the digital indicator with the strongest relationship to participant totals, posting a Spearman correlation of **0.406** (Figure 20). Pearson correlation on the raw data reaches **0.326**, indicatively higher than **0.079 in 2025**. On a logarithmic scale, roughly **17%** of variance in participant counts can be explained statistically by follower count.",
      "**HIMAGA records participant totals far above expectations** based on its follower count (Figure 20). **Six other Student Organisations are negative outliers** and remain anonymised. This invites examination of **HIMAGA’s** mobilisation practices **rather than proving** its social media strategy is more effective. Turnout can reflect programme character, networks, and other recruitment channels.",
    ],
    heading2: "Digital Metrics Do Not Yet Fully Reflect Participation",
    figure21: {
      number: "Figure 21",
      title: "Correlation of Digital Metrics with Programme Participants",
      note: "The closer to 1, the more it rises together with participant totals. Results that are not significant may be down to chance",
      names: { pengikut: "Main account followers", konten: "Content stats (insight)", partisipasi: "Perceived participation lift", jangkauan: "Perceived reach effectiveness", interaksi: "Engagement rate" },
      status: { pengikut: "moderate and significant", konten: "weak, but significant", partisipasi: "not significant", jangkauan: "not significant", interaksi: "not significant" },
      axis: "Spearman correlation (ρ) with participant totals",
      tip: (n) => `Based on ${n} reporting SOs`,
      source: "Source: SO LPJ 2026 (156 reporters; 83 for the engagement rate)",
    },
    body2: "Content statistics record a weak positive relationship with participant totals, with a correlation of **0.265**, whereas engagement rate shows **no significant relationship**. Perceived participation lift (**0.086**) and reach effectiveness (**0.050**) also do not correlate significantly with participant totals (Figure 21). These findings underscore the need to evaluate publicity using more than one digital indicator.",
    panel39: {
      number: "Panel 39",
      title: "Social Media Engagement Rate Data Validity",
      note: "Each square is one reporting SO. Values above 100% are probably interaction counts rather than percentages, so they are not used",
      names: { valid: "Valid", kosong: "Blank", lebih: "Above 100%" },
      tip: (share) => `${share} of 156 reporting SOs`,
      median: (v) => `The valid median is **${v}**`,
    },
    heading3: "Standardising Metrics Prepares the 2027 Evaluation",
    body3: [
      "Only **83 of 156 Student Organisations (53.2%)** hold engagement-rate data meeting processing criteria, with a **median of 3.0%**. Overall, **49 organisations** left the field blank, while 24 reported figures **above 100%**, which were excluded under data-processing criteria (Panel 39).",
      "Varying use of metrics such as **reach, impressions, and views** also limits cross-organisation comparison. Future evaluations should **standardise indicator definitions**, measurement periods, and participation-source tracking so digital communication effectiveness can be assessed more consistently.",
    ],
  },

  closer: {
    title: "Performance Reflection & Way Forward",
    text: "Partnership networks and digital communication open opportunities to build Student Organisation capacity and widen reach. Yet differences in benefits, ease of partnering, and measurement quality indicate room for improvement. These findings form the basis for examining organisational challenges and mentoring priorities in Chapter IV.",
    next: "Chapter IV",
  },
};

export default text;
