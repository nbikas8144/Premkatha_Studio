export type Category = "Wedding" | "Mehendi" | "Reception" | "Engagement" | "Birthday";

export type Photo = {
  src: string;
  alt: string;
  category: Category;
  focus?: string;
  preview?: boolean;
};

// Replace each entry with an approved photo. Preserve the key used by the pages.
function example(file: string, category: Category, alt: string, focus = "50% 50%"): Photo {
  return { src: "/preview/" + file + ".webp", category, alt, focus, preview: true };
}

export const photos = {
  portrait: example(
    "portrait",
    "Wedding",
    "Bride and groom touching foreheads in warm evening light",
    "86% 42%",
  ),
  mehendi: example("mehendi", "Mehendi", "Bride showing her mehendi among marigolds"),
  reception: example("reception", "Reception", "A couple dancing beneath strings of golden lights"),
  bride: example("bride", "Wedding", "A bridal portrait framed by a red veil"),
  rings: example("rings", "Engagement", "Engagement rings nestled in a red rose"),
  vows: example("vows", "Wedding", "Newlyweds laughing under a shower of rose petals", "85% 42%"),
  henna: example("henna", "Mehendi", "Intricate henna and gold bangles on a bride’s hands"),
  engagement: example(
    "engagement",
    "Engagement",
    "Black and white portrait of a couple celebrating their engagement",
  ),
  birthday: example("birthday", "Birthday", "A candlelit birthday cake decorated with pink roses"),
  courtyard: example(
    "courtyard",
    "Wedding",
    "Newlyweds walking through a sunlit palace courtyard",
    "90% 46%",
  ),
  petals: example("petals", "Wedding", "Family and friends celebrating with the bride and groom"),
} satisfies Record<string, Photo>;

export const slides = [photos.portrait, photos.courtyard, photos.vows];
export const gallery: Photo[] = Object.values(photos);
export const featured = [
  photos.bride,
  photos.engagement,
  photos.mehendi,
  photos.reception,
  photos.petals,
  photos.rings,
];
export const portfolio = [...featured, photos.birthday, photos.courtyard];
export const logo: string = ""; // Public path of the original logo, once supplied.

export const filmFormats = [
  {
    name: "Wedding Films",
    photo: photos.courtyard,
    summary: "The full arc of your wedding, from getting ready to the final rituals.",
  },
  {
    name: "Highlight Films",
    photo: photos.vows,
    summary: "The moments that tell the story of the day in a shorter cut.",
  },
  {
    name: "Wedding Trailers",
    photo: photos.portrait,
    summary: "A first look at the people and celebrations in your film.",
  },
  {
    name: "Social Media Reels",
    photo: photos.reception,
    summary: "Short, vertical edits to share with friends and family.",
  },
] as const;

export type Film = {
  title: string;
  format: (typeof filmFormats)[number]["name"];
  poster: Photo;
} & ({ youtubeId: string; file?: never } | { file: string; youtubeId?: never });

export const films: Film[] = [];
