/**
 * All copy below comes straight from the Figma file. Swap or extend it here —
 * every page, card, article view, prev/next link and search reads from this file.
 */

export type SectionKey = "news" | "sports" | "opinion" | "devcomm" | "features" | "literary";

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "quote"; text: string }
  | { type: "figure"; src: string; caption: string };

export type Article = {
  slug: string;
  section: SectionKey;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  /** chip shown on top of lead images */
  tag?: string;
  /** small label in meta lines, e.g. "News Internal" */
  kicker?: string;
  group?: "internal" | "external";
  author?: string;
  photographer?: string;
  topic?: string;
  tags?: string[];
  caption?: string;
  pullQuote?: string;
  body?: Block[];
  /** explicit Previous / Next picks (otherwise neighbours in the section) */
  prevSlug?: string;
  nextSlug?: string;
};

export const SECTION_META: Record<SectionKey, { label: string; href: string; returnLabel: string }> = {
  news: { label: "News", href: "/", returnLabel: "Return to News" },
  sports: { label: "Sports", href: "/sports", returnLabel: "Return to Sports" },
  opinion: { label: "Opinion", href: "/opinion", returnLabel: "Return to Opinion" },
  devcomm: { label: "DevComm", href: "/devcomm", returnLabel: "Return to DevComm" },
  features: { label: "Features", href: "/features", returnLabel: "Return to Features" },
  literary: { label: "Literary", href: "/literary", returnLabel: "Return to Literary" },
};

const SEP25 = "September 25";

