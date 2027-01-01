import type { Text } from "./text.id";

const CORRELATION = ["0 unrelated", "1 always rise together"];

/**
 * Terjemahan text.id.ts, masih draf. Istilah yang dipakai dan yang perlu dicek Ditmawa: docs/istilah-inggris.md.
 * Kalau naskah Indonesianya berubah, `npm test` menunjukkan kalimat mana yang perlu diterjemahkan ulang.
 */
const text: Text = {
  title: "Networks and Reach",
  aside: { title: "Patterns of Connection", text: "Covers how often organizations collaborate, who their partners are, the benefit index, how networks relate to performance, and social media reach." },

  ringkasan: {
    title: "Networks and Reach in 2026",
    text: "Partnerships, the benefits of collaboration, and the role of social media in widening the reach of student organization activities.",
    stats: ["Organizations that collaborated at least three times", "Index of perceived collaboration benefits", "Say social media increases participation"],
    left: "In total, **68.6% of student organizations collaborated at least three times in the year**, and the education sector makes up 50.5% of all partner mentions. Collaboration scored 4.44 out of 5 on the benefit index, mainly for developing insight and programmes. However, private companies, which are most often rated the partner with the greatest impact (35.3%), were chosen as the easiest partner by only 9.0% of organizations. This gap points to the need for **better access to partners beyond the networks that already exist.**",
    right: "How often organizations collaborate and how varied their partners are both relate positively to programme volume, but show no significant relationship with the delivery rate. In digital publicity, **89.1% of organizations find social media effective in reaching their audience**, and 82.1% say participation has increased. The number of followers is positively correlated with the number of participants (ρ = 0.406). These findings provide a basis for strengthening networks and public communication with a focus not only on frequency, but also on the benefits and reach of activities.",
    quote: "How far can partnerships and digital reach strengthen the capacity of student organizations and widen student participation?",
  },

  intensitas: {
    number: "3.1",
    title: "How Often Each Cluster Collaborates",
    headline: "68.6% of Organizations Collaborated at Least Three Times",
    names: { tidak: "Never", jarang: "1–2 times", sedang: "3–5 times", sering: "More than 5 times" },
    figure: {
      number: "Figure 15",
      title: "Frequency of Collaboration by Cluster",
      note: "The figure on the right is the share that collaborated more than five times. Fewer than ten Central and IOMS organizations reported",
      all: "All",
      tip: (name, n, share) => `${name}: ${n} organizations (${share})`,
      source: "Source: 2026 reports (156 reporting)",
    },
    intro: "Besides funding and internal capacity, external networks are a resource that supports student organization programmes. Of the 156 reporting organizations, **68.6% collaborated at least three times** in the year, and 41.7%, or 65 organizations, did so more than five times (Panel 30). Collaboration has therefore become part of what most student organizations do.",
    panel30: {
      number: "Panel 30",
      title: "How Often Organizations Collaborate Externally",
      note: "Over one year. Each square is one reporting organization",
      tip: (share) => `${share} of 156 reporting organizations`,
      often: (n, share) => `**${n} of 156 organizations** (${share}) collaborated at least three times`,
    },
    heading1: "Faculty-Based Organizations Collaborate Most, OMDA Least",
    body1: [
      "Among clusters with at least ten reporting organizations, Faculty-based organizations have the highest share collaborating more than five times at **48.7%**, followed by UKM (44.4%) and Community (42.1%). In contrast, **81.2% of OMDA collaborated twice at most**, and none reported more than five collaborations (Figure 15). This difference leaves room to strengthen networks, especially for OMDA.",
      "Although OMDA collaborates relatively rarely, it has the highest participation ratio, at 186 participants per programme ([Figure 8](/en/performance#figure-8)). Reaching many participants therefore does not always go with frequent collaboration. However, this finding should be read with OMDA’s reporting coverage of only 47.1% in mind ([Figure 5](/en/landscape#figure-5)).",
    ],
    heading2: "At Least 558 Collaborations Estimated in 2026",
    body2: "Based on the lower limit of each frequency category, the number of collaborations is estimated at **no fewer than 558**. This figure cannot yet be compared directly with the 328 collaborations in 2025, because they were recorded in different ways. In addition, seven organizations said they had never collaborated externally, yet listed student organizations as partners. This shows the need for a shared definition of collaboration and a standard way of recording it in the next period.",
  },

  partners: {
    ormawa: "Student Organizations", swasta: "Private Companies", akademik: "Academic Institutions",
    pemerintah: "Government", ngo: "NGOs", konsultan: "Consultants",
  },

  mitra: {
    number: "3.2",
    title: "Partner Types and Variety",
    headline: "Education Leads the Partnership Networks",
    intro: "Besides how often organizations collaborate, the variety of their partners also shows how wide their networks are. Of **469 partner types selected**, the education sector leads with 50.5%, followed by industry and the private sector (22.2%), government (13.4%), NGOs (12.6%), and others (1.3%) (Panel 31). On average, each organization listed three types of partner. These figures describe the variety of partners chosen, not the number of partnerships carried out.",
    groups: { pendidikan: "Education", swasta: "Industry and private", pemerintah: "Government", ngo: "NGOs", lainnya: "Other" },
    panel31: {
      number: "Panel 31",
      title: "Partner Types of Student Organizations",
      note: "Education combines student organizations and academic institutions",
      center: "education",
      tip: (n) => `${n} of 469 partner types selected`,
    },
    heading1: "Student Organizations Are the Most Common Partners",
    body1: "In total, **95.5%, or 149 of 156 reporting organizations**, listed other student organizations as partners (Panel 32). This is the most common type of partnership in every cluster (Figure 16). It also shows how much potential these networks have as a space to exchange experience, develop capacity, and work across faculties.",
    panel32: {
      number: "Panel 32",
      title: "Share of Organizations by Partner Type",
      note: "Of 156 reporting organizations, which could choose more than one",
      tip: (n) => `${n} of 156 organizations`,
    },
    figure: {
      number: "Figure 16",
      title: "Partner Types by Cluster",
      note: "Share of organizations in each cluster that have this type of partner. Only a few Central and IOMS organizations reported",
      head: "Partner type",
      sub: (n) => `${n} reporting`,
      tip: (share, cluster) => `${share} of ${cluster} organizations`,
      source: "Source: 2026 reports (156 reporting). Communities, alumni, experts, and international institutions are not shown",
    },
    heading2: "Partnerships Beyond Education Begin to Take Shape",
    body2: [
      "On an indicative basis, the share of education partners fell by **12 percentage points**, from 62.5% in 2025 to 50.5% in 2026, while industry and the private sector stayed fairly stable at 22.2% (Panel 31 for the 2026 data).",
      "In total, **72% of Faculty-based organizations** have partners in industry and the private sector, compared with 19% of OMDA (Figure 16). This difference shows an opportunity to strengthen professional networks, especially for OMDA.",
    ],
    change: {
      title: "Change in Partner Types, 2025–2026",
      note: "Indicative. The 2025 shares are based on collaborations, the 2026 shares on partner types selected",
      diff: (v, n) => (Math.abs(v) < 1 ? "about the same" : `${v < 0 ? "down" : "up"} ${n} points`),
      tip: (now, then) => [`${now} in 2026`, `${then} in 2025`],
    },
  },

  manfaat: {
    number: "3.3",
    title: "Benefits of Collaboration and Access to Partners",
    headline: "Collaboration Is Seen as Useful, but Access to Partners Lags Behind",
    intro: [
      "The index of perceived collaboration benefits reached **4.44 out of 5**, with a score of 4.51 for added insight and skills and 4.36 for the impact on programmes. In total, 64.1% of organizations say collaboration added greatly to their insight, while 52.6% rate its impact on their programmes as very large (Panel 33).",
      "Among clusters with at least ten reporting organizations, Faculty-based (4.51), UKM (4.50), and Community (4.50) have similar index scores, while OMDA scored 4.00. This difference is a starting point for reviewing the benefits of partnerships and how to develop them, especially for OMDA.",
    ],
    panel33: {
      number: "Panel 33",
      title: "Index of Perceived Collaboration Benefits",
      note: "On a scale of 1 to 5, a higher score means a greater benefit. The index is the average of the two scores",
      index: "Index",
      scores: ["Added insight", "Impact on programmes"],
      group: "Index by cluster",
      foot: ["of organizations say it added greatly to their insight", "of organizations rate its impact on programmes as very large"],
    },
    heading1: "Developing Programmes and Capacity Is the Main Goal",
    body1: "Programme development was chosen as a goal of collaboration by **85.9% of organizations**, followed by **member education and training (80.1%)** and **funding and sponsorship (60.9%)**. Community service was chosen by 43.6%, research and knowledge development by 29.5%, and other goals by 7.7% (Panel 34). This is in line with the strong focus on competence and leadership in Chapter II ([Figure 9](/en/performance#figure-9)). The large share choosing funding also gives context to the role of **Non-BPPTN funding, at 88.0%** ([Panel 23](/en/performance#panel-23)), but it does not show that collaboration actually brought in those funds. These goals should therefore be read together with how easy each type of partner is to reach, which the next part covers.",
    panel34: {
      number: "Panel 34",
      title: "Goals of Collaboration",
      note: "Of 156 reporting organizations, which could choose more than one",
      names: {
        program: "Programme development", edukasi: "Member education and training", dana: "Funding and sponsorship",
        pengabdian: "Community service", ilmu: "Research and knowledge", lainnya: "Other",
      },
      tip: (n) => `${n} of 156 organizations`,
    },
    stamps: [
      {
        text: "Officers and programmes drive collaboration; access to funding needs a bridge soon.",
        note: "On average, one organization chose three collaboration goals at once",
      },
      {
        text: "Widening access, not replacing student networks.",
        note: "Private companies were chosen by 55 organizations as the partner with the greatest impact, and by 14 as the easiest",
        unit: "times",
      },
    ],
    heading2: "Private Companies Have the Greatest Impact, Student Organizations Are the Easiest Partners",
    figure: {
      number: "Figure 17",
      title: "Perceived Impact and Ease of Partnership Compared",
      note: "Each organization chose one type of partner for each question",
      sides: ["Greatest impact", "Easiest partner"],
      legend: ["Most common answer", "Other answers"],
      gap: (v) => `${v} points apart`,
      source: "Source: 2026 reports (156 reporting)",
    },
    body2: "Private companies were most often chosen as the partner with the greatest impact (35.3%), but only 9.0% chose them as the easiest partner, a gap of **26.3 percentage points**. Student organizations, in contrast, were most often chosen as the easiest partner (70.5%), compared with 32.1% that chose them as the partner with the greatest impact (Figure 17 and Panel 35). Only 52.6% of organizations chose the same type of partner for both questions.",
    panel35: {
      number: "Panel 35",
      title: "Is the Most Impactful Partner Also the Easiest?",
      note: "Organizations grouped by the partner they rate as having the greatest impact",
      of: (n) => `of ${n}`,
      legend: ["Also the easiest partner", "Another partner is easier"],
      tip: (n, of) => [`${n} of ${of} organizations also find it the easiest`],
      same: (n, share) => `**${n} of 156 organizations** (${share}) chose the same partner for both, including one that chose consultants`,
    },
    heading3: "Widening Access, Not Just Adding Partners",
    body3: "The gap between perceived benefit and ease of partnership is a basis for developing partnership support. Introducing potential partners and connecting organizations with the private sector and government could open more opportunities to collaborate, without setting aside the networks student organizations have already built with each other. This direction can feed into the recommendations in Chapter IV.",
  },

  kaitan: {
    number: "3.4",
    title: "Collaboration and Programme Performance",
    headline: "Frequent Collaboration and Varied Partners Go with Programme Volume",
    figure: {
      number: "Figure 18",
      title: "Correlation of Collaboration Frequency and Partner Variety with Performance",
      note: "A correlation of 0 means unrelated, 1 means they always rise together. The arrows show what remains once the number of officers is accounted for",
      head: { name: "Performance indicator", columns: ["Collaboration frequency", "Partner variety"], status: "End result" },
      legend: { from: "Initial correlation", to: "After accounting for the number of officers", faded: "Not significant, may be down to chance" },
      names: { volume: "Programme volume", peserta: "Total participants", realisasi: "Delivery rate", prestasi: "Number of awards" },
      status: { volume: "Still significant", peserta: "No longer significant", realisasi: "Not significant", prestasi: "Not significant" },
      tip: (column, from, to, p) => `${column} ${from}, then ${to} after accounting for the number of officers (${p})`,
      source: "Source: 2026 reports (156 reporting; 154 for the delivery rate)",
    },
    intro: [
      "As with funding in Chapter II, the strength of an organization’s network relates to the number of programmes it delivers. The correlation is **0.44 for collaboration frequency and 0.51 for partner variety**, and both remain significant after the statistical tests are adjusted (Figure 18).",
      "In contrast, the relationship between networks and the delivery rate is very weak, with correlations of 0.05 and 0.08. This shows that **a wider network goes with a higher volume of activities more than with delivering programmes as planned**.",
    ],
    heading1: "Leadership Size Relates to How Strong the Network Link Is",
    body1: [
      "Collaboration frequency and partner variety also relate to the number of officers, with correlations of 0.45 and 0.57 respectively. Once leadership size is accounted for, their correlation with programme volume weakens to **0.27 and 0.29**, but remains significant (Figure 18). Leadership size therefore does not fully explain the link between networks and activity volume.",
      "The relationship between networks and the number of participants weakens from 0.23 and 0.30 to 0.07 and 0.11 once leadership size is accounted for. The relationship with the number of awards is not significant either. **How often organizations collaborate is therefore not enough to describe how many participants they reach or what awards they win**, so digital communication needs a closer look.",
    ],
  },

  medsos: {
    number: "3.5",
    title: "The Role of Social Media in Publicity",
    headline: "Instagram Is the Main Publicity Channel",
    intro: "Besides institutional partnerships, social media is how student organizations build relationships with students and the public. In total, **99.4% of reporting organizations use digital media for publicity**. Instagram is used by 100% of respondents on the platform indicator, and 98.7% chose it as the most effective platform. TikTok is used by 45.5%, but only 26.3% chose it as the most effective (Panel 36).",
    panel36: {
      number: "Panel 36",
      title: "Use and Perceived Effectiveness of Social Media Platforms",
      note: "Of 156 organizations, which could choose more than one. These were separate questions, so a platform can be rated effective without being used",
      names: ["Used", "Rated most effective"],
      tip: (used, best) => [`Used by ${used} organizations`, `Rated most effective by ${best} organizations`],
    },
    heading1: "Publicity Focuses on Information and Access to Activities",
    figure: {
      number: "Figure 19",
      title: "Types of Social Media Content",
      note: "Of 156 reporting organizations, which could choose more than one",
      names: { acara: "Events and activities", pendaftaran: "Registration information", edukasi: "Education and social campaigns", prestasi: "Awards and achievements", hiburan: "Entertainment" },
      legend: ["Information and access to activities", "Other types of content"],
      tip: (n) => `${n} of 156 organizations`,
      source: "Source: 2026 reports (156 reporting)",
    },
    body1: [
      "Information on events and activities is the most common type of content (100%), followed by registration information (73.1%), education and social campaigns (71.8%), and awards and achievements (62.8%) (Figure 19).",
      "Social media is therefore not only a place to document activities, but also **a channel for sharing information and giving students a way to take part**. This adds to the finding in Chapter II that publicity is the most common activity format ([Panel 20](/en/performance#panel-20)).",
    ],
    heading2: "89.1% of Organizations Say Their Publicity Reaches Its Audience",
    body2: "In total, **89.1% of organizations** rate social media as effective or better in reaching their target audience, including **47.4% that chose very effective**. In 2025, the share choosing very effective was **48.8%**, an **indicative difference of −1.4 percentage points** (Panel 37). Using the same channels does not yet explain why reach varies between organizations. To understand the role of social media further, these views need to be read together with participant numbers and digital metrics.",
    panel37: {
      number: "Panel 37",
      title: "Perceived Effectiveness of Social Media Reach",
      note: "Number of organizations giving each answer",
      names: { tidak: "Not effective", cukup: "Fairly effective", efektif: "Effective", sangat: "Very effective" },
      tip: (n, share) => [`${n} of 156 organizations`, share],
    },
  },

  digital: {
    number: "3.6",
    title: "Digital Reach and Participation",
    headline: "82.1% of Organizations Say Social Media Increases Participation",
    intro: "In total, **82.1% of organizations say social media increases participation in their activities**, including 42.3% that say it increased greatly (Panel 38). The share choosing increased greatly is lower than the 45.1% recorded in 2025, an indicative difference of 2.8 percentage points. These answers are still perceptions, however, so they need to be read together with participation data.",
    panel38: {
      number: "Panel 38",
      title: "Perceived Increase in Participation Through Social Media",
      note: "Share of organizations by answer. The 2025 figures are indicative",
      names: { sangat: "Increased greatly", meningkat: "Increased", cukup: "Increased somewhat", tidak: "Did not increase" },
    },
    heading1: "Followers Are Moderately Correlated with Participants",
    figure: {
      number: "Figure 20",
      title: "Social Media Followers and Total Programme Participants",
      note: "Each square is one organization, and the dashed line shows the trend. Select a cluster to highlight it",
      axes: { x: "Main account followers (each line is 10 times the last)", y: "Total participants" },
      stat: { title: "Moderate correlation", note: "Organizations with more followers tend to have more participants, but not necessarily because of them", ends: CORRELATION },
      star: (cluster) => `(${cluster})`,
      anon: { name: "Anonymous organization", line: "Far below the trend", key: "Six organizations far below the trend, left unnamed on purpose" },
      tip: (cluster, x, y) => [cluster, `${x} followers`, `${y} participants`],
      source: "Source: 2026 reports (156 reporting, four with a value of zero cannot be shown on this scale)",
    },
    body1: [
      "The number of followers is the digital indicator most clearly related to the number of participants, with **a Spearman correlation of 0.406** (Figure 20). The Pearson correlation on the original data is 0.326, higher on an indicative basis than 0.079 in 2025. On a logarithmic scale, the number of followers statistically explains about 17% of the variation in the number of participants.",
      "**HIMAGA recorded far more participants than its number of followers would suggest** (Figure 20). **Six other organizations are negative outliers** and remain anonymous. This is an opportunity to study how **HIMAGA** brings participants in, **not proof** that its social media strategy is more effective. Participant numbers can also depend on the type of programme, networks, and other recruitment channels.",
    ],
    heading2: "Digital Indicators Do Not Yet Fully Reflect Participation",
    figure21: {
      number: "Figure 21",
      title: "Correlation of Digital Indicators with Programme Participants",
      note: "The closer to 1, the more it rises together with the number of participants. Results that are not significant may be down to chance",
      names: { pengikut: "Main account followers", konten: "Content statistics (insights)", partisipasi: "Perceived rise in participation", jangkauan: "Perceived effectiveness of reach", interaksi: "Engagement rate" },
      status: { pengikut: "moderate and significant", konten: "weak, but significant", partisipasi: "not significant", jangkauan: "not significant", interaksi: "not significant" },
      axis: "Spearman correlation (ρ) with total participants",
      tip: (n) => `Based on ${n} reporting organizations`,
      source: "Source: 2026 reports (156 reporting; 83 for the engagement rate)",
    },
    body2: "Content statistics have a weak positive relationship with the number of participants, with a correlation of **0.265**, while the engagement rate shows no significant relationship. The perceived increase in participation (0.086) and the perceived effectiveness of reach (0.050) are not significantly correlated with the number of participants either (Figure 21). Publicity should therefore be evaluated with more than one digital indicator.",
    panel39: {
      number: "Panel 39",
      title: "Validity of the Engagement Rate Data",
      note: "Each square is one reporting organization. Entries above 100% are probably interaction counts rather than percentages, so they are not used",
      names: { valid: "Usable", kosong: "Left blank", lebih: "Above 100%" },
      tip: (share) => `${share} of 156 reporting organizations`,
      median: (v) => `The median of the usable entries is **${v}**`,
    },
    heading3: "Standard Measurement Prepares the 2027 Evaluation",
    body3: [
      "Only **83 of 156 organizations (53.2%)** have engagement rate data that meets the processing criteria, with a median of 3.0%. Another 49 organizations left it blank, and 24 reported figures above 100%, which were removed under the data processing criteria (Panel 39).",
      "Organizations also use different metrics, such as reach, impressions, and views, which limits comparison between them. The next evaluation should aim for **shared definitions of indicators, the same measurement period, and records of where participants come from**, so that the effectiveness of digital communication can be assessed more consistently.",
    ],
  },

  closer: {
    title: "Reflection and the Way Forward",
    text: "Partnership networks and digital communication open opportunities to develop capacity and widen the reach of student organizations. However, differences in benefits, ease of partnership, and the quality of measurement show that there is still room to improve. These findings are the basis for examining the challenges organizations face and setting the direction of support in Chapter IV.",
    next: "Chapter IV",
  },
};

export default text;
