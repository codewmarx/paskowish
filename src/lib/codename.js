// Secret mode codenames. Three standalone buckets: Tagalog, English, and Gen Z.
// A name is drawn from one bucket only and always gets a two-digit number.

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
  "Dasurv",
  "Delulu",
  "Eme",
  "Charot",
  "G na G",
  "Keribels",
  "Basta",
  "Yarn",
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
  "NPC",
  "Keri Lang",
  "Charing",
  "Chos",
  "Gigil",
  "Kaloka",
  "Bahala Na",
  "Ganap",
  "Chika",
  "Beshie",
  "Tara G",
  "Red Flag",
  "Green Flag",
  "The Ick",
  "Ghosted",
  "Touch Grass",
  "Brain Rot",
  "Yapping",
  "Cooked",
  "Receipts",
  "Very Demure",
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

const BUCKETS = [GENZ, ENGLISH, TAGALOG];

let lastCodename = null;

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export function generateCodename() {
  let codename;

  do {
    const name = pick(pick(BUCKETS));
    const number = String(Math.floor(Math.random() * 100)).padStart(2, "0");
    codename = `${name} #${number}`;
  } while (codename === lastCodename);

  lastCodename = codename;
  return codename;
}