/* ─────────────────────────────── NEWS ─────────────────────────────── */
const news: Article[] = [
  {
    slug: "lipa-city-launches-new-tech-hub",
    section: "news",
    title: "Lipa City Launches New Tech Hub to Boost Student Innovation",
    excerpt:
      "Lipa City officials officially opened a new technology hub inside the city center today, aiming to provide students with free access to computers, high-speed internet, and training workshops. The hub will serve as a space for young innovators to develop projects in coding, robotics, and digital design. Mayor Eric Africa said this initiative is part of the city’s vision to prepare students for the growing demand in technology-related fields. Local schools have already expressed their support, with several institutions planning regular visits and competitions to maximize the hub’s potential.",
    date: "September 27, 2025",
    image: "/img/home/hero.webp",
    tag: "Public Opinion",
    kicker: "News Internal",
    group: "internal",
    author: "Andrea Lopez",
    photographer: "Miguel Santos",
    topic: "TECH & EDUCATION",
    prevSlug: "lnhs-debate-team-wins-regional-championship",
    nextSlug: "road-widening-project-near-p-torres-street-begins",
    tags: ["Lipa City", "Tech Education"],
    caption:
      "Students explore the newly opened Lipa City Tech Hub, equipped with computers and robotics kits designed to nurture innovation among the youth.",
    body: [
      {
        type: "p",
        text: "LIPA CITY — Lipa City officials officially opened a new technology hub in the city center on Saturday, September 27, offering students free access to computers, high-speed internet, and a variety of training workshops. The hub is designed as a space for young innovators to work on projects in coding, robotics, and digital design.",
      },
      {
        type: "figure",
        src: "/img/article/inline.webp",
        caption:
          "Mayor Eric Africa, joined by city officials and educators, leads the ribbon-cutting ceremony to officially launch the hub at the Lipa City Center.",
      },
      { type: "h", text: "A space for innovation" },
      {
        type: "p",
        text: "Mayor Eric Africa led the inauguration and emphasized that the project aligns with the city’s vision of preparing students for the growing demand in technology-related fields.",
      },
      {
        type: "quote",
        text: "“We want to make sure that every student in Lipa has the opportunity to learn, create, and innovate, regardless of their background,” — Mayor Eric Africa",
      },
      {
        type: "p",
        text: "Local schools have already signaled strong support for the initiative. Several institutions are planning to integrate the hub into their programs by organizing regular visits, hosting competitions, and creating collaborative projects. “This hub will give our students hands-on exposure that the classroom alone cannot provide,” said a representative from Lipa City Colleges.",
      },
      { type: "h", text: "Preparing for the future" },
      {
        type: "p",
        text: "The hub’s facilities include dedicated computer labs, robotics kits, and multimedia workstations. Training workshops are also being scheduled in partnership with local universities and tech organizations, covering topics such as programming, web development, and digital design.",
      },
      {
        type: "p",
        text: "Education officials believe that beyond boosting technical skills, the hub will nurture creativity, critical thinking, and problem-solving—competencies that are essential for today’s global workforce. “This is more than just a room with computers. It’s a launchpad for the next generation of innovators,” said Dr. Ana Santos, Superintendent of Schools in Batangas.",
      },
      { type: "h", text: "Community impact" },
      {
        type: "p",
        text: "Apart from serving students, the hub is expected to host public seminars and community tech fairs. City leaders hope this will encourage collaboration between young developers, educators, and local entrepreneurs. In time, they envision the space growing into a hub for startups and digital initiatives that could expand Lipa’s role in Batangas’ economic development.",
      },
      {
        type: "p",
        text: "The project is also part of a broader plan to integrate technology into local governance. According to city hall officials, the hub will be linked to other “smart city” initiatives, including digitized services for residents and improved IT infrastructure in public schools.",
      },
      {
        type: "p",
        text: "“This is a long-term investment,” Mayor Africa added. “We want Lipa to be known not only for its culture and heritage but also as a city that embraces technology and innovation.”",
      },
    ],
  },
  {
    slug: "annual-coffee-festival-draws-local-tourists",
    section: "news",
    title: "Annual Coffee Festival Draws Local Tourists",
    excerpt:
      "Lipa’s famous Barako coffee once again took center stage as the city hosted its annual coffee festival. The event featured ...",
    date: "September 26",
    image: "/img/home/left1.webp",
  },
  {
    slug: "lnhs-debate-team-wins-regional-championship",
    section: "news",
    title: "LNHS Debate Team Wins Regional Championship",
    excerpt:
      "The Lipa National High School debate team brought home the regional title after weeks of preparation, beati ...",
    date: SEP25,
    image: "/img/home/left2.webp",
  },
  {
    slug: "road-widening-project-near-p-torres-street-begins",
    section: "news",
    title: "Road Widening Project Near P. Torres Street Begins",
    excerpt:
      "Motorists are advised to expect traffic delays as the DPWH begins a road widening project along P. Torres Street, one of Lipa’s busiest areas. The construction aims to improve traffic flow and pedestrian safety, especially during peak school and market hours. While the pr ...",
    date: "September 24",
    image: "/img/home/right1.webp",
  },
  {
    slug: "ub-lipa-opens-new-student-wellness-center",
    section: "news",
    group: "internal",
    title: "UB Lipa Opens New Student Wellness Center",
    excerpt:
      "UB Lipa officially launched its new Student Wellness Center to provide physical, mental, and emotional support services. The center feature ...",
    date: SEP25,
    image: "/img/home/int1.webp",
  },
  {
    slug: "college-of-engineering-hosts-robotics-expo-2025",
    section: "news",
    group: "internal",
    title: "College of Engineering Hosts Robotics Expo 2025",
    excerpt:
      "The UB College of Engineering showcased student-built robots in its annual expo, with teams competing in categories such as line-follo ...",
    date: SEP25,
    image: "/img/home/int2.webp",
  },
  {
    slug: "ub-lipa-library-extends-hours-for-midterm-week",
    section: "news",
    group: "internal",
    title: "UB Lipa Library Extends Hours for Midterm Week",
    excerpt:
      "To support students preparing for exams, the UB Lipa library announced extended operating hours until 10 PM. Librarians also introduced new group ...",
    date: SEP25,
    image: "/img/home/int3.webp",
  },
  {
    slug: "ub-chorale-triumphs-in-national-competition",
    section: "news",
    group: "internal",
    title: "University of Batangas Chorale Triumphs in National Competition",
    excerpt:
      "The UB Chorale brought pride to the university after winning first place in a prestigious national choir competition held in Manila. Their perfo ...",
    date: SEP25,
    image: "/img/home/int4.webp",
  },
  {
    slug: "ub-plants-500-trees-in-lipa-grounds",
    section: "news",
    group: "internal",
    title: "Campus Sustainability Drive: UB Plants 500 Trees in Lipa Grounds",
    excerpt:
      "UB Lipa students, faculty, and staff joined forces for a tree-planting activity inside the campus grounds. Over 500 seedlings were planted as part of the ...",
    date: SEP25,
    image: "/img/home/int5.webp",
  },
  {
    slug: "sm-lipa-expands-with-new-transport-hub",
    section: "news",
    group: "external",
    tag: "Public Opinion",
    title: "SM Lipa Expands With New Transport Hub for Commuters",
    excerpt:
      "SM Lipa officially opened its integrated transport terminal to serve thousands of commuters traveling in and out of the city daily. The hub features modern waiting areas, organized jeepney and bus lanes, and improved security measures. City officials said the facility is expected to decongest nearby roads and provide a safer, more comfortable travel experience. Local businesses also anticipate higher foot traffic as the terminal connects directly to the mall and nearby establishments.",
    date: SEP25,
    image: "/img/home/extmain.webp",
  },
  {
    slug: "lipa-cathedral-begins-renovation-of-historic-facade",
    section: "news",
    group: "external",
    title: "Lipa Cathedral Begins Renovation of Historic Facade",
    excerpt:
      "Restoration work has started at San Sebastian Cathedral to preserve its centuries-old stonework and design.",
    date: SEP25,
    image: "/img/home/ext1.webp",
  },
  {
    slug: "batangas-distributes-free-school-supplies",
    section: "news",
    group: "external",
    title: "Batangas Gov’t Distributes Free School Supplies to Public Students",
    excerpt:
      "Elementary and high school students across Batangas received free bags and school supplies under the provincial government’s education program.",
    date: SEP25,
    image: "/img/home/ext2.webp",
  },
  {
    slug: "lipa-police-launch-anti-scam-information-drive",
    section: "news",
    group: "external",
    title: "Lipa Police Launch Anti-Scam Information Drive",
    excerpt:
      "Local police rolled out a campaign in schools and barangays to educate residents on avoiding online scams.",
    date: SEP25,
    image: "/img/home/ext3.webp",
  },
  {
    slug: "farmers-market-in-lipa-showcases-organic-produce",
    section: "news",
    group: "external",
    title: "Farmers’ Market in Lipa Showcases Organic Produce",
    excerpt:
      "Local farmers offered fresh organic vegetables and fruits at discounted prices in the weekend community market.",
    date: SEP25,
    image: "/img/home/ext4.webp",
  },
];

