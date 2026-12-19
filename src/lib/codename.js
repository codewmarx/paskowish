// Secret mode codenames. Weighted buckets: Yearning 40%, English 30%,
// Gen Z + Tagalog Christmas 30%. A name is drawn from one bucket only
// and is shown as-is.

const TAGALOG = [
  "Simbang Gabi",
  "Noche Buena",
  "Handaan",
  "Pamasko",
  "Inaanak",
  "Ninang Duties",
  "Balikbayan",
  "Torotot",
  "Aguinaldo",
  "Kain Tayo",
];

const ENGLISH = [
  "Leftover Ham",
  "13th Month",
  "Christmas Bonus",
  "Extended Family",
  "Christmas Traffic",
  "Mall Sale",
  "Gift Receipt",
  "Regift",
  "Potluck",
  "Secret Santa",
];

const GENZ = [
  "Sana All",
  "Delulu",
  "Charot",
  "G na G",
  "Basta",
  "Edi Wow",
  "Aura",
  "Rizz",
  "Slay",
  "Pookie",
  "Main Character",
  "Side Quest",
  "Vibe Check",
  "Situationship",
  "Soft Launch",
  "Keri Lang",
  "Bahala Na",
  "Ganap",
  "Beshie",
  "Tara G",
  "Red Flag",
  "Green Flag",
  "Ghosted",
  "Touch Grass",
  "Brain Rot",
  "Yapping",
  "Cooked",
  "Lodi",
  "Astig",
  "Solid",
  "Pogi",
  "Tropa",
  "Pare",
  "Tol",
  "Ninong",
  "Tito",
  "Goat",
  "Clutch",
  "GG",
  "Carry",
  "Final Boss",
  "Buzzer Beater",
  "Airball",
  "Gym Bro",
  "Bulk Season",
  "Leg Day",
  "Locked In",
];

const YEARNING = [
  "Paradise",
  "Swim",
  "About You",
  "Forgotten",
  "Heaven and Back",
  "Baka Sakali",
  "Ikaw Pa Rin",
  "Balik Ka Na",
  "Uwi Ka Na",
  "Di Ko Masabi",
  "Alam Mo Na",
  "Di Pa Tayo",
  "Hanggang Sana",
  "Seen Zone",
  "Typing Na",
  "Huling Mensahe",
  "Hintayan",
  "Bakit Ikaw Pa",
  "Pasko Na Naman",
  "What If I Call",
  "Almost Us",
  "Unsent",
  "Last December",
];

const BUCKETS = [
  { names: YEARNING, weight: 0.4 },
  { names: ENGLISH, weight: 0.3 },
  { names: [...GENZ, ...TAGALOG], weight: 0.3 },
];

let lastCodename = null;

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function pickBucket() {
  let roll = Math.random();
  for (const bucket of BUCKETS) {
    if (roll < bucket.weight) return bucket.names;
    roll -= bucket.weight;
  }
  return BUCKETS.at(-1).names;
}

export function generateCodename() {
  let codename;

  do {
    codename = pick(pickBucket());
  } while (codename === lastCodename);

  lastCodename = codename;
  return codename;
}

export function stripCodenameNumber(name) {
  return typeof name === "string" ? name.replace(/ #\d{2}$/, "") : name;
}
