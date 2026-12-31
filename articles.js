/*
  HIGH STAKES MEDIA — ARTICLE LIST
  ---------------------------------
  Every article you publish gets one entry here. The homepage reads this list
  and fills in "Latest", "Most Read" and the "Breaking" bar automatically.

  To add an article:
    1. Upload the article page (for example: vermilion-pavilion.html).
    2. Copy the example below, paste it inside the [ ] brackets, and fill it in.
    3. Put a comma between entries.

  Fields:
    title     Headline (required)
    url       The article's file name (required)
    date      "YYYY-MM-DD". Newest dates show first. Use the IN-GAME date
              (1 real day = 4 in-game days).
    section   Which section page it appears on. Use one of these exactly:
              "World", "Zenchou", "Business", "Conflicts", "Politics",
              "Investigations", "Opinion", "Life & Arts"
    also      Optional extra sections it also appears on, e.g. ["Politics"].
              The article's tag and "More from" still use "section".
    summary   One-sentence teaser
    author    Byline name
    image     Optional picture file, e.g. "images/pavilion.png"
    breaking  true = show it in the scrolling Breaking bar
    mostRead  Optional rank for Most Read (1 = top). Unranked articles fill in by date.
    lead      true = the big front-page story at the top (only one shows; newest wins)
    topStory  true = one of the three Top Stories under it (newest 3 show)
    exclusive true = shows a gold "Exclusive" label instead of the section name
    caption   Optional caption for the picture on the lead story
    quote     Opinion pieces only: a line to feature in the homepage Opinion box

  Example (copy everything between the { and }, including them):

  {
    title: "Inside the Night the Vermilion Pavilion Burned",
    url: "vermilion-pavilion.html",
    date: "2019-05-11",
    section: "Investigations",
    summary: "Three survivors break their silence on the duel that left the hall in ashes.",
    author: "Your Journalist",
    image: "",
    breaking: true,
    mostRead: 1,
    lead: true,
    exclusive: true
  },
*/