/* ─────────────────────────────── SPORTS ─────────────────────────────── */
const sports: Article[] = [
  {
    slug: "ub-lipa-brahmans-claim-third-regional-championship",
    section: "sports",
    tag: "Public Opinion",
    title: "UB Lipa Brahmans Claim Third Regional Championship",
    excerpt:
      "The UB Lipa Brahmans Men’s Basketball Team secured a thrilling win against Tanauan Institute during the Regional Collegiate Basketball Championship last night, with a final score of 78–72. The match was intense from start to finish, with Brahmans guard Paolo Santiago sinking a clutch three-pointer in the last two minutes to seal the game. Coach Ramirez credited the team’s discipline and relentless defense, highlighting how months of rigorous training paid off. The win marks the Brahmans’ third regional cham ...",
    date: SEP25,
    image: "/img/sports/main.webp",
  },
  {
    slug: "ub-brahmans-volleyball-team-advances-to-semi-finals",
    section: "sports",
    title: "UB Brahmans Volleyball Team Advances to Semi-Finals",
    excerpt:
      "The UB Lady Brahmans swept Batangas State University in straight sets, booking their place in the semi-finals of the Intercollegiate Volleyball League.",
    date: SEP25,
    image: "/img/sports/s1.webp",
  },
  {
    slug: "womens-track-and-field-squad-brings-home-10-medals",
    section: "sports",
    title: "Women’s Track and Field Squad Brings Home 10 Medals",
    excerpt:
      "UB’s athletics team, women’s division dominated the provincial meet, winning 6 gold, 3 silver, and 1 bronze medal across various track and field events.",
    date: SEP25,
    image: "/img/sports/s2.webp",
  },
  {
    slug: "ub-chess-team-wins-city-championship-again",
    section: "sports",
    title: "UB Chess Team Stays on Top, Wins City Championship Again",
    excerpt:
      "The UB Chess Team retained their Lipa City Championship crown after a decisive victory over De La Salle Lipa, with Marcus Cruz finishing undefeat ...",
    date: SEP25,
    image: "/img/sports/s3.webp",
  },
  {
    slug: "intramural-sports-fest-kicks-off-with-record-participation",
    section: "sports",
    title: "Intramural Sports Fest Kicks Off With Record Participation",
    excerpt:
      "Over 1,200 students registered for UB’s annual Intramural Sports Festival, making it the biggest turnout since the event began in 2016.",
    date: SEP25,
    image: "/img/sports/s4.webp",
  },
  {
    slug: "sports-editorial-champions-are-made-in-practice",
    section: "sports",
    kicker: "SPORTS EDITORIAL",
    // Title copied from the Figma frame as-is.
    title: "UB Lipa Opens New Student Wellness Center",
    pullQuote: "\"Champions aren’t made in the ring—they are merely recognized there.\"",
    excerpt:
      "Muhammad Ali’s words resonate deeply after UB Lipa’s latest triumph in the Regional Collegiate Basketball Championship.",
    date: SEP25,
    image: "/img/sports/editorial.webp",
    body: [
      "Muhammad Ali’s words resonate deeply after UB Lipa’s latest triumph in the Regional Collegiate Basketball Championship. The Brahmans’ hard-fought victory was more than just a scoreboard result; it was a statement about preparation, unity, and the spirit of college athletics.",
      "At first glance, a 78–72 win might appear as just another number in the record books. But look closer, and you’ll see the grit behind every possession. The Brahmans didn’t simply win—they endured. From bruising defense to clutch shooting, their effort showcased the heart of a team that refuses to back down.",
      "The Brahmans’ championship isn’t just a sports achievement; it reflects a culture of resilience and determination that the entire UB community can draw inspiration from.",
      "Throughout the season, skeptics questioned whether the Brahmans had the depth to compete with taller, more experienced teams. Injuries plagued the roster early on, and the bench was often untested. Yet Coach Ramirez embraced these challenges, giving young players minutes in high-pressure situations. By the time the finals arrived, the Brahmans weren’t just a team of starters—they were a unit of 12 athletes ready to step up.",
      "Statistics back up this story of growth. During the regular season, UB averaged 14 turnovers per game. In the championship, that number dropped to just 8, a sign of composure under pressure. Free throw accuracy also climbed from 63% to 78%, proving that discipline on the practice court translates to victory in the arena.",
      "Critics might argue that luck played a role—that Santiago’s last-minute three-pointer was a fluke. But luck doesn’t explain months of training, countless sprints, and endless drills. As Coach Ramirez said, “That shot was made long before the game—it was made in practice.” The evidence suggests preparation, not chance, paved the way for the win.",
      "This victory also matters beyond the court. For UB students juggling academics and extracurriculars, the Brahmans’ perseverance is a reminder that success often comes after setbacks. For alumni and faculty, it reaffirms that UB’s investment in athletics builds not only athletes, but leaders.",
    ].map((text) => ({ type: "p" as const, text })),
  },
  {
    slug: "ub-futsal-team-secures-spot-in-provincial-finals",
    section: "sports",
    group: "internal",
    title: "UB Futsal Team Secures Spot in Provincial Finals",
    excerpt:
      "The UB Brahmans Futsal Team edged out St. Bridget College in a nail-biting 3–2 match, with team captain Angelo Cruz scoring the winning goal in the final minutes. This marks UB’s first provinci ...",
    date: SEP25,
    image: "/img/sports/l1.webp",
  },
  {
    slug: "swimming-team-bags-8-medals-in-invitational-meet",
    section: "sports",
    group: "internal",
    title: "Swimming Team Bags 8 Medals in Invitational Meet",
    excerpt:
      "UB swimmers delivered a strong performance at the Batangas Invitational, bringing home 3 gold, 2 silver, and 3 bronze medals. Coach Dela Peña praised the team’s endurance, noting that many of ...",
    date: SEP25,
    image: "/img/sports/l2.webp",
  },
  {
    slug: "table-tennis-duo-wins-doubles-championship",
    section: "sports",
    group: "internal",
    title: "Table Tennis Duo Wins Doubles Championship",
    excerpt:
      "UB’s table tennis standouts, Reyes and Villanueva, claimed the doubles championship at the Southern Collegiate Sports League with a decisive 4–1 victory in the finals. Their teamwork and aggr ...",
    date: SEP25,
    image: "/img/sports/l3.webp",
  },
  {
    slug: "ub-e-sports-team-dominates-mobile-legends-tournament",
    section: "sports",
    group: "internal",
    title: "UB E-Sports Team Dominates Mobile Legends Tournament",
    excerpt:
      "The UB E-Sports squad swept all their matches in the Mobile Legends intercollegiate tournament, finishing undefeated. With this championship, UB establishes itself as a strong contender in the grow ...",
    date: SEP25,
    image: "/img/sports/l4.webp",
  },
  {
    slug: "lady-brahmans-softball-team-clinches-back-to-back-titles",
    section: "sports",
    group: "internal",
    title: "Lady Brahmans Softball Team Clinches Back-to-Back Titles",
    excerpt:
      "The Lady Brahmans Softball Team defended their crown with a 5–1 victory over Lyceum of Batangas. Strong pitching and timely hitting secured their back-to-back championships, making t ...",
    date: SEP25,
    image: "/img/sports/l5.webp",
  },
  {
    slug: "badminton-squad-advances-to-regional-semi-finals",
    section: "sports",
    group: "internal",
    title: "Badminton Squad Advances to Regional Semi-Finals",
    excerpt:
      "UB’s men’s and women’s badminton teams both secured semi-final spots in the regional collegiate league after strong showings in the group stages. Coaches highlighted the players’ focus ...",
    date: SEP25,
    image: "/img/sports/l6.webp",
  },
];

