// Copy for /guide/stations and its game recipes. Setting names match the
// Stations editor in the app (stations_editor.dart), so organisers can find
// each one by the label they see on screen.

export const DATE_MODIFIED = "2026-12-13";

const SHOTS = "/images/screenshots";

export const shots = {
  editor: {
    src: `${SHOTS}/stations_editor.webp`,
    alt: "The Edit format screen in dgputt with Stations format, Format name, Distances and Win condition",
    caption: "The Stations editor",
  },
  createEvent: {
    src: `${SHOTS}/stations_create_event.webp`,
    alt: "Step 5, Stations setup, in Create Event with Select a stations format, Edit and View",
    caption: "Stations setup in Create Event",
  },
  station: {
    src: `${SHOTS}/stations_station.webp`,
    alt: "An open station in the Stations editor with label, putts per station, distance, points per hit and scoring",
    caption: "One station, opened",
  },
  winConditions: {
    src: `${SHOTS}/stations_win_conditions.webp`,
    alt: "The Win condition menu with Score, Target score, Survival, Time and Gauntlet",
    caption: "The five win conditions",
  },
} satisfies Record<string, Shot>;

export interface Shot {
  src: string;
  alt: string;
  caption: string;
}

export interface Setting {
  label: string;
  value: string;
}

export interface WinCondition {
  name: string;
  headline: string;
  text: string;
  options: Setting[];
}

export const quickFacts = [
  { value: "1-36", label: "stations" },
  { value: "1-10", label: "putts per station" },
  { value: "5", label: "win conditions" },
];

export const openSteps = [
  "Open your league and tap + to create an event.",
  "Fill in When and What, then pick Stations as the Game format under Format & Type.",
  "At Stations setup, pick a saved format from Select a stations format, or tap Edit to build one.",
  "In Edit format, give the format a name, set the distances, pick a win condition and build the stations.",
  "Tap Apply format to Event. Save as template keeps a copy for next time.",
];

export const stationSettings: Setting[] = [
  {
    label: "Distances",
    value:
      "Not set, Standard or Custom. Standard picks from the app's distance list (4 to 15 m, 13 to 50 ft) and every player sees it in their own unit. Custom lets you type any number in metres or feet, and everyone sees exactly that.",
  },
  {
    label: "Stations",
    value: "Add 1 to 36 stations. They're named S1, S2 and so on, in the order they're played.",
  },
  {
    label: "Putts per station",
    value: "1 to 10 putts at each station.",
  },
  {
    label: "Points per hit",
    value: "What each make is worth at that station. Use the distance in metres to reward the long ones, or 0 for a warm-up station.",
  },
  {
    label: "Station label",
    value: "A short name that describes the station, such as Left hand or Behind the tree.",
  },
  {
    label: "Tags",
    value: "Describe the station: ChampCap, Downhill, Elevated, Marksman, Obstacle, or a tag you add yourself.",
  },
];

export const scoringSettings: Setting[] = [
  {
    label: "Fixed",
    value: "Every make is worth the station's points per hit.",
  },
  {
    label: "Escalating",
    value: "The Nth make is worth N times the points per hit. With 1 point per hit, 1, 2, 3 and 4 makes score 1, 3, 6 and 10 points.",
  },
  {
    label: "Bonuses",
    value: "With fixed scoring only. Made the first putt or Made the last putt adds 1 to 10 points. Made every putt adds 5 to 50 points.",
  },
];

