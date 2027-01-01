import type { Text } from "./text.id";

/** "1 organization", "9 organizations" */
const orgs = (n: number) => `${n} organization${n === 1 ? "" : "s"}`;

/**
 * Terjemahan text.id.ts, masih draf. Istilah yang dipakai dan yang perlu dicek Ditmawa: docs/istilah-inggris.md.
 * Kalau naskah Indonesianya berubah, `npm test` menunjukkan kalimat mana yang perlu diterjemahkan ulang.
 */
const text: Text = {
  title: "Landscape and Dynamics",
  aside: { title: "Direction of Change", text: "Student organizations (Ormawa) at IPB: change from 2024–2026, cluster composition, leadership size, faculty representation, and reporting coverage." },

  ringkasan: {
    title: "Student Organizations in 2026",
    text: "How the organizations have grown, how varied their leadership is, and how well the reports represent them.",
    stats: ["Registered organizations", "Officer positions recorded", "Reporting coverage"],
    left: "IPB University recorded **200 student organizations (Ormawa) in 2026**, up 15.6% from 2024 and 8.7% from 2025, based on different data sources. Faculty-based organizations (Ormawa Wilayah) make up the largest share with 76 organizations (38.0%), while Community organizations added the most (+9) and regional student organizations (OMDA) grew fastest in relative terms (25.9%). The 156 reporting organizations recorded **10,928 officer positions**, an average of 70.1 per organization.",
    right: "All **13 faculties and schools are represented among the members**, and 69 organizations (44.2%) have members from more than one faculty. The same variety shows in the interests covered by Student Activity Units (UKM) and Community organizations. Reporting coverage, however, has reached only 78.0%, and **93.2% of the organizations yet to report are Community organizations or OMDA**. These differences in composition, leadership size, and coverage are the basis for understanding what each cluster has achieved and what it needs.",
    quote: "How far does the growing number of organizations reflect the development of student life at IPB?",
  },

  jumlah: {
    number: "1.1",
    title: "Number of Student Organizations 2024–2026",
    headline: "Recorded Organizations Up 15.6% in Two Years",
    figure: {
      number: "Figure 1",
      title: "Student Organizations at IPB University, 2024–2026",
      axis: "Organizations",
      by: ["Rector’s Decree", "Directorate roster"],
      yes: { title: "156 reported", text: "78.0% of the roster" },
      no: { title: "44 yet to report", text: "22.0% of the roster" },
      tipRoster: ["200 organizations on the Directorate roster", "156 reported, 44 have not"],
      tipSk: (n) => `${n} organizations in the Rector’s Decree`,
      source: "Source: IPB Student Organization Evaluation 2026 (156/200 on the roster)",
    },
    intro: "Student organizations are one of the places where IPB University students develop their interests, skills, and networks outside the classroom. In 2026, **200 organizations** were on the roster of the Directorate of Student Affairs (Ditmawa), compared with 184 in 2025 and 173 in 2024. Over two years, the recorded number grew by **27 organizations, or 15.6%** (Figure 1).",
    panel: {
      number: "Panel 1",
      title: "Change in the Number of Organizations, 2025–2026",
      note: "Clusters that grew and shrank. Each square is one organization",
      total: "Total",
      span: (from, to) => `${from} to ${to} organizations`,
      tip: (n, diff) => [n > 0 ? `Up by ${orgs(n)}` : `Down by ${orgs(-n)}`, `${diff} compared with 2025`],
    },
    heading: "More Organizations, More Room to Take Part",
    body: [
      "The net gain of 16 organizations in 2026 comes from **18 additional organizations** in the Community, OMDA, and Faculty-based clusters, offset by a decrease of one organization each in the UKM and Central clusters (Panel 1).",
      "While the total is rising, **the decline in some clusters needs a closer look** to understand what is behind it and how organizations are sustained from year to year.",
    ],
  },

  komposisi: {
    number: "1.2",
    title: "Composition and Change Across Clusters",
    headline: "Community and OMDA Changed the Most",
    figure: {
      number: "Figure 2",
      title: "Composition and Change in the Number of Organizations, 2025–2026",
      note: "Percentages in brackets are shares of the 200 organizations. Change is shown only for the three clusters with 2025 data",
      axis: "Registered organizations",
      gain: (id, diff, pct) =>
        id === "Komunitas" ? `${diff} since 2025, the most added` : id === "OMDA" ? `${diff} since 2025, fastest growth at ${pct}` : `${diff} since 2025`,
      tip: (n, prev, diff) => [`${n} of 200 organizations`, ...(prev ? [`${diff} from ${prev} in the 2025 Rector’s Decree`] : [])],
      source: "Source: Directorate roster and 2025 Rector’s Decree",
    },
    intro: "Of the **200 registered organizations, 76 (38.0%)** are Faculty-based. Community follows with **46 organizations (23.0%)**, then **UKM (35; 17.5%)**, **OMDA (34; 17.0%)**, **Central (6; 3.0%)**, and **IOMS (3; 1.5%)** (Figure 2). The size of the Faculty-based cluster explains why it can account for a large share of the leadership, programme, and funding indicators in the following chapters. Comparison data for 2025 is available for **three clusters**, summarized below.",
    panel: {
      number: "Panel 2",
      title: "Growth in Organizations by Cluster",
      note: "2025 Decree to 2026 roster. Each square is one organization",
      sub: (from, to) => `${from} to ${to}`,
      gain: (id, pct) => (id === "Komunitas" ? `most added (${pct})` : id === "OMDA" ? `(${pct}, highest)` : `(${pct})`),
      legend: ["2025 total", "Added in 2026"],
    },
    heading1: "Community Added Nine Organizations",
    body1: "Among the clusters with comparison data, Community added the most, from **37 to 46 organizations (+9)** (Panel 2). OMDA grew from **27 to 34 (+7)**, and Faculty-based from **74 to 76 (+2)** (Panel 2). The cluster with the most organizations is therefore not the one that grew the most.",
    heading2: "OMDA Grew by 25.9% in Relative Terms",
    body2: "In percentage terms, OMDA grew the most of the three clusters. Seven more organizations on top of 27 the year before is an increase of **25.9%**. This matters when planning support and outreach, because OMDA still has the lowest reporting coverage, as discussed in **Section 1.5**. A higher recorded number **does not by itself mean the organizations are more active**.",
  },

  skala: {
    number: "1.3",
    title: "Distribution and Scale of Officer Positions",
    headline: "10,928 Officer Positions Recorded Across 156 Organizations",
    figure: {
      number: "Figure 3",
      title: "Distribution and Scale of Officer Positions by Cluster",
      note: "Shows how large the organizations are, not how well they perform. The median is the organization in the middle by size",
      head: "Cluster (reporting)",
      total: "Total positions (share)",
      mean: "Average per organization",
      median: "Median",
      max: "Max",
      highest: "highest",
      lowest: "lowest",
      tip: (total, n, mean, median, max) => [`${total} positions in ${orgs(n)}`, `Average ${mean}`, `Median ${median}`, `Maximum ${max}`],
      legend: ["Highest average"],
      source: "Source: IPB Student Organization Evaluation 2026 (156 reporting)",
    },
    intro: [
      "The 156 reporting organizations recorded **10,928 officer positions**, of which Faculty-based organizations account for 59.3% (Figure 3). This shows how large their leadership teams are, although the figure cannot be compared directly with the shares in Section 1.2, because the classification and data coverage differ.",
      "Overall, organizations have an average of **70.1 officer positions and a median of 64.5** (Panel 3). The gap between the two shows that large organizations pull the overall average up. These figures count positions, not individual students, because one student can serve in more than one organization.",
    ],
    heading1: "A High Average Hides Uneven Leadership Size",
    body1: "Central organizations average **97.7 officer positions**, about 2.5 times the OMDA average (Panel 3). However, one of the six Central organizations has 312 positions, or **53.2% of all positions in the cluster** (Figure 3). Without it, the Central average drops to 54.8 positions. This shows how strongly a single organization affects the cluster’s average.",
    heading2: "Leadership Size as Context for Performance",
    body2: "Differences in leadership size between clusters (Figure 3) are worth considering when planning support, dividing work, and preparing new officers in a way that suits each type of organization. **The number of officer positions does not directly reflect workload or effectiveness.** Leadership size is therefore context for reading programme delivery in Chapter II and the role of networks in Chapter III.",
    panel: {
      number: "Panel 3",
      title: "Leadership Profile of Organizations, 2026",
      note: "Officer positions per organization, from 156 reports",
      all: "All",
      ends: ["Median", "Average"],
    },
  },

  fakultas: {
    number: "1.4",
    title: "Faculty Representation and Weighted Officer Counts",
    headline: "All Faculties and Schools Are Represented in Student Organizations",
    names: {
      fahutan: "Faculty of Forestry and Environment", fmipa: "Faculty of Mathematics & Natural Sciences", fem: "Faculty of Economics and Management",
      fpik: "Faculty of Fisheries and Marine Sciences", faperta: "Faculty of Agriculture", fateta: "Faculty of Engineering and Technology",
      vokasi: "Vocational School", fapet: "Faculty of Animal Science", fema: "Faculty of Social Sciences and Human Ecology",
      ssmi: "School of Data Science, Math. & Informatics", skhb: "School of Veterinary & Biomedical Sciences", sb: "School of Business",
      fkg: "Faculty of Medicine and Nutrition", sps: "Graduate School (non-undergraduate)", pku: "General Competency Programme (non-fac.)",
    },
    figure: {
      number: "Figure 4",
      title: "Membership of Student Organizations by Faculty and School of Origin",
      note: "One organization can count towards several faculties. Its positions are split evenly among its members’ faculties, so they are only estimates",
      count: "Organizations per Faculty and School",
      seats: "Estimated Officer Positions per Faculty and School",
      highest: "highest",
      lowest: "lowest fac.",
      tip: (n, seats) => [`In ${orgs(n)}`, `An estimated ${seats} officer positions`],
      legend: ["13 faculties and schools", "Highest in its column", "Non-faculty units"],
      source: "Source: Faculty Mapping, 2026 reports (151 reporting)",
    },
    intro: "**Members’ faculties and schools could be identified in 151 of the 156 reporting organizations (96.8%)**. All 13 faculties and schools with undergraduate and applied undergraduate programmes are represented (Panel 4). Students of the Faculty of Forestry and Environment are the most widely spread, appearing in **67 organizations**, while students of the Faculty of Medicine and Nutrition appear in 32 (Figure 4).",
    panel: {
      number: "Panel 4",
      title: "Membership of Student Organizations by Faculty and School of Origin",
      note: "13 of 13 faculties and schools appear in 151 organizations (96.8%). Three of them:",
      names: { fahutan: "Forestry", vokasi: "Vocational", fkg: "Medicine" },
      groups: { ormawa: "Organizations they appear in", posisi: "Estimated officer positions" },
      best: { ormawa: "widest", posisi: "highest" },
      least: "lowest",
    },
    heading: "Forestry Reaches the Most Organizations, Vocational Has the Highest Estimate",
    body: [
      "Although Forestry students appear in more organizations, the Vocational School has **the highest estimated number of officer positions, at 1,658 (15.5%)** (Figure 4). Being present in many organizations does not always mean holding many positions.",
      "The estimate divides officer positions evenly among the members’ faculties. Because the number of members from each faculty is not yet available, **it does not show how much students actually take part**. The mapping can be a starting point for widening the outreach of UKM and Community organizations.",
    ],
  },

  lintas: {
    number: "1.5",
    title: "Cross-Faculty Membership and Areas of Interest",
    headline: "Faculties Meet in 69 Organizations",
    intro: "Of the **156 reporting organizations, 69 (44.2%)** have members from more than one faculty, and UKM and OMDA make up 71.0% of them (Panel 5). All reporting Central organizations are cross-faculty, followed by UKM and OMDA at 94% each and Community at 63%. In contrast, only 1% of Faculty-based organizations are, in line with their roots in a faculty or department (Panel 6).",
    panel5: {
      number: "Panel 5",
      title: "Cross-Faculty Membership",
      note: "Share of cross-faculty organizations among 156 reporting",
      center: "cross-faculty",
      other: "Other clusters",
      none: "Single faculty",
      tip: (n, of) => `${n} of ${of} reporting organizations`,
    },
    panel6: {
      number: "Panel 6",
      title: "Cross-Faculty Membership by Cluster",
      note: "Out of the organizations that reported in each cluster",
      tip: (n, of) => [`${n} of ${of} organizations are cross-faculty`],
    },
    heading: "Three Areas of Interest Cover Almost Half of UKM and Community",
    body: "Of the 55 reporting UKM and Community organizations, **27 (49.1%)** work in three main areas: Sports and Health (12), Faith and Spirituality (8), and Arts and Culture (7) (Panel 8). These areas cover 58.3% of UKM and 31.6% of Community organizations (Panel 7). This shows that **the interests of Community organizations are spread more widely beyond these three areas.**",
    panel7: {
      number: "Panel 7",
      title: "Concentration of Interests in UKM and Community",
      note: "Share active in the top 3 areas",
      sub: (n, of) => `${n} of ${of} reporting`,
    },
    panel8: {
      number: "Panel 8",
      title: "Top Three Areas of Interest in UKM and Community",
      note: "Top 3 of 12 areas, among 55 reporting UKM and Community organizations",
      names: { olahraga: "Sports and Health", kerohanian: "Faith and Spirituality", seni: "Arts and Culture" },
      sub: (ukm, komunitas) => `${ukm} UKM and ${komunitas} Community`,
    },
  },

  cakupan: {
    number: "1.6",
    title: "Reporting Coverage and Representation",
    headline: "78.0% of Organizations Have Reported, but Coverage Is Uneven",
    intro: "Of the **200 registered organizations, 156 (78.0%)** have submitted a report, while the other 44 are not yet in the data (Panel 9). Although this is more than three quarters of all registered organizations, those yet to report are concentrated in certain clusters, so **coverage is uneven across clusters**. This is important context when reading and comparing performance in Chapters II to V.",
    panel9: {
      number: "Panel 9",
      title: "Reporting Coverage in 2026",
      note: "Each square is one organization on the Directorate roster",
      yes: "reported",
      no: "yet to report",
      tip: (share) => `${share} of 200 organizations`,
    },
    heading1: "OMDA Is the Priority for Reporting Support",
    figure: {
      number: "Figure 5",
      title: "Reporting Rate by Cluster",
      note: "156 of 200 organizations reported (78.0%); 18 of the 44 yet to report are OMDA",
      axis: "Share of registered organizations that submitted a report",
      gain: "18 yet to report",
      tip: (n, of) => [`${n} of ${of} organizations reported`, `${of - n} yet to report`],
      legend: ["Reported", "Yet to report", "Priority, 50% or below"],
      source: "Source: Directorate roster and 2026 reports (156/200)",
    },
    body1: "Central and IOMS organizations have a reporting rate of 100%, while OMDA and Community have the lowest, at 47.1% and 50.0% respectively (Figure 5). A total of 18 OMDA and 23 Community organizations have yet to report, or **93.2% of all organizations that have not reported** (Panel 10). Supporting these two clusters could do the most to make the next period’s data more complete.",
    panel10: {
      number: "Panel 10",
      title: "Organizations Yet to Report",
      note: "Two clusters account for 93.2% (41 of 44) of those yet to report",
      other: "Others",
      tip: (n, share) => [`${n} of the 44 yet to report`, share],
    },
    heading2: "OMDA and Community Are Growing, but Reporting Is Still Low",
    body2: [
      "OMDA had the highest relative growth at **25.9%**, and Community added nine organizations (Figure 2). Yet their reporting rates are still the lowest, at 47.1% and 50.0% respectively (Panel 11). Growth in numbers has not been matched by adequate data coverage. An organization that has not reported should not automatically be considered inactive.",
      "Support can take the form of staged deadlines, regular reminders, a simpler report format, and checks on each organization’s status. **Community and OMDA are the priority for this support** because they account for 93.2% of all organizations that have not reported. Better coverage in these two clusters should give a fuller picture of the condition, potential, and needs of the organizations. Each cluster’s reporting rate can then serve as a measurable indicator of how well the support worked in the next period (Panel 11).",
    ],
    panel11: {
      number: "Panel 11",
      title: "Reporting Trends and Direction of Support",
      note: "Fast roster growth is not automatically followed by reporting",
      sub: (n, pct) => `${n} more (${pct}) since 2025`,
      text: "Reporting coverage of the 2026 Directorate roster",
      heading: "Focus of support",
      steps: ["Staged reporting deadlines", "Regular reporting reminders", "A simpler report template", "Checks on whether organizations are active"],
      next: "Coverage will be reviewed step by step, by type of organization, in the **2027 report**",
    },
    heading3: "Understanding the Coverage and Limits of the Data",
    body3: "This report uses two sources to classify organizations: the Directorate roster, which is the basis for reporting coverage, and the report form, which is the basis for the performance analysis. Six organizations are classified differently in the two sources (Panel 12). Chapters II to V therefore mainly describe the **156 reporting organizations**, with differences in coverage between clusters taken into account.",
    panel12: {
      number: "Panel 12",
      title: "Data Sources and Classification",
      note: "Number of organizations in each source",
      sources: [{ name: "Directorate roster", use: "Basis for reporting coverage in Section 1.5" }, { name: "Report form", use: "Basis for response analysis and performance indicators in Chapters II–V" }],
      differ: "**6 organizations** are classified differently in the two sources",
    },
  },

  potret: {
    title: "Student Organizations at IPB in Pictures",
    text: "Activities across clusters, from academic forums and environmental action to collaboration with other campuses.",
    photos: {
      seminar: { who: "BEM FAHUTAN", kind: "Faculty-based", caption: "FACT public seminar, an academic forum for hundreds of students", alt: "Hundreds of students fill a hall during a seminar" },
      sidang: { who: "IPB MUN Club", kind: "Community", caption: "Simulated diplomatic conference between faculties", alt: "Delegates in a simulated conference raising country name placards" },
      tanam: { who: "Pramuka IPB", kind: "UKM", caption: "Tree planting by members of the scout unit", alt: "Scouts crouching to plant tree seedlings" },
      biofarm: { who: "HIMABIO", kind: "Faculty-based", caption: "BIOFARM field practice with supervisors", alt: "Participants in field hats gathered around an outdoor work table" },
      simakrama: { who: "KMHD IPB", kind: "Inter-campus", caption: "Simakrama and Tirta Yatra with KMH Praja Natha IPDN", alt: "Group photo of dozens of participants in front of a temple gate" },
    },
    end: { over: "Behind the numbers in Chapter I", title: "Organizations Are Driven by People" },
  },
  closer: {
    title: "Performance and the Capacity to Create",
    text: "The **156 reporting organizations** and their **10,928 officer positions** are the basis for what follows. Having seen how size, diversity, and data coverage vary, Chapter II looks at how that capacity translates into **programme delivery, reach, and resource management.**",
    next: "Chapter II",
  },
};

export default text;