/* ─────────────────────────────── OPINION ─────────────────────────────── */
const opinion: Article[] = [
  {
    slug: "why-lipa-needs-to-join-the-m4gg-movement",
    section: "opinion",
    tag: "Public Opinion",
    title: "Why Lipa Needs to Join the M4GG Movement",
    excerpt:
      "When Mayor Benjamin Magalong launched the Mayors for Good Governance coalition, 59 city mayors—including reformists like Vico Sotto—chose to sign on. Mayor Eric Africa of Lipa did not. In this column, Maria Santos explores why that absence matters. She argues that while Mayor Africa highlights local transparency efforts, refusing to join a national movement risks isolating Lipa from the country’s reformist momentum. For Santos, coalitions are not about abandoning independence but about amplifying cre ...",
    date: SEP25,
    image: "/img/opinion/main.webp",
  },
  {
    slug: "traffic-in-lipa-are-road-widening-projects-enough",
    section: "opinion",
    title: "Traffic in Lipa: Are Road Widening Projects Enough?",
    excerpt:
      "Daniel Cruz critiques the city’s heavy reliance on widening roads as the answer to congestion, suggesting that public transport reforms and bike ...",
    date: SEP25,
    image: "/img/opinion/s1.webp",
  },
  {
    slug: "students-speak-balancing-academics-and-side-hustles",
    section: "opinion",
    title: "Students Speak: The Pressure of Balancing Academics and Side Hustles",
    excerpt:
      "Ivy Mendoza dives into the growing trend of students working part-time jobs while studying, highlighting both the opportunities and the mental health toll of ...",
    date: SEP25,
    image: "/img/opinion/s2.webp",
  },
  {
    slug: "barako-coffee-is-culture-not-just-commodity",
    section: "opinion",
    title: "Barako Coffee Is Culture, Not Just Commodity",
    excerpt:
      "Ramon reflects on how Batangas’ iconic coffee has become commercialized, calling for renewed appreciation of its heritage rather than reducing it ...",
    date: SEP25,
    image: "/img/opinion/s3.webp",
  },
  {
    slug: "why-batangueno-youth-must-lead-the-climate-conversation",
    section: "opinion",
    title: "Why Batangueño Youth Must Lead the Climate Conversation",
    excerpt:
      "Angela challenges young readers to take a bigger role in sustainability efforts, arguing that their voices are crucial in shaping future environmental policies.",
    date: SEP25,
    image: "/img/opinion/s4.webp",
  },
  {
    slug: "the-true-test-of-leadership-is-accountability",
    section: "opinion",
    kicker: "EDITORIAL",
    title: "The True Test of Leadership Is Accountability",
    excerpt:
      "The decision of Mayor Eric Africa not to join the Mayors for Good Governance (M4GG) coalition has become a point of discussion in Lipa City.",
    date: SEP25,
    image: "/img/opinion/editorial.webp",
    body: [
      "The decision of Mayor Eric Africa not to join the Mayors for Good Governance (M4GG) coalition has become a point of discussion in Lipa City. Led by Baguio Mayor Benjamin Magalong, the movement now counts 59 city mayors among its ranks, including high-profile reformists like Pasig’s Vico Sotto. The coalition advocates for transparency, accountability, and collective integrity in governance. In the eyes of many, membership is a statement: a mayor is willing to be measured not just by local achievements, but by standards shared across the country.",
      "Mayor Africa has maintained that good governance should not be equated with joining a group. He argues that transparency must be practiced daily—through budget disclosures, public consultations, and partnerships with civil society—rather than being symbolized by a coalition badge. There is merit in this point. Accountability must indeed be lived, not only proclaimed. Lipa has, in recent years, taken steps toward more open governance, from publishing procurement data to experimenting with digital tools that allow citizens to track projects.",
      "But the concern is not about whether Lipa is making strides on its own. It is about the message conveyed by staying outside a national movement that many see as a symbolic stand against corruption and political complacency. Refusing to join may give the impression that the city is content to act in isolation. Worse, it risks sending the wrong signal: that Lipa is unwilling to take part in collective reform efforts even when the opportunity is open.",
      "In politics, symbolism matters. Joining M4GG would not automatically solve corruption or inefficiency, but it would place Lipa within a broader community of reformist leaders, strengthening its credibility and influence. When citizens look at a list of cities embracing accountability, Lipa’s absence is conspicuous. That absence, regardless of intent, raises questions.",
      "Moreover, collective action offers benefits that local independence cannot. Being part of a coalition means sharing best practices, learning from other cities’ mistakes, and receiving peer support when political pressures make reform difficult. For a growing city like Lipa—one that aspires to be a model of progress in Batangas—those advantages should not be dismissed.",
      "We do not argue that joining M4GG is the only way to practice good governance. But we do believe that refusing to join undermines the spirit of transparency. Leadership is about building trust not just within one’s own constituency, but also in standing with others who are willing to be held accountable to the same standards.",
      "Lipa has long been a leader in Batangas, shaping culture, economy, and politics in the region. To remain absent from a national reform movement feels like a missed opportunity. Citizens deserve a mayor who not only promises accountability but also embraces every avenue to strengthen it.",
      "The true test of leadership is accountability—not in slogans or solitary efforts, but in the courage to join hands with others who fight the same battle. Lipa deserves nothing less.",
    ].map((text) => ({ type: "p" as const, text })),
  },
  {
    slug: "the-real-cost-of-road-widening-in-batangas",
    section: "opinion",
    group: "internal",
    title: "The Real Cost of Road Widening in Batangas",
    excerpt:
      "Carlos Dela Cruz questions whether widening roads is truly solving traffic or simply encouraging more cars on the streets. He argues for long-term investments in public transport and su ...",
    date: SEP25,
    image: "/img/opinion/l1.webp",
  },
  {
    slug: "are-students-burning-out-faster-than-ever",
    section: "opinion",
    group: "internal",
    title: "Are Students Burning Out Faster Than Ever?",
    excerpt:
      "Ivy Mendoza reflects on the rising culture of academic competition, part-time jobs, and social media pressures. She calls for schools and families to rethink how much stress students are c ...",
    date: SEP25,
    image: "/img/opinion/l2.webp",
  },
  {
    slug: "has-barako-coffee-lost-its-soul",
    section: "opinion",
    group: "internal",
    title: "Has Barako Coffee Lost Its Soul?",
    excerpt:
      "Ramon explores how Batangas’ iconic coffee is increasingly marketed as a trendy commodity. He argues that commercial success is welcome, but it should not erase the heritage and pride ...",
    date: SEP25,
    image: "/img/opinion/l3.webp",
  },
  {
    slug: "youth-leadership-beyond-the-stage",
    section: "opinion",
    group: "internal",
    title: "Youth Leadership Beyond the Stage",
    excerpt:
      "Angela Reyes writes about how student leaders must go beyond organizing events and photo ops. She insists true leadership is shown in advocacy, persistence, and the courage to challe ...",
    date: SEP25,
    image: "/img/opinion/l4.webp",
  },
  {
    slug: "why-transparency-is-more-than-a-buzzword",
    section: "opinion",
    group: "internal",
    title: "Why Transparency Is More Than a Buzzword",
    excerpt:
      "Victor Ramos warns against politicians who use “transparency” as a slogan without follow-through. He urges citizens to measure leaders not by speeches but by consistent, verifiable action.",
    date: SEP25,
    image: "/img/opinion/l5.webp",
  },
  {
    slug: "what-we-miss-when-we-rush-through-lipa",
    section: "opinion",
    group: "internal",
    title: "What We Miss When We Rush Through Lipa",
    excerpt:
      "Loren Javier captures the overlooked moments of city life—vendors setting up at dawn, students biking to class, neighbors chatting in sari-sari stores—and reminds readers that true progress sho ...",
    date: SEP25,
    image: "/img/opinion/l6.webp",
  },
];

