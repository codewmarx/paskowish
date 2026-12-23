import { useEffect } from "react";
import LegalShell from "@/components/layout/LegalShell";

const sections = [
  {
    heading: "The service",
    paragraphs: [
      "PaskoWish is a free site for creating, sealing, and sharing Christmas wishes. You can post a wish under a codename (Secret) or sign it with your name (Open), optionally attach one wishlist item and one song, and share the link or let the recipient find it on the public wall.",
    ],
  },
  {
    heading: "Everything you post is public",
    paragraphs: [
      "Every wish appears on the public wall and at its link, in both modes. Secret mode only hides your sender name; it does not make a wish private. Partial names, photos described in text, or details only the recipient would recognize can still identify people, so post accordingly.",
    ],
  },
  {
    heading: "No edits or deletes after posting",
    paragraphs: [
      "Because PaskoWish has no accounts or login, wishes cannot be edited or deleted after posting. Please double-check the recipient name, message, wishlist item, and song before you create a wish. If something private ends up in a posted wish, contact us at garado602@gmail.com and we will do our best to help.",
    ],
  },
  {
    heading: "Your responsibilities",
    bullets: [
      "Do not post unlawful, harassing, hateful, or spam content.",
      "Do not post private information about yourself or anyone else, such as addresses, phone numbers, or account details.",
      "Do not use PaskoWish to infringe anyone's rights. Song previews and embeds belong to their respective owners and services.",
      "You are responsible for how you share wish links and for any consequences of a wish being seen by people other than the intended recipient.",
    ],
  },
  {
    heading: "Songs and third-party services",
    paragraphs: [
      "Song search, link opening, and previews rely on third-party services, including Apple Music (iTunes), YouTube, and Spotify link resolution. Their availability, catalogs, and preview rules can change at any time, and a song that plays today may not play later. Wishlist links you add point to external sites that PaskoWish does not control.",
    ],
  },
  {
    heading: "Availability and liability",
    paragraphs: [
      "PaskoWish is provided as-is, without warranties of any kind. We work to keep the wall and wish links available during the season, but we cannot guarantee uninterrupted service, and we are not liable for wishes or links shared by users, third-party outages, or content posted by others, to the extent permitted by law.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "These terms may be updated as the service changes. The date at the top of this page shows the latest version, and continued use after an update means you accept the new terms.",
    ],
  },
];

export default function TermsOfService() {
  useEffect(() => {
    document.title = "Terms of Service · PaskoWish";
  }, []);

  return (
    <LegalShell
      title="Terms of Service"
      updated="December 22, 2026"
      intro="By creating or browsing a wish on PaskoWish, you agree to these terms. They are written in plain language to match how the service actually works."
      sections={sections}
    />
  );
}