export const winConditions: WinCondition[] = [
  {
    name: "Score",
    headline: "Most points wins",
    text: "Play every station once, the group together. Highest score wins. The most flexible condition: most dgputt games start here.",
    options: [
      {
        label: "Station order",
        value: "In order: every station once, S1 to the last. By makes: each player on their own, and the makes in an attempt pick the next station, from S1 for none made to the last station for all made.",
      },
      {
        label: "Attempts",
        value: "By makes only: 5 to 50 attempts per player (20 by default). Set up JYLY fills in the JYLY stations for you.",
      },
      {
        label: "Time limit",
        value: "In order only: one clock of 30 s to 15 min per player. The stations repeat from S1 until the time runs out. Bonuses don't apply.",
      },
      {
        label: "Settle equal score on time",
        value: "Rounds are timed, and an equal score goes to the lower time.",
      },
    ],
  },
  {
    name: "Target score",
    headline: "First to the target",
    text: "Play the stations in order, starting again at S1 after the last one. When anyone reaches the target, the round ends on that station for everyone. Fewest stations to the target wins; ties go to the higher score.",
    options: [
      { label: "Target score", value: "1 to 999 points." },
      {
        label: "Exact score",
        value: "The target has to be hit exactly. Close to it, a station's putts drop to what can still reach it, and going past it scores 0.",
      },
      { label: "Max laps", value: "1 to 10, 20, or No limit." },
    ],
  },
  {
    name: "Survival",
    headline: "Last one standing",
    text: "Every miss costs a life. Out of lives and you're out after that station. Stations repeat until one player is left. Whoever stays in longest ranks higher. One point per hit; station points and bonuses don't apply.",
    options: [
      {
        label: "Lives as",
        value: "Word: every miss is a letter of HORSE, or your own word of up to 10 letters. Lives: 1 to 10 lives.",
      },
      {
        label: "Putting",
        value: "Fixed putts: the station's putts, once each. Make every putt: keep putting until all the station's putts are made. Lose missed putts: one station, start with one putt per life, and the putts you miss are gone.",
      },
      {
        label: "Increasing distance",
        value: "One station, S1, that steps back one standard distance (1 m or 3 ft) every time it's played.",
      },
      { label: "Max laps", value: "1 to 10, 20, or No limit." },
    ],
  },
  {
    name: "Time",
    headline: "Beat the clock",
    text: "Every station once, against the clock. Press Start, putt, enter the hits. Lowest time plus the penalty for missed putts wins. Station points and bonuses don't apply.",
    options: [
      {
        label: "Clock",
        value: "Per station: a clock for each station. Continuous: one clock for the whole round, with one player playing every station in one go.",
      },
      { label: "Penalty per missed putt", value: "0 to 30 seconds." },
    ],
  },
  {
    name: "Gauntlet",
    headline: "Fewest putts wins",
    text: "Clear the stations in order, each player on their own, so a group putts from different stations. Make all the putts at a station (or the makes to advance) to move on. Fewest putts to finish wins.",
    options: [
      {
        label: "Ladder",
        value: "Set the first and last distance instead of each station. You get one station per distance in between.",
      },
      {
        label: "Route",
        value: "One way: clear S1 to the last station. There and back: up to the last station and back down to S1.",
      },
      {
        label: "After a miss",
        value: "Try again: stay put. Back one on a full miss: none made sends you back one station. Back to start: none made sends you back to S1.",
      },
      { label: "Makes to advance", value: "All, or a set number of makes that clears a station." },
      { label: "Max attempts", value: "10 to 100 attempts (50 by default). Not through by then, and you're ranked by how far you got." },
    ],
  },
];

export interface StationRow {
  station: string;
  distance: string;
  putts: string;
  points: string;
}

export interface Recipe {
  slug: string;
  name: string;
  /** The game as it's played in the app's Putt tab. */
  inTheApp: string;
  /** Needs a subscription to play in the app. Stations events don't. */
  premiumGame?: boolean;
  winCondition: string;
  summary: string;
  settings: Setting[];
  stations: StationRow[];
  stationsNote?: string;
  plays: string[];
  differences: string[];
  screenshot?: Shot;
  related?: { href: string; label: string };
}

const SAME_DISTANCE = "Your pick, e.g. 7 m";