/* ─────────────────────────────── DEVCOMM ─────────────────────────────── */
const devcomm: Article[] = [
  {
    slug: "reviving-lipas-heritage-streets",
    section: "devcomm",
    tag: "Public Opinion",
    title: "Reviving Lipa’s Heritage Streets: A Walk Through Time",
    excerpt:
      "Lipa City’s downtown district is undergoing a quiet revival as local groups and city officials push to restore historic streets once bustling with commerce and culture. Old ancestral houses and Spanish-era structures are being repurposed into cafés, bookstores, and art spaces. Residents and heritage advocates say the effort is more than just preservation—it’s about reconnecting the younger generation with the city’s roots. The project highlights both the challenges of urban modernization and the pride of keeping histo ...",
    date: SEP25,
    image: "/img/devcomm/main.webp",
  },
  {
    slug: "coffee-and-culture-lipas-barako-identity",
    section: "devcomm",
    title: "Coffee and Culture: Why Lipa’s Barako Identity Still Matters",
    excerpt:
      "A feature on how Lipa’s iconic barako coffee continues to shape local culture, from family farms to modern cafés. The story explores how younger entr ...",
    date: SEP25,
    image: "/img/devcomm/s1.webp",
  },
  {
    slug: "the-rise-of-student-led-startups-in-lipa",
    section: "devcomm",
    title: "The Rise of Student-Led Startups in Lipa: From Campus Ideas to City Enterprises",
    excerpt:
      "An inside look at how university students in Lipa are turning school projects into real businesses. From small tech ventures to food carts, young entreprene ...",
    date: SEP25,
    image: "/img/devcomm/s2.webp",
  },
  {
    slug: "batangas-coastlines-under-threat",
    section: "devcomm",
    title: "Batangas Coastlines Under Threat: Students Join the Call for Action",
    excerpt:
      "A developmental communication feature exploring how student organizations from different universities are taking part in coastal clean-ups and marine con ...",
    date: SEP25,
    image: "/img/devcomm/s3.webp",
  },
  {
    slug: "bridging-the-digital-divide-in-rural-batangas",
    section: "devcomm",
    title: "Bridging the Digital Divide in Rural Batangas: Expanding Access, Empowering Youth",
    excerpt:
      "This piece focuses on efforts to expand internet access in remote Batangas barangays. Through interviews with local teachers and NGOs, it highlig ...",
    date: SEP25,
    image: "/img/devcomm/s4.webp",
  },
  {
    slug: "inside-lipas-night-market",
    section: "devcomm",
    group: "internal",
    title: "Inside Lipa’s Night Market: A Taste of Local Life",
    excerpt:
      "Every weekend, Lipa’s night market comes alive with food stalls, thrift shops, and live music that draw in families and students alike. Beyond the ...",
    date: SEP25,
    image: "/img/devcomm/i1.webp",
  },
  {
    slug: "how-lipa-students-balance-work-and-study",
    section: "devcomm",
    group: "internal",
    title: "How Lipa Students Balance Work and Study",
    excerpt:
      "With tuition and daily expenses rising, more UB and nearby college students are juggling part-time jobs while pursuing their studies. This feature e ...",
    date: SEP25,
    image: "/img/devcomm/i2.webp",
  },
  {
    slug: "the-quiet-growth-of-bike-commuting-in-lipa",
    section: "devcomm",
    group: "internal",
    title: "The Quiet Growth of Bike Commuting in Lipa",
    excerpt:
      "More residents are turning to bicycles to avoid traffic jams and save on transportation costs. This story looks at how bike-friendly initiativ ...",
    date: SEP25,
    image: "/img/devcomm/i3.webp",
  },
  {
    slug: "batangas-farmers-embrace-organic-agriculture",
    section: "devcomm",
    group: "internal",
    title: "Batangas Farmers Embrace Organic Agriculture",
    excerpt:
      "Across Batangas, small-scale farmers are shifting toward organic farming methods to meet the demand for healthier food and sustainable practices. The ...",
    date: SEP25,
    image: "/img/devcomm/i4.webp",
  },
  {
    slug: "batangueno-youth-take-the-lead-in-disaster-preparedness",
    section: "devcomm",
    group: "internal",
    title: "Batangueño Youth Take the Lead in Disaster Preparedness",
    excerpt:
      "From earthquake drills to volunteer brigades, youth organizations across Batangas are becoming vital partners in local disaster risk reduction ...",
    date: SEP25,
    image: "/img/devcomm/i5.webp",
  },
];