window.ARTICLES = [

  {
    title: "One Cannot Serve Two Masters: An Interview with Gou Chen",
    url: "kiseki-headmaster-interview-gou-chen.html",
    date: "2019-08-18",
    section: "Zenchou",
    also: ["Politics"],
    summary: "The Headmaster candidate says he would quit his city post to lead Kiseki.",
    author: "Crowe Vane",
    image: "images/headmaster-gou-chen.jpg",
    caption: "Gou Chen, photographed for High Stakes Media."
  },

  {
    title: "Zenchou’s Elite Series, Part Two: A Sit-Down with Mao of the Executive",
    url: "zenchous-elite-series-mao.html",
    date: "2019-08-18",
    section: "Zenchou",
    also: ["Politics"],
    summary: "The interview series continues with Mao, who speaks for the Executive on the Koyomi investigations, the Ito and protecting the city's mundane citizens.",
    author: "Cenon",
    image: "images/elite-mao.jpg",
    caption: "Mao, representative of the Executive."
  },

  {
    title: "An Interview with Everett Edelweiss",
    url: "kiseki-headmaster-interview-everett-edelweiss.html",
    date: "2019-08-16",
    section: "Zenchou",
    also: ["Politics"],
    summary: "With the race for Kiseki Academy's next Headmaster underway, Everett Edelweiss talks neutrality, hard decisions and the burden of leading.",
    author: "Crowe Vane",
    image: "images/kiseki-academy.jpg",
    caption: "Kiseki Academy, where the race for the next Headmaster is drawing attention."
  },

  {
    title: "Zenchou’s Elite Series, Part One: A Sit-Down with Roxana of Shindou Investigative",
    url: "zenchous-elite-series-roxana.html",
    date: "2019-07-11",
    section: "Zenchou",
    also: ["Politics"],
    summary: "In the first of a new interview series with the city's most prolific organizations, Shindou Investigative's Roxana Rodriguez answers High Stakes Media's questions... and leaves a few unanswered.",
    author: "Cenon",
    image: "images/elite-roxana-interview.jpg",
    caption: "Roxana of Shindou Investigative sits down with High Stakes Media’s Cenon."
  },

  {
    title: "The Kiseki Gala; Glitz, Glam and a Bar Brawl",
    url: "kiseki-gala-report.html",
    date: "2019-06-11",
    section: "Life & Arts",
    also: ["Zenchou"],
    summary: "Kiseki traded its postponed tournament for a night of glitz and glam: stunning entrances, a Devil on the dance floor... and, before it was over, a brawl at that very same bar.",
    author: "Kivriel",
    image: "images/gala-red-carpet.jpg",
    caption: "Guests and photographers line the red carpet at the Kiseki Gala.",
    lead: true
  },

  {
    title: "Kiseki Turns to Its Students: Ringbearers Call for Volunteers to Defend the Association",
    url: "kiseki-ringbearers-call-for-volunteers.html",
    date: "2019-06-03",
    section: "Zenchou",
    also: ["Politics"],
    summary: "With Lady Sadame out of sight, Kiseki's Ringbearers asked students to step up and defend the school. Many answered. Nobody could say where the Headmistress has gone.",
    author: "Kivriel",
    image: "images/kiseki-academy.jpg",
    caption: "Kiseki Academy, where the Ringbearers called on the student body to help defend the Association."
  },

  {
    title: "Nightlife Lives On: La Magnifique’s Happy Hour Brings Cheer to the City of Omens",
    url: "la-magnifique-happy-hour.html",
    date: "2019-06-03",
    section: "Life & Arts",
    also: ["Zenchou"],
    summary: "In a city known for strife and misfortune, La Magnifique's \"Happy Hour\" makes the case that Zenchou's nightlife is alive and well.",
    author: "Cenon",
    image: "images/la-magnifique-bar.jpg",
    caption: "Drinks are poured at La Magnifique during the club’s latest Happy Hour."
  },

  {
    title: "Who Holds the Projector? A Closer Look at Project Torukia and the Clan Some Are Calling Zenchou's \"Otherworld Illuminati\"",
    url: "projectors-guild-torukia.html",
    date: "2019-05-11",
    section: "Investigations",
    also: ["Zenchou", "Business"],
    summary: "The Projector's Guild now owns close to a third of Zenchou's business, and nobody can explain how. A sit-down with its Manager of Combat Operations raises more questions about Project Torukia, and the family behind it.",
    author: "Kivriel",
    image: "images/projectors-stock-climb.jpg",
    caption: "Years of uninterrupted growth for the Projector's Guild... until this April.",
    breaking: true,
    topStory: true
  },

  {
    title: "Residential Rampage: Tranquil Blades Member Bombs City Block Outside Shindou Investigative",
    url: "akiko-residential-rampage.html",
    date: "2019-05-05",
    section: "Conflicts",
    also: ["Zenchou", "Politics"],
    summary: "A woman known as Akiko of the Tranquil Blades set off a string of explosions near the Shindou Investigative building, wounding at least six people who were trying to get her victim to a doctor. Witnesses are now asking why she is walking free.",
    author: "Kivriel",
    image: "images/akiko-aftermath-aerial.jpg",
    caption: "Emergency crews comb through what remains of the block outside Shindou Investigative after Akiko's rampage.",
    breaking: true,
    topStory: true
  },

  {
    title: "Sanmittai Pledge Ongoing Aid as City Struggles to Respond",
    url: "sanmittai-relief-tournament-grounds.html",
    date: "2019-05-04",
    section: "Zenchou",
    also: ["Politics"],
    summary: "As the city struggles to answer for last week's outbreak, the Sternritter and Noragami have set up relief tents on the ruined tournament grounds, and say they intend to stay.",
    author: "Kivriel",
    image: "images/sanmittai-relief-sunset.jpg",
    caption: "The sun sets over what remains of the tournament grounds, one week after the outbreak.",
    topStory: true,
    breaking: true,
    lead: false
  }

];