export const recipes: Recipe[] = [
  {
    slug: "stormputt",
    name: "StormPutt",
    inTheApp:
      "Six stations from 5 to 10 m, six putts at each: 36 putts that cover your whole circle.",
    winCondition: "Score",
    summary: "Six distances, six putts each. Add bonuses to make it your own.",
    settings: [
      { label: "Win condition", value: "Score" },
      { label: "Station order", value: "In order" },
      { label: "Distances", value: "Standard" },
      { label: "Scoring", value: "Fixed" },
    ],
    stations: [5, 6, 7, 8, 9, 10].map((m, i) => ({
      station: `S${i + 1}`,
      distance: `${m} m`,
      putts: "6",
      points: "1",
    })),
    stationsNote: "For StormPutt 18, use 3 putts per station.",
    plays: [
      "The group plays S1 together, then steps back one metre at each station.",
      "Highest score wins, just like the StormPutt format.",
    ],
    differences: [
      "For a plain StormPutt night, pick the StormPutt format instead: it's set up for you. Build it in Stations when you want to change something, such as Made every putt as a 5 point bonus, or points per hit equal to the distance.",
    ],
    screenshot: {
      src: `${SHOTS}/stations_stormputt.webp`,
      alt: "The Stations editor with six stations from 5 m to 10 m, 6 putts each, and 36 total putts",
      caption: "Six stations, 5 to 10 m",
    },
  },
  {
    slug: "twenty",
    name: "Twenty",
    inTheApp: "Four rounds of five putts from one distance you choose.",
    winCondition: "Score",
    summary: "20 putts from one distance. A quick warm-up event.",
    settings: [
      { label: "Win condition", value: "Score" },
      { label: "Station order", value: "In order" },
      { label: "Distances", value: "Standard or Custom" },
      { label: "Scoring", value: "Fixed" },
    ],
    stations: [1, 2, 3, 4].map((n) => ({
      station: `S${n}`,
      distance: SAME_DISTANCE,
      putts: "5",
      points: "1",
    })),
    stationsNote: "Every station has the same distance.",
    plays: [
      "Four sets of five from the same spot. Highest score wins.",
      "Short enough to run before the main event of the night.",
    ],
    differences: [
      "Everyone plays the distance you set. In the app, each player picks their own.",
    ],
    screenshot: {
      src: `${SHOTS}/stations_twenty.webp`,
      alt: "The Stations editor with 4 stations, all at 7 m with 5 putts, and 20 total putts",
      caption: "Four stations at the same distance",
    },
  },
  {
    slug: "fifty",
    name: "Fifty",
    inTheApp: "Ten rounds of five putts from one distance you choose.",
    winCondition: "Score",
    summary: "50 putts from one distance. Who stays consistent longest?",
    settings: [
      { label: "Win condition", value: "Score" },
      { label: "Station order", value: "In order" },
      { label: "Distances", value: "Standard or Custom" },
      { label: "Scoring", value: "Fixed" },
    ],
    stations: Array.from({ length: 10 }, (_, i) => ({
      station: `S${i + 1}`,
      distance: SAME_DISTANCE,
      putts: "5",
      points: "1",
    })),
    stationsNote: "Ten stations, all at the same distance.",
    plays: [
      "Ten sets of five from the same spot. Highest score wins.",
      "Try Escalating scoring to reward the full sets: five makes score 15 points instead of 5.",
    ],
    differences: [
      "Everyone plays the distance you set. In the app, each player picks their own.",
    ],
    screenshot: {
      src: `${SHOTS}/stations_fifty.webp`,
      alt: "The Stations editor with 10 stations, all at 7 m with 5 putts, and 50 total putts",
      caption: "Ten stations at the same distance",
    },
  },
  {
    slug: "jyly",
    name: "JYLY",
    inTheApp:
      "Five putts per round, 20 rounds. Your makes decide your next distance, and each make scores its distance in metres.",
    winCondition: "Score, by makes",
    summary: "The adaptive classic. One tap sets it up.",
    settings: [
      { label: "Win condition", value: "Score" },
      { label: "Station order", value: "By makes" },
      { label: "Set up JYLY", value: "Normal 5-10 m (or Long 10-15 m)" },
      { label: "Attempts", value: "20" },
    ],
    stations: [5, 6, 7, 8, 9, 10].map((m, i) => ({
      station: `S${i + 1}`,
      distance: `${m} m`,
      putts: "5",
      points: String(m),
    })),
    stationsNote: "Set up JYLY fills these in. Long uses 10 to 15 m, worth 10 to 15 points per hit.",
    plays: [
      "Everyone starts at the last station, 10 m. Make 0 and you go to 5 m, each make is one metre further, 5 makes is 10 m.",
      "Each player putts from their own distance, so a group can share a basket at different distances.",
      "Most points after 20 attempts wins. A perfect round is 1,000 points.",
    ],
    differences: [
      "Points stay in metres whatever unit the player uses, as in the app game.",
    ],
    related: { href: "/jyly", label: "Read the full JYLY rules" },
    screenshot: {
      src: `${SHOTS}/stations_jyly.webp`,
      alt: "The Stations editor set to By makes, with Set up JYLY Normal 5-10 m and Long 10-15 m, 5 putts per attempt and 20 attempts",
      caption: "JYLY set up with one tap",
    },
  },
  {
    slug: "froysa",
    name: "Frøysa",
    inTheApp: "Four distances, five putts at each, five laps: 100 putts.",
    winCondition: "Score",
    summary: "100 putts over four distances. A long, steady grind.",
    settings: [
      { label: "Win condition", value: "Score" },
      { label: "Station order", value: "In order" },
      { label: "Distances", value: "Standard" },
      { label: "Scoring", value: "Fixed" },
    ],
    stations: [
      { station: "S1, S5 ... S17", distance: "4 m", putts: "5", points: "1" },
      { station: "S2, S6 ... S18", distance: "5 m", putts: "5", points: "1" },
      { station: "S3, S7 ... S19", distance: "7 m", putts: "5", points: "1" },
      { station: "S4, S8 ... S20", distance: "8 m", putts: "5", points: "1" },
    ],
    stationsNote: "20 stations: the four distances in this order, five times. In feet: 13, 16, 23 and 26 ft.",
    plays: [
      "The group cycles through the four distances five times. Most makes out of 100 wins.",
      "Save it as a template once: 20 stations is a lot to build twice.",
    ],
    differences: ["Plays the same as the app game."],
    screenshot: {
      src: `${SHOTS}/stations_froysa.webp`,
      alt: "The Stations editor with 20 stations cycling 4, 5, 7 and 8 m, 5 putts each, and 100 total putts",
      caption: "20 stations cycling four distances",
    },
  },
  {
    slug: "hundred",
    name: "Hundred",
    inTheApp:
      "Keep putting from one distance until you hit exactly 100 makes. Close to 100, you only putt the makes you still need.",
    premiumGame: true,
    winCondition: "Target score",
    summary: "Race to exactly 100 makes from one distance.",
    settings: [
      { label: "Win condition", value: "Target score" },
      { label: "Target score", value: "100" },
      { label: "Exact score", value: "On" },
      { label: "Max laps", value: "No limit" },
      { label: "Distances", value: "Standard or Custom" },
    ],
    stations: [{ station: "S1", distance: SAME_DISTANCE, putts: "5", points: "1" }],
    stationsNote: "One station. It repeats until someone reaches 100.",
    plays: [
      "Players putt sets of five from the same spot and the makes add up.",
      "Close to 100, the set gets shorter. At 98 you putt only 2, so you finish on exactly 100.",
      "When the first player reaches 100, everyone finishes that set and the round ends. Fewest sets to 100 wins; ties go to the higher score.",
    ],
    differences: [
      "It's a race. In the app you always finish your 100; in a league, the round ends when the first player gets there.",
    ],
    screenshot: {
      src: `${SHOTS}/stations_hundred.webp`,
      alt: "The Target score settings with target 100, Max laps No limit, Exact score on and 1 station with 5 putts",
      caption: "Target score 100 with Exact score on",
    },
  },
  {
    slug: "cornhole",
    name: "Cornhole",
    inTheApp:
      "Two putts per set from the same basket. One make scores 1 point, two makes score 3. First to 11 wins.",
    winCondition: "Target score",
    summary: "Cornhole scoring for a whole group, not just two players.",
    settings: [
      { label: "Win condition", value: "Target score" },
      { label: "Target score", value: "11" },
      { label: "Exact score", value: "Off" },
      { label: "Max laps", value: "No limit" },
      { label: "Scoring", value: "Escalating" },
      { label: "Distances", value: "Standard or Custom" },
    ],
    stations: [{ station: "S1", distance: SAME_DISTANCE, putts: "2", points: "1" }],
    stationsNote:
      "One station that repeats. Escalating scoring makes the second make worth 2, so one make is 1 point and two makes are 3.",
    plays: [
      "Everyone putts sets of two from the same spot and the points add up.",
      "When the first player reaches 11, everyone finishes that set and the round ends. Fewest sets to 11 wins; ties go to the higher score.",
      "Any number of players can take part, so the whole group plays the same race at once.",
    ],
    differences: [
      "Cornhole has its own event format, built for one player against another. It has a scoreboard made for two, sets up who plays whom in Swiss or round robin matches, and supports win by 2. Use it when you want real head-to-head matches.",
      "In Stations there are no matches. Everyone races to 11 together, so you can run a Cornhole-style competition with three, ten or thirty players. There is no win by 2.",
    ],
    related: { href: "/guide#formats", label: "Read about the Cornhole event format" },
    screenshot: {
      src: `${SHOTS}/stations_cornhole.webp`,
      alt: "Station 1 opened in the Stations editor: 7 m, 2 putts, 1 point per hit and Escalating scoring, where makes are worth 1, 3, 6 and 10 points",
      caption: "Two putts a set, escalating scoring",
    },
  },
  {
    slug: "runsjo",
    name: "Runsjø",
    inTheApp:
      "A ladder of distances, up and back down, two putts at a time. Two makes moves you on, one make stays, none moves you back. Finish in under 100 putts.",
    premiumGame: true,
    winCondition: "Gauntlet",
    summary: "Climb the ladder and come back down in the fewest putts.",
    settings: [
      { label: "Win condition", value: "Gauntlet" },
      { label: "Ladder", value: "On: first distance 5 m, last distance 7 m (short) or 10 m (long)" },
      { label: "Putts per attempt", value: "2" },
      { label: "Route", value: "There and back" },
      { label: "After a miss", value: "Back one on a full miss" },
      { label: "Makes to advance", value: "All" },
      { label: "Max attempts", value: "50 (100 putts)" },
    ],
    stations: [5, 6, 7].map((m, i) => ({
      station: `S${i + 1}`,
      distance: `${m} m`,
      putts: "2",
      points: "-",
    })),
    stationsNote: "The ladder builds one station per distance, with the putts per attempt at each. The long ladder runs 5 to 10 m.",
    plays: [
      "Each player climbs on their own: both putts made moves you on, one made keeps you there, none sends you back one station.",
      "Clear the top, then work your way back down. Clearing S1 on the way down finishes.",
      "Fewest putts wins. Not finished after 50 attempts, and you're ranked by how far you got.",
    ],
    differences: ["Plays the same as the app game."],
    screenshot: {
      src: `${SHOTS}/stations_runsjo.webp`,
      alt: "The Gauntlet settings with Ladder on from 5 m to 10 m, 2 putts per attempt and the There and back route",
      caption: "Runsjø as a Gauntlet ladder",
    },
  },
  {
    slug: "survival",
    name: "Survival",
    inTheApp:
      "Start at 4 m with 2 or 3 lives and step back a metre after every make. Every miss costs a life. Classic putts one disc at a time; Rienk putts all your lives at once.",
    premiumGame: true,
    winCondition: "Survival",
    summary: "Step back after every make. Last one standing wins.",
    settings: [
      { label: "Win condition", value: "Survival" },
      { label: "Lives as", value: "Lives" },
      { label: "Lives", value: "2 or 3" },
      { label: "Putting", value: "Classic: Make every putt. Rienk: Lose missed putts" },
      { label: "Increasing distance", value: "On" },
      { label: "Max laps", value: "No limit" },
    ],
    stations: [{ station: "S1", distance: "4 m (start)", putts: "1", points: "-" }],
    stationsNote: "One station. It steps back 1 m (or 3 ft) each time it's played.",
    plays: [
      "Classic: putt until you make it, then step back. Every miss on the way costs a life.",
      "Rienk: putt one disc per life you have left. The ones you miss are gone at the next distance. Out of putts is out.",
      "The last player standing wins. Whoever stays in longest ranks higher; out at the same distance, more makes ranks higher.",
    ],
    differences: [
      "The app game ends at 15 m. In a league the distance keeps stepping back until one player is left.",
    ],
    screenshot: {
      src: `${SHOTS}/stations_survival.webp`,
      alt: "The Survival settings with 2 lives, Max laps No limit, Make every putt, Increasing distance on and Station 1 at 4 m with 1 putt",
      caption: "Classic Survival from 4 m",
    },
  },
  {
    slug: "streak",
    name: "Streak",
    inTheApp: "Pick a distance and make as many in a row as you can. The first miss ends it.",
    premiumGame: true,
    winCondition: "Survival",
    summary: "Most makes in a row from one distance.",
    settings: [
      { label: "Win condition", value: "Survival" },
      { label: "Lives as", value: "Lives" },
      { label: "Lives", value: "1" },
      { label: "Putting", value: "Fixed putts" },
      { label: "Increasing distance", value: "Off" },
      { label: "Max laps", value: "No limit" },
    ],
    stations: [{ station: "S1", distance: SAME_DISTANCE, putts: "1", points: "-" }],
    stationsNote: "One station with one putt. It repeats until one player is left.",
    plays: [
      "Everyone putts one disc per station. A miss is out.",
      "The longest streak wins. Give everyone 2 or 3 lives for a softer version.",
    ],
    differences: [
      "The group putts in turns, so a streak ends when the last rival misses, not only when you do.",
    ],
    screenshot: {
      src: `${SHOTS}/stations_streak.webp`,
      alt: "The Survival settings with 1 life, Max laps No limit, Fixed putts and Increasing distance off",
      caption: "Survival with one life",
    },
  },
  {
    slug: "shuffle",
    name: "Shuffle",
    inTheApp: "18 or 36 putts, each from a random distance, like a real round.",
    premiumGame: true,
    winCondition: "Score",
    summary: "Mixed distances in an order nobody can practise for.",
    settings: [
      { label: "Win condition", value: "Score" },
      { label: "Station order", value: "In order" },
      { label: "Distances", value: "Standard or Custom" },
      { label: "Scoring", value: "Fixed" },
    ],
    stations: [
      { station: "S1", distance: "8 m", putts: "1", points: "1" },
      { station: "S2", distance: "5 m", putts: "1", points: "1" },
      { station: "S3", distance: "10 m", putts: "1", points: "1" },
      { station: "S4", distance: "6 m", putts: "1", points: "1" },
      { station: "...", distance: "...", putts: "1", points: "1" },
    ],
    stationsNote: "18 or 36 stations with one putt each. Mix the distances yourself.",
    plays: [
      "One putt per station, every one from a new distance. Highest score wins.",
      "Change the order from week to week so nobody can learn it.",
    ],
    differences: [
      "Stations can't draw distances at random. You set the order, and every player gets the same one.",
    ],
    screenshot: {
      src: `${SHOTS}/stations_shuffle.webp`,
      alt: "The Stations editor with 18 stations at mixed distances of 8, 5, 10 and 6 m, 1 putt each, and 18 total putts",
      caption: "18 stations, one putt each, mixed distances",
    },
  },
];

export const notPossible = [
  { name: "Aim", why: "it marks where each putt lands on the basket" },
];