/* ─────────────────────────────── FEATURES ─────────────────────────────── */
const features: Article[] = [
  {
    slug: "why-lipas-mayor-remains-independent",
    section: "features",
    tag: "EXCLUSIVE INTERVIEW",
    title:
      "Why Lipa’s Mayor Remains Independent: A Conversation with Mayor Eric Africa on Good Governance and M4GG",
    pullQuote: "“I’d rather show transparency than just sign up for it.” – Mayor Eric Africa",
    excerpt:
      "While 59 city mayors across the Philippines—including well-known names like Pasig’s Vico Sotto—have joined Mayor Benjamin Magalong’s Mayors for Good Governance coalition, Lipa’s Mayor Eric Africa has chosen not to sign on.",
    date: SEP25,
    image: "/img/features/interview.webp",
    body: [
      {
        type: "p",
        text: "While 59 city mayors across the Philippines—including well-known names like Pasig’s Vico Sotto—have joined Mayor Benjamin Magalong’s Mayors for Good Governance coalition, Lipa’s Mayor Eric Africa has chosen not to sign on. His absence has drawn attention, raising questions about whether Lipa is distancing itself from a growing national movement for transparency. In this exclusive interview, Mayor Africa explains his stance, stressing that genuine accountability should be measured by consistent local action, not mere membership in a coalition.",
      },
      {
        type: "p",
        text: "He highlights his administration’s transparency programs, from publishing budget reports to engaging residents directly in consultations, while addressing criticisms that non-membership signals avoidance. Africa also shares the conditions under which Lipa might reconsider joining M4GG, framing his decision as a matter of independence and focus on results rather than labels.",
      },
    ],
  },
  {
    slug: "the-beating-heart-of-lipa-barako-coffee-tradition",
    section: "features",
    tag: "Public Opinion",
    title: "The Beating Heart of Lipa: Inside the Barako Coffee Tradition",
    excerpt:
      "Few drinks carry as much cultural weight as Batangas’ barako coffee, and in Lipa, it’s more than just a morning ritual—it’s identity. From small farms that still handpick robusta beans, to cafés reintroducing the younger generation to barako’s bold flavor, this feature takes readers deep into how coffee defines community, economy, and heritage. Farmers share the challenges of climate change and modernization, while students talk about rediscovering pride in something uniquely their own. More than a drink,  ...",
    date: SEP25,
    image: "/img/features/main.webp",
  },
  {
    slug: "tattoo-traditions-among-batangas-youth",
    section: "features",
    title: "From Stigma to Expression: Tattoo Traditions Among Batangas Youth",
    excerpt:
      "Once stigmatized, tattoos are gaining acceptance among young Batangueños who see body art as a way to honor heritage and identity.",
    date: SEP25,
    image: "/img/features/s1.webp",
  },
  {
    slug: "street-murals-turn-lipas-corners-into-galleries",
    section: "features",
    title: "Street Murals Turn Lipa’s Corners into Open-Air Galleries",
    excerpt:
      "Local artists are transforming blank walls into vibrant murals, turning neighborhoods into open-air galleries and inspiring community pride.",
    date: SEP25,
    image: "/img/features/s2.webp",
  },
  {
    slug: "the-timeless-spirit-of-batangueno-fiestas",
    section: "features",
    title: "Faith, Food, and Fun: The Timeless Spirit of Batangueño Fiestas",
    excerpt:
      "From lechon to street dancing, fiestas remain central to Batangas life, blending faith, food, and fun in one unforgettable celebration.",
    date: SEP25,
    image: "/img/features/s3.webp",
  },
  {
    slug: "tricycle-diaries-stories-from-lipas-roadside-heroes",
    section: "features",
    title: "Tricycle Diaries: Stories from Lipa’s Roadside Heroes",
    excerpt:
      "Tricycle drivers in Lipa share their candid stories, from funny passenger encounters to struggles with rising fuel costs.",
    date: SEP25,
    image: "/img/features/s4.webp",
  },
  {
    slug: "reviving-folk-dances-subli-and-tradition",
    section: "features",
    group: "internal",
    title: "Reviving Folk Dances: Subli and Tradition in Batangas",
    excerpt:
      "Folk groups are reviving dances like the Subli, bringing them into schools and community events. The movement not only entertains but also rec ...",
    date: SEP25,
    image: "/img/features/i1.webp",
  },
  {
    slug: "beyond-bulalo-exploring-batangas-hidden-dishes",
    section: "features",
    group: "internal",
    title: "Beyond Bulalo: Exploring Batangas’ Hidden Dishes",
    excerpt:
      "A look at lesser-known Batangueño dishes such as adobo sa dilaw and sinaing na tulingan, and how local chefs are keeping them alive in mode ...",
    date: SEP25,
    image: "/img/features/i2.webp",
  },
  {
    slug: "finding-a-voice-lipas-rising-indie-music-scene",
    section: "features",
    group: "internal",
    title: "Finding a Voice: Lipa’s Rising Indie Music Scene",
    excerpt:
      "From coffee shop gigs to campus festivals, indie bands are finding audiences in Lipa. Their music blends local dialects, rock, and folk influences.",
    date: SEP25,
    image: "/img/features/i3.webp",
  },
  {
    slug: "mount-carmel-shrine-the-spiritual-heart-of-lipa",
    section: "features",
    group: "internal",
    title: "Mount Carmel Shrine: The Spiritual Heart of Lipa",
    excerpt:
      "The Minor Basilica of Mount Carmel remains a spiritual anchor in Lipa, drawing both the devout and the curious to its rich history and ongoi...",
    date: SEP25,
    image: "/img/features/i4.webp",
  },
  {
    slug: "handmade-with-pride-batangas-artisans",
    section: "features",
    group: "internal",
    title: "Handmade with Pride: Batangas Artisans in the Modern Age",
    excerpt:
      "From woven bags to pottery, Batangas artisans are finding new markets online, balancing tradition with modern design to keep local crafts thriving.",
    date: SEP25,
    image: "/img/features/i5.webp",
  },
];

