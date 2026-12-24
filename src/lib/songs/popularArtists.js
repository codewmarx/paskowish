import oliviaRodrigo from "@/assets/artists/olivia-rodrigo.webp";
import taylorSwift from "@/assets/artists/taylor-swift.webp";
import coldplay from "@/assets/artists/coldplay.webp";
import keshi from "@/assets/artists/keshi.webp";
import sabrinaCarpenter from "@/assets/artists/sabrina-carpenter.webp";
import danielCaesar from "@/assets/artists/daniel-caesar.webp";
import brunoMajor from "@/assets/artists/bruno-major.webp";
import billieEilish from "@/assets/artists/billie-eilish.webp";
import the1975 from "@/assets/artists/the-1975.webp";
import chaseAtlantic from "@/assets/artists/chase-atlantic.webp";
import joji from "@/assets/artists/joji.webp";
import arcticMonkeys from "@/assets/artists/arctic-monkeys.webp";
import theWeeknd from "@/assets/artists/the-weeknd.webp";
import clairo from "@/assets/artists/clairo.webp";
import laufey from "@/assets/artists/laufey.webp";
import sza from "@/assets/artists/sza.webp";
import brunoMars from "@/assets/artists/bruno-mars.webp";
import arianaGrande from "@/assets/artists/ariana-grande.webp";
import rihanna from "@/assets/artists/rihanna.webp";
import frankOcean from "@/assets/artists/frank-ocean.webp";
import halsey from "@/assets/artists/halsey.webp";
import conanGray from "@/assets/artists/conan-gray.webp";
import shawnMendes from "@/assets/artists/shawn-mendes.webp";
import lany from "@/assets/artists/lany.webp";
import drake from "@/assets/artists/drake.webp";
import adele from "@/assets/artists/adele.webp";
import edSheeran from "@/assets/artists/ed-sheeran.webp";
import harryStyles from "@/assets/artists/harry-styles.webp";
import justinBieber from "@/assets/artists/justin-bieber.webp";
import duaLipa from "@/assets/artists/dua-lipa.webp";
import bts from "@/assets/artists/bts.webp";
import cigarettesAfterSex from "@/assets/artists/cigarettes-after-sex.webp";
import gracieAbrams from "@/assets/artists/gracie-abrams.webp";
import niki from "@/assets/artists/niki.webp";
import benAndBen from "@/assets/artists/ben-and-ben.webp";
import justHush from "@/assets/artists/just-hush.webp";
import chrisBrown from "@/assets/artists/chris-brown.webp";

// Curated suggestions only; rendering these makes no API calls.
const POPULAR_ARTISTS = [
  { name: "Olivia Rodrigo", image: oliviaRodrigo },
  { name: "Taylor Swift", image: taylorSwift },
  { name: "Coldplay", image: coldplay },
  { name: "keshi", image: keshi },
  { name: "Sabrina Carpenter", image: sabrinaCarpenter },
  { name: "Daniel Caesar", image: danielCaesar },
  { name: "Bruno Major", image: brunoMajor },
  { name: "Billie Eilish", image: billieEilish },
  { name: "The 1975", image: the1975 },
  { name: "Chase Atlantic", image: chaseAtlantic },
  { name: "Joji", image: joji },
  { name: "Arctic Monkeys", image: arcticMonkeys },
  { name: "The Weeknd", image: theWeeknd },
  { name: "Clairo", image: clairo },
  { name: "Laufey", image: laufey },
  { name: "SZA", image: sza },
  { name: "Bruno Mars", image: brunoMars },
  { name: "Ariana Grande", image: arianaGrande },
  { name: "Rihanna", image: rihanna },
  { name: "Frank Ocean", image: frankOcean },
  { name: "Halsey", image: halsey },
  { name: "Conan Gray", image: conanGray },
  { name: "Shawn Mendes", image: shawnMendes },
  { name: "LANY", image: lany },
  { name: "Drake", image: drake },
  { name: "Adele", image: adele },
  { name: "Ed Sheeran", image: edSheeran },
  { name: "Harry Styles", image: harryStyles },
  { name: "Justin Bieber", image: justinBieber },
  { name: "Dua Lipa", image: duaLipa },
  { name: "BTS", image: bts },
  { name: "Cigarettes After Sex", image: cigarettesAfterSex },
  { name: "Gracie Abrams", image: gracieAbrams },
  { name: "NIKI", image: niki },
  { name: "Ben&Ben", image: benAndBen },
  { name: "Just Hush", image: justHush },
  { name: "Chris Brown", image: chrisBrown },
];

const SUGGESTION_COUNT = 12;

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function selectionKey(artists) {
  return artists.map((artist) => artist.name).sort().join("|");
}

// Pick a randomized lineup, avoiding the same set two appearances in a row.
export function pickPopularArtists(previousArtists = []) {
  const shuffled = shuffle(POPULAR_ARTISTS);
  const picked = shuffled.slice(0, SUGGESTION_COUNT);
  if (
    previousArtists.length > 0 &&
    selectionKey(picked) === selectionKey(previousArtists)
  ) {
    picked[picked.length - 1] = shuffled[SUGGESTION_COUNT];
  }
  return picked;
}
