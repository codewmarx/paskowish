import { useEffect } from "react";
import LegalShell from "@/components/layout/LegalShell";

const sections = [
  {
    heading: "Wishes are public by design",
    paragraphs: [
      "Every wish posted on PaskoWish appears on the public wall and can be opened by anyone with its link. Secret mode hides who sent a wish behind a codename, and your real name is never asked for or stored in that mode, but the wish itself is still public.",
      "Please do not put real names, addresses, phone numbers, or other private details inside a message, wishlist item, or any other content you post, in either mode.",
    ],
  },
  {
    heading: "Information you send us",
    bullets: [
      "Recipient name, and for Open wishes, the sender name you sign with.",
      "Your message, optional wishlist item (name, price note, and link), theme choice, and Secret/Open mode.",
      "Your song choice, stored only as a provider and ID (for example, a YouTube, Spotify, or iTunes track ID) so the card can show and play it.",
    ],
    paragraphs: [
      "Because there are no accounts, we cannot tie a wish back to an identity beyond what you choose to include in it.",
    ],
  },
  {
    heading: "Stored on your device",
    paragraphs: [
      "PaskoWish keeps small amounts of data in your browser so the app works between visits. This includes your unfinished draft, the first-visit notice flag, and temporary song-search cache and rate-limit counters. Clearing your browser storage removes this data from your device.",
    ],
  },
  {
    heading: "Services that process requests",
    bullets: [
      "Supabase hosts the database where posted wishes are stored.",
      "Vercel hosts this website and proxies Apple Music search requests so they work reliably.",
      "When you search for or open a song preview, requests may go to Apple's iTunes services, its preview CDN, or YouTube. Those services receive the usual request details, such as IP address and browser information, under their own policies.",
    ],
  },
  {
    heading: "Cookies and tracking",
    paragraphs: [
      "This version of PaskoWish does not use advertising cookies or analytics trackers. Browser storage (localStorage and sessionStorage) is used only for the draft and app preferences described above.",
    ],
  },
  {
    heading: "Keeping and removing data",
    paragraphs: [
      "Posted wishes stay on the wall because there is no account system to edit or delete them with. If a wish contains private information about you and you want it reviewed, email garado602@gmail.com and we will do our best to help.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "If how PaskoWish handles data changes, this page will be updated with a new date. Continued use of the site after an update means you accept the updated policy.",
    ],
  },
];

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = "Privacy Policy · PaskoWish";
  }, []);

  return (
    <LegalShell
      title="Privacy Policy"
      updated="December 22, 2026"
      intro="PaskoWish lets you send public Christmas wishes without an account. This page explains, in plain language, what is stored when you use it and what stays on your own device."
      sections={sections}
    />
  );
}
