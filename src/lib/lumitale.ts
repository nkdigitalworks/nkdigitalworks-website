/** Product overview refreshed from the current local LumiTale project. Development capabilities do not imply a public release. */
export const lumitale = {
  name: "LumiTale",
  tagline: "A story for every little world",
  intro:
    "LumiTale is a bedtime storytelling app for families with children aged about 3 to 9. A parent sets everything up and stays in control; the child gets a calm, magical story at the end of the day.",
  availability:
    "LumiTale is launching soon. This is a sneak peek at the current development project, not a public download release. Store availability will be announced when ready.",
} as const;

export type Feature = { title: string; copy: string };

export const lumitaleFeatures: Feature[] = [
  {
    title: "Child profiles, set up by you",
    copy: "Add a profile for each child with a display name, age and avatar, and set their story preferences. Children never need an account or a password.",
  },
  {
    title: "An illustrated story library",
    copy: "Stories are organised by theme — bedtime, adventure, animals, magical, space and learning — and open in a calm, full-screen reading mode.",
  },
  { title: "Reading, listening & read-along", copy: "The current project includes narration and read-along work, alongside language and narrator preferences. These experiences are being reviewed before release." },
  { title: "A calmer bedtime routine", copy: "Story timers, favourites and bedtime-routine tools are part of the current development project, helping families shape their own evening experience." },
];

export const lumitaleParentControl: string[] = [
  "The account belongs to the parent or guardian, verified by email.",
  "Child profiles live inside the parent's account; children do not sign in.",
  "Parents accept the Terms and Privacy Policy before using the app, and read how AI is used before creating a story.",
  "The parent can delete the account in the app, which removes the family's LumiTale records. A web deletion page is being prepared and is not available yet.",
];

export const lumitaleCreation: string[] = [
  "Stories are created from fixed choices only: the hero (one of your children or an invented hero), a theme and a length.",
  "There is no free-text prompt and no chat.",
  "Created stories can be kept in My Stories (up to ten at a time), removed or deleted.",
  "Story creation, narration and read-along experiences are being developed and reviewed before release. Availability depends on the release configuration.",
];

export const lumitaleSafety: string[] = [
  "When story creation is enabled, the AI service receives only an age range, the theme, the length and whether the hero is your child — never your child's name, exact age or any account details.",
  "Your child's name is added by LumiTale's own server after a story has been checked.",
  "Parents can report any story with a fixed reason from inside the app.",
  "There are no ads, no analytics and no sharing between families.",
];

export const lumitaleSupport = {
  email: "lumitale@nkdigitalworks.com",
  mailto: `mailto:lumitale@nkdigitalworks.com?subject=${encodeURIComponent("LumiTale support")}`,
} as const;