/* ─────────────────────────────── LITERARY ─────────────────────────────── */
const literary: Article[] = [
  {
    slug: "echoes-in-the-hallway",
    section: "literary",
    tag: "Public Opinion",
    title: "Echoes in the Hallway by Andrea Lopez",
    excerpt:
      "This featured poem paints a haunting yet tender picture of empty classrooms after dismissal. Through vivid imagery of fading footsteps, chalk dust floating in the air, and lockers closing like whispers, it reflects on the unseen stories that linger within school walls. The poet captures the fleeting passage of time and the quiet solitude that students often overlook, transforming an ordinary moment into a meditation on memory and presence.",
    date: SEP25,
    image: "/img/literary/main.webp",
  },
  {
    slug: "the-last-seat-on-the-jeep",
    section: "literary",
    title: "The Last Seat on the Jeep by Mark Santiago",
    excerpt:
      "A slice-of-life short story about a student’s late-night commute in Lipa, exploring themes of safety, trust, and the fleeting connections made with strangers.",
    date: SEP25,
    image: "/img/literary/s1.webp",
  },
  {
    slug: "notes-from-a-dorm-room-window",
    section: "literary",
    title: "Notes from a Dorm Room Window by Carla Ramirez",
    excerpt:
      "A personal narrative essay that meditates on solitude, belonging, and the lessons learned from watching campus life unfold outside one’s window.",
    date: SEP25,
    image: "/img/literary/s2.webp",
  },
  {
    slug: "one-more-bell",
    section: "literary",
    title: "One More Bell by John David Cruz",
    excerpt:
      "A 300-word flash fiction piece centered on a graduating senior hearing the school bell for the final time, blending nostalgia with anticipation for the fu ...",
    date: SEP25,
    image: "/img/literary/s3.webp",
  },
  {
    slug: "barako-dreams",
    section: "literary",
    title: "Barako Dreams by Sofia Mendoza",
    excerpt:
      "A lyrical poem celebrating Batangas’ coffee culture, told through the voice of a student finding comfort, ambition, and identity in every cup of kapeng barako.",
    date: SEP25,
    image: "/img/literary/s4.webp",
  },
  {
    slug: "midnight-library",
    section: "literary",
    group: "internal",
    title: "Midnight Library by Hannah Cruz",
    excerpt:
      "A contemplative poem about the silence of UB Lipa’s library after hours, where books seem alive with unspoken stories. The poet draws parallels be ...",
    date: SEP25,
    image: "/img/literary/i1.webp",
  },
  {
    slug: "the-umbrella-left-behind",
    section: "literary",
    group: "internal",
    title: "The Umbrella Left Behind by Miguel Torres",
    excerpt:
      "This short story follows a student who discovers a forgotten umbrella in a classroom, unraveling a series of small mysteries about its owner. I ...",
    date: SEP25,
    image: "/img/literary/i2.webp",
  },
  {
    slug: "on-failing-gracefully",
    section: "literary",
    group: "internal",
    title: "On Failing Gracefully by Patricia Gomez",
    excerpt:
      "A reflective essay that tackles the lessons learned from academic setbacks, turning failures into opportunities for growth. The writer connects personal e ...",
    date: SEP25,
    image: "/img/literary/i3.webp",
  },
  {
    slug: "paper-boat",
    section: "literary",
    group: "internal",
    title: "Paper Boat by Angelo Perez",
    excerpt:
      "A flash fiction piece about a child floating a paper boat down a flooded street, symbolizing hope in uncertain times. Despite its brevity, it delive ...",
    date: SEP25,
    image: "/img/literary/i4.webp",
  },
  {
    slug: "morning-bell",
    section: "literary",
    group: "internal",
    title: "Morning Bell by Erika Santos",
    excerpt:
      "A rhythmic poem that captures the rush of campus mornings, from the hurried footsteps in hallways to the ringing of the school bell. It celebrates bo ...",
    date: SEP25,
    image: "/img/literary/i5.webp",
  },
];

