import type { Text } from "./text.id";

/**
 * Terjemahan text.id.ts, masih draf. Istilah yang dipakai dan yang perlu dicek Ditmawa: docs/istilah-inggris.md.
 * Kalau naskah Indonesianya berubah, `npm test` menunjukkan kalimat mana yang perlu diterjemahkan ulang.
 */
const text: Text = {
  title: "Awards and Flagship Programmes",
  aside: { title: "A Record of Achievement", text: "Covers how awards are spread and concentrated, national and international highlights, a selection from 2,993 programmes, and six flagship profiles." },

  ringkasan: {
    title: "Awards and Flagships in 2026",
    text: "A map of the awards student organizations won, the variety of their programmes, and what can be learned from good practice across pillars.",
    stats: ["Awards recorded", "Reporting organizations with awards", "Unique programmes mapped for selection"],
    left: "In total, **375 awards were recorded by 75 organizations (48.1%)**, with UKM contributing almost half of them (49.9%). Awards are still concentrated in a number of organizations, with ten of them contributing 56.8% of the total. Meanwhile, funding, the running of competitions, and partner variety do not yet show a significant relationship with the number of awards. These findings are a basis for reviewing **opportunities for coaching and how consistently awards are recorded.**",
    right: "What student organizations contribute shows not only in the awards they win, but also in the variety of programmes they run. In total, **2,993 unique programmes from 152 organizations** were mapped as a basis for identifying flagship programmes. Good practice across pillars shows the part organizations play in developing competence, leadership, entrepreneurship, interests and talents, and social contribution. These achievements are **a space for recognition as well as a reference for learning** as student organizations develop in the coming period.",
    quote: "How can today’s awards and good practice become a foundation for the student organizations of the future?",
  },

  sebaran: {
    number: "5.1",
    title: "How Awards Are Spread, and at What Level",
    headline: "375 Awards Recorded by 75 Organizations",
    note: "48.1% of reporting organizations have at least one award, 81 have yet to report any (51.9%)",
    intro: "In total, **75 of 156 organizations (48.1%)** reported at least one award, adding up to 375 during 2026 (Panel 47). These achievements reflect how students have developed through a range of events and fields. The other 81 organizations recorded no awards in their reports, which does not necessarily mean they achieved nothing.",
    panel47: {
      number: "Panel 47",
      title: "Number of Awards and Share of Organizations Reporting Them",
      of: (n, all) => `${n} of ${all}`,
      stats: (yes, no) => ["awards in total", `${yes} reported at least one`, `${no} yet to report any`],
      text: (national, international, province) => `Recorded by level: ${national} national, ${international} international, ${province} provincial`,
    },
    heading1: "UKM Contribute Almost Half of All Awards",
    figure: {
      number: "Figure 29",
      title: "Total Awards and the Gap Between Mean and Median by Cluster",
      note: "Each bar is one organization, and a taller bar means more awards. The middle organization is the median",
      facts: ["Average", "Middle organization", "Unreported"],
      of: (n, all) => `${n} of ${all}`,
      peak: "from just one",
      tip: (share) => `${share} of all awards`,
      source: "Source: 2026 reports (156 reporting)",
    },
    body1: "UKM recorded **187 awards (49.9%)**, an average of 5.19 per organization, followed by Faculty-based organizations with 100 awards (26.7%) (Figure 29). Despite having the most organizations, the Faculty-based cluster does not dominate. Among UKM, the median of 1.0 is far below the average of 5.19, which shows that **awards are concentrated in a number of organizations**.",
    stamp: {
      text: "Reading the averages and units of awards",
      sub: "Three things to keep in mind when comparing clusters",
      facts: ["The IOMS average has a small base, only 3 reporting organizations (14 awards)", "The UKM median is far below the average of 5.19, with awards concentrated in a few UKM"],
      note: "Units are not uniform yet: some record per event, others per medal.",
    },
    heading2: "Records of Award Levels Need Refining",
    body2: [
      "By level, the reports record 250 national, 34 international, and 21 provincial awards. However, **in 47 organizations (30.1%) the total number of awards does not match the breakdown by level**. This difference shows the need to align the categories used to record awards.",
      "Among descriptions where every level was filled in as zero, 70.0% mention events held within the campus, compared with 5.2% in the other group (Panel 48). This finding points to **the need for a category for awards within the campus** in the reporting instrument.",
    ],
    panel48: {
      number: "Panel 48",
      title: "Signs That a Category for Awards Within the Campus Is Needed",
      note: "Out of every 100 award descriptions, those that mention an event held within the campus",
      names: { nol: "Level left empty", terisi: "Level filled in" },
      tip: (share) => `${share} mention an event within the campus`,
      text: (all, share, more, moreBy, less, lessBy) => `In ${all} organizations (${share}) the total differs from the breakdown by level: ${more} have a higher total (by ${moreBy} altogether), ${less} a lower one (by ${lessBy})`,
    },
  },

  konsentrasi: {
    number: "5.2",
    title: "Concentration of Awards and Related Factors",
    headline: "Ten Organizations Contribute 56.8% of Awards",
    note: "A Gini index of 0.81, and 51.9% have yet to report an award; the top ten by weighted score hold 49.9% of awards",
    intro: [
      "The ten organizations with the most awards contribute **56.8% of the total**, with a Gini index of 0.81, higher than the concentration of funding at 0.74 (Panel 49). Meanwhile, 51.9% of organizations have yet to record an award in their reports. This high concentration shows how much achievements vary between organizations. It is a basis for reviewing opportunities for coaching, without treating the absence of reported awards as a sign of low productivity.",
      "Differences in the unit of recording also affect the concentration. One organization recorded 63 awards from five events by counting medals, equal to 16.8% of the total. This shows that **the number of awards does not always reflect the number of events entered**, but also depends on how awards are given. A shared unit of recording is needed for fairer comparisons between organizations.",
    ],
    panel49: {
      number: "Panel 49",
      title: "Concentration of Awards Between Organizations",
      names: (top, awards) => [`The top ${top} organizations`, `hold ${awards} awards`],
      sub: (all, awards) => [`of ${all} reporting`, `of ${awards} recorded`],
      weighted: (share) => `Ranked by weighted score (provincial 1, national 2, international 3), their share is ${share}`,
      stats: (funding) => [`Gini index (funding: ${funding})`, "yet to report an award"],
    },
    stamp: {
      text: "One Event, Many Awards",
      sub: "UKM MP IPB, the highest outlier in the records",
      unit: "awards",
      note: (share, n, events, national, international, score) =>
        `That is ${share} of the total of 375. The weighted score is ${score}, from ${national} national and ${international} international awards. Counting each medal at ${events} events produced ${n} entries.`,
    },
    heading1: "Academic Work and Leadership Dominate the Fields of Awards",
    figure30: {
      number: "Figure 30",
      title: "Awards of Student Organizations by Field and Placing",
      groups: ["Field of award", "Placing detected"],
      fields: {
        akademik: "Academic, papers, and debate", kepemimpinan: "Leadership and organization", olahraga: "Sports and esports",
        seni: "Arts and culture", bisnis: "Business, innovation, and funding", lain: "Other or unclassified",
      },
      ranks: {
        juara: "1st, 2nd, 3rd place", medali: "Overall champion and medals", terbaik: "Best or favourite", delegasi: "Delegate or funding recipient",
        finalis: "Top\u2060-\u2060N, finalist, and honourable mention", tidak: "Not detected",
      },
      winners: (list) => `(${list.join(", ")})`,
      lead: (n, all) => `1st to 3rd place, overall champion, or medal (${n} of ${all} entries)`,
      rest: "other placings or not detected",
      tip: (n) => `${n} of 268 descriptions`,
      source: "Source: 2026 reports (268 descriptions). Classified by keyword, not a substitute for checking the LPK",
    },
    body1: [
      "Of the 268 award descriptions, academic work, papers, and debate make up 26.1%, followed by leadership and organization (22.4%). Together they cover **48.5% of all award descriptions**, followed by sports and esports (16.0%), arts and culture (13.8%), and business, innovation, and funding (11.2%) (Figure 30).",
      "In total, **63.4% of descriptions mention 1st to 3rd place, overall champion, or a medal**, while 4.9% have no placing that can be identified (Figure 30). The dominance of academic work and leadership adds to the picture of student development in Chapter\u00a0II ([Figure 9](/en/performance#figure-9)), although award categories and the focus of programmes are grouped on different bases.",
    ],
    heading2: "Funding and the Volume of Competitions Are Weakly Correlated with Awards",
    figure31: {
      number: "Figure 31",
      title: "Correlation of Funding, Competitions, and Networks with the Number of Awards",
      ends: ["0 unrelated", "1 always rise together"],
      groups: [["With total awards", "Very weak, not significant"], ["Comparison", "Significant"]],
      names: { dana: "Total funding", kompetisi: "Competitions organized", frekuensi: "Collaboration frequency", ragam: "Partner variety", pembanding: "Funding and number of programmes" },
      controlled: (v) => `Accounting for leadership size: ${v}`,
      source: "Spearman test (156 reporting). Total funding, not the cost of entering competitions",
    },
    body2: [
      "The number of awards has a very weak correlation, one that is not significant, with total funding (0.05) and with the number of competitions organized (0.12) (Figure 31). Unlike the relationship between funding and programme volume (0.68), **the amount of funding and the number of competitions held are not enough to explain how awards are spread between organizations**.",
      "Collaboration frequency (0.07) and partner variety (0.13) do not show a significant relationship with the number of awards either (Figure 31). These findings show the need to look more closely at coaching and at how organizations take part in competitions. **Records of events, levels, placings, and proof of awards** can give a firmer basis for developing coaching in the future.",
    ],
  },

  sorotan: {
    number: "5.3",
    title: "National and International Highlights",
    headline: "Nine Organizations Recorded International Awards",
    note: "250 national awards, 34 international awards, 9 organizations reporting international awards (5.8% of those reporting)",
    panel50: {
      number: "Panel 50",
      title: "Summary of International and National Awards",
      of: (n, all) => `${n} of ${all}`,
      stats: [
        ["national awards", "the most common level in the reports"],
        ["international awards", "reported by 9 of 156 organizations (5.8%)"],
        ["come from the UKM cluster", "which dominates at the international level"],
        ["highlight candidates", "at least 1 international or 5 national awards"],
      ],
      text: "Aggregate figures from 156 reporting organizations in 2026, without a list of names or any further ranking",
    },
    intro: [
      "The breakdown by level records **250 national and 34 international awards** (Panel 50). Nine of the 156 organizations (5.8%) reported international awards, five of them UKM (Figure 32). Widening the scope to organizations with at least five national awards gives 18 highlight candidates.",
      "These findings show how far achievements reach beyond the campus, and give a picture of the organizations that actively record awards at the national and international levels. The figures are **the number of awards reported, not the number of events held**.",
    ],
    figure: {
      number: "Figure 32",
      title: "Clusters Reporting International Awards and Highlight Candidates",
      note: "Each square is one reporting organization. The coloured ones are highlight candidates",
      of: (all) => `of ${all}`,
      legend: (international, national) => [`With international awards (${international})`, `At least five national awards (${national})`, "Other reporting organizations"],
      tip: (candidates, all, international) => [`Highlight candidates: ${candidates} of ${all} reporting`, `With international awards: ${international}`],
      source: "Source: 2026 reports (156 reporting). IOMS and Central have six at most",
    },
    stamp: {
      text: "Awards ≠ Events",
      sub: "The figures of 250 national and 34 international count the awards reported",
      note: "One event can produce more than one award entry.",
    },
    body: "The awards recorded show one kind of result of student development. Beyond awards, **the contribution of student organizations also shows in programmes** that open space for learning, leadership, creativity, and service. The variety of these programmes is the focus of the next section.",
  },

  unggulan: {
    number: "5.4",
    title: "Good Practice in Programmes Across Pillars",
    headline: "Six Pillars, Six Kinds of Contribution",
    note: "2,993 unique programmes from 152 organizations, 64.0% linked to the SDGs, and six examples of good practice based on LPK documents",
    names: {
      kompetensi: "Competence", kepemimpinan: "Leadership", publikasi: "Publicity", pengabdian: "Community Service",
      kewirausahaan: "Entrepreneurship", minat: "Interests and Talents", kompetisi: "Competitions",
    },
    figure: {
      number: "Figure 33",
      title: "The 2,993 Unique Programmes by Development Pillar",
      legend: ["Six pillars with a profile below", "Publicity, without a profile"],
      tip: (n) => `${n} programmes`,
      source: "Source: List of 2,993 unique programmes, 2026 reports",
    },
    intro: [
      "In total, **2,993 unique programmes from 152 organizations** were mapped from the activity reports, with **64.0% listed as linked to the SDGs** (Panel 51). Competence is the main pillar with the most activities (965 programmes), while Competitions cover 152 programmes (Figure 33). In addition, 431 programmes with Publicity as their main pillar show the part communication plays in organizations.",
      "This variety shows that students develop not only by winning awards, but also through learning experiences, creating works, and making a real contribution. The six programmes below (Panel 52) illustrate **how each was run, who took part, its outputs in the flagship programme report (LPK), and its links to the SDGs** in each pillar.",
    ],
    panel51: {
      number: "Panel 51",
      title: "Share of Unique Programmes Linked to the SDGs",
      names: ["Listed under the SDGs", "Others"],
      sub: ["On the list of at least one SDG", "Not on any SDG list"],
      center: "linked",
      tip: (share) => `${share} of 2,993 unique programmes`,
      foot: (organizations) => [`unique programmes from ${organizations} organizations`, "pillars, with good practice from the LPK"],
    },
    panel52: {
      number: "Panel 52",
      title: "Six Programmes of Good Practice Based on the LPK",
      note: "Profiles based on the LPK, without scores or rankings",
    },
    units: { kewirausahaan: "participants", kompetensi: "teams", kepemimpinan: "participants", pengabdian: "participants", kompetisi: "participants", minat: "participants" },
    date: "26 Jul",
    profil: {
      kewirausahaan: {
        who: "HIMAPROTER",
        photo: { alt: "Two students in association jackets preparing civet coffee in front of a presentation screen", credit: "Photo: ASSC 2026 Committee" },
        name: "Animal Science Show Competition (ASSC)",
        short: "Animal Science Show Competition",
        facts: ["participants", "committee members", "activities in the series"],
        text: "The potential of animal husbandry is the starting point of the Animal Science Show Competition (ASSC), which brought together 97 participants and 114 committee members in a series of four activities. The Himaproter Business Competition had students compete nationally in designing business ideas, from proposal to presentation. Training in civet coffee processing and quail farming introduced the links between production, marketing, and added value, while a reptile contest widened the exchange of knowledge with hobbyist communities. The LPK records better business insight and a stronger ability to develop innovative ideas, although the creation of new businesses has not been measured.",
        sdg: { title: "Education and Consumption", text: "Learning about business and developing products based on animal husbandry." },
      },
      kompetensi: {
        who: "COMA",
        photo: { alt: "Eleven people stand on stage, some holding prizes, in front of a screen that reads The 11th Management Euphoria", credit: "Photo: COMA 2026 LPK documentation" },
        name: "The 11th Management Euphoria",
        short: "The 11th Management Euphoria",
        facts: ["participating teams", "committee members", "fields of management"],
        text: "A total of 161 teams took part in The 11th Management Euphoria, supported by 119 committee members. Its four competitions, in trading, human resources, logistics, and marketing, presented problems close to professional practice. Through market analysis, case studies, strategy, and a final presentation, participants practised turning academic knowledge into solutions they could defend. The LPK records the development of analytical skills, problem solving, and decision making. The competitions in this programme serve as a space for professional learning, not merely a way to win awards.",
        sdg: { title: "Education and Decent Work", text: "Developing analytical skills and readiness for professional life." },
      },
      kepemimpinan: {
        who: "BEM FEM",
        photo: { alt: "Hundreds of congress participants posing together in front of the IPB rectorate building", credit: "Photo: FMEI Congress I 2026 LPK documentation" },
        name: "Congress I of the Indonesian Economics Students Forum (FMEI) 2026",
        short: "FMEI Congress I 2026",
        facts: ["participants across universities", "committee members", "days of activities"],
        text: "FMEI Congress I on 16–19 May 2026 brought together 117 participants from various universities, supported by 101 committee members. Seminars and discussions took up national economic issues, while the general assembly gave delegates room to set the direction of the organization and make decisions collectively. The congress elected and confirmed the national presidium for the next term and produced a follow-up plan, both recorded in the LPK. Through this process of representation, deliberation, and succession, students practised leadership while building networks across universities.",
        sdg: { title: "Strong Institutions and Partnerships", text: "Deliberation within the organization and networks between campuses." },
      },
      pengabdian: {
        who: "HIMITEKA",
        photo: { alt: "Students and residents planting mangrove seedlings from a boat, with a KONSURV 2026 banner behind them", credit: "Photo: KONSURV 2026 LPK documentation" },
        name: "Marine Conservation and Field Survey (KONSURV) 2026",
        short: "KONSURV Marine Conservation",
        facts: ["participants", "committee members", "main day (2026)"],
        text: "In Pantai Mekar Village, Muara Gembong, KONSURV 2026 involved 650 participants and 58 committee members in mangrove conservation. The main activities on 26 July 2026 combined a coastal clean-up, mangrove planting, community education, and a discussion on environmental management. The programme aimed to plant 2,000 mangrove seedlings; this is a target, because the LPK does not confirm how many were actually planted. Besides the work in the field, the report records a policy brief for the government on preserving mangroves. The programme connects applied marine science with community involvement and recommendations for managing the coast.",
        sdg: { title: "Climate, Oceans, and Land", text: "Mangrove conservation and the preservation of coastal areas." },
      },
      kompetisi: {
        who: "UKM Panahan IPB",
        photo: { alt: "Four championship photos: archers lining up, aiming at targets, and posing together", credit: "Photo: UHB contingent (IPB Archery Open 2026)" },
        name: "IPB Archery Open 2026",
        short: "IPB Archery Open 2026",
        facts: ["championship participants", "committee members", "days of competition"],
        text: "On 11–13 September 2026, the IPB Archery Open brought together 474 participants, supported by 63 committee members, in a national archery championship. Athletes from schools, universities, and the general public competed in the National Standard, Recurve, Barebow, and Compound categories. This variety gave participants the chance to test themselves at their own level of skill, while running the matches gave UKM Panahan IPB experience in managing a championship. The LPK records competitive experience and athlete development as outputs; the number of medals and changes in performance have not been detailed.",
        sdg: { title: "Good Health and Well-being", text: "Supporting sports activities and the development of athletes." },
      },
      minat: {
        who: "HIMASIERA",
        photo: { alt: "Students talking with farmers in a village vegetable garden", credit: "Photo: CONNECTION 2026 LPK documentation" },
        name: "The 12th CONNECTION 2026 (focus on Eksplorasi)",
        short: "The 12th CONNECTION",
        facts: ["participants overall", "committee members overall", "types of Eksplorasi output"],
        text: "The 12th CONNECTION 2026 recorded 600 participants and 125 committee members for the whole programme. Its Eksplorasi (exploration) series on 16–23 August 2026 took students to Sukatani Village, Cianjur, to learn about community life, local potential, and environmental challenges. Their findings were then turned into four types of output: articles, videos, a magazine, and a policy brief. This process gave them room to develop observation skills, creativity, communication, and social awareness through their work. The numbers of participants and committee members cover all of CONNECTION; the four types of output come only from Eksplorasi.",
        sdg: { title: "Education and Sustainable Communities", text: "Learning through experience and exploring the potential of villages." },
      },
    },
    closing: [
      "From achievements that earned recognition to programmes that produced works, experience, and real action, **student organizations offer many different spaces for students to develop.**",
      "Recognizing the results of 2026 can be a foundation for stronger **coaching, documentation, and good practice** in the next period.",
    ],
  },

  closer: {
    label: "End of Report, IPB Student Organizations 2026",
    title: "Today’s Achievements, a Foundation for the Next Period",
    recap: {
      fondasi: { from: "Chapters I\u2060–\u2060II", title: "Foundations and Performance", text: (reporters, programmes, coverage, delivery) => [`${reporters} reports, ${coverage} coverage`, `${programmes} programmes, ${delivery} delivered`] },
      jejaring: { from: "Chapters III\u2060–\u2060IV", title: "Networks and Evaluation", text: (collaboration, agenda, satisfaction) => [`${collaboration} collaborate, ${agenda} agendas`, `Satisfaction ${satisfaction}/5, follow-up in 2027`] },
      prestasi: { from: "Chapter V", title: "Awards and Flagships", text: (awards, pillars, programmes) => [`${awards} awards, ${pillars} pillars`, `${programmes} programmes, ${pillars} LPK examples`] },
    },
  },
};

export default text;