export const ARTICLES: Article[] = [...news, ...sports, ...opinion, ...devcomm, ...features, ...literary];

export function bySection(section: SectionKey) {
  return ARTICLES.filter((a) => a.section === section);
}

export function getArticle(section: SectionKey, slug: string) {
  return ARTICLES.find((a) => a.section === section && a.slug === slug);
}

export function get(section: SectionKey, slug: string): Article {
  const a = getArticle(section, slug);
  if (!a) throw new Error(`Missing article ${section}/${slug}`);
  return a;
}

export function articleHref(a: Pick<Article, "section" | "slug">) {
  return `/${a.section}/${a.slug}`;
}

/** Card excerpts are truncated in the design ("… Read More"). For article views
 *  without a full body, fall back to the complete sentences of the excerpt. */
export function excerptToBody(excerpt: string): Block[] {
  const cut = excerpt.replace(/\s*\.\.\.\s*$/, "").trim();
  const truncated = cut !== excerpt.trim();
  if (!truncated) return [{ type: "p", text: cut }];
  const lastStop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("."));
  const text = lastStop > 40 ? cut.slice(0, lastStop + 1) : `${cut}…`;
  return [{ type: "p", text }];
}

/* ─────────────────────────────── GRAPHICS ─────────────────────────────── */
export type GraphicKind = "cartoons" | "comics" | "photo-journals";

export type Graphic = {
  id: string; // e.g. "2025-1"
  kind: GraphicKind;
  year: number;
  index: number;
  src: string;
  title?: string;
  description?: string;
  artist?: string;
  date?: string;
};

export const GRAPHIC_KINDS: { kind: GraphicKind; label: string; singular: string; href: string; dir: string }[] = [
  { kind: "cartoons", label: "Cartoons", singular: "cartoons", href: "/graphics", dir: "cartoons" },
  { kind: "comics", label: "Comics", singular: "comics", href: "/graphics/comics", dir: "comics" },
  { kind: "photo-journals", label: "Photo Journals", singular: "photo journals", href: "/graphics/photo-journals", dir: "photos" },
];

export const GRAPHIC_YEARS = [2025, 2024] as const;

export const GRAPHICS: Graphic[] = GRAPHIC_KINDS.flatMap(({ kind, dir }) =>
  GRAPHIC_YEARS.flatMap((year) =>
    Array.from({ length: 7 }, (_, i) => ({
      id: `${year}-${i + 1}`,
      kind,
      year,
      index: i + 1,
      src: `/img/graphics/${dir}/${year === 2025 ? "a" : "b"}${i + 1}.webp`,
    })),
  ),
).map((g) =>
  g.kind === "cartoons" && g.id === "2025-1"
    ? {
        ...g,
        title: "The Weight of Convictions",
        description:
          "This political cartoon portrays former senator Ejercito “Jinggoy” Estrada Jr. burdened by the multiple cases and penalties tied to the Napoles-related pork barrel scam. The image highlights the suspensions, fines, and bribery convictions he faces while attempting to maintain credibility, underscoring the heavy weight of corruption charges on his political career.",
        artist: "Ramon Villaverde",
        date: "September 27, 2025",
      }
    : g,
);

export function graphicsOf(kind: GraphicKind, year?: number) {
  return GRAPHICS.filter((g) => g.kind === kind && (year === undefined || g.year === year));
}

export function kindMeta(kind: GraphicKind) {
  return GRAPHIC_KINDS.find((k) => k.kind === kind)!;
}

export function graphicHref(g: Pick<Graphic, "kind" | "id">) {
  return `/graphics/${g.kind}/${g.id}`;
}
