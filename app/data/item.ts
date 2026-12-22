export type ArtItem = {
  title: string;
  coverImage: string;
  tags: Tag[];
  // slug: string;
  // description: string;
  // paragraphs: string[];
  // coverImageAlt: string;
  // itemImages: ItemImage[];
};

export const artItems: Record<string, ArtItem> = {
  // afterlife: {
  //   title: "Afterlife",
  //   coverImage: "afterlife.jpg",
  //   tags: [],
  //   // slug: "",
  // },
  alignment: {
    title: "Alignment",
    coverImage: "alignment.jpg",
    tags: [],
    // slug: "",
  },
  studio: {
    title: "Studio",
    coverImage: "studio.jpg",
    tags: [],
    // slug: "",
  },
  sketchbook03: {
    title: "sketchbook03",
    coverImage: "sketchbook03.jpg",
    tags: [],
    // slug: "",
  },
  splash: {
    title: "splash",
    coverImage: "splash.jpg",
    tags: [],
    // slug: "",
  },
  sight: {
    title: "sight",
    coverImage: "sight.jpg",
    tags: [],
    // slug: "",
  },
  neon: {
    title: "neon",
    coverImage: "neon.jpg",
    tags: [],
    // slug: "",
  },
  blubs: {
    title: "blubs",
    coverImage: "blubs.jpg",
    tags: [],
    // slug: "",
  },
  angler: {
    title: "Angler",
    coverImage: "angler.jpg",
    tags: [],
    // slug: "",
  },
  nebula: {
    title: "Nebula",
    coverImage: "nebula.jpg",
    tags: [],
    // slug: "",
  },
  borderline: {
    title: "Borderline",
    coverImage: "borderline.jpg",
    tags: [],
    // slug: "",
  },
  split: {
    title: "Split",
    coverImage: "split.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  sketchbook01: {
    title: "Sketchbook01",
    coverImage: "sketchbook01.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  flutter: {
    title: "Flutter",
    coverImage: "flutter.jpg",
    tags: [],
    // slug: "",
  },
  serpent: {
    title: "serpent",
    coverImage: "serpent.jpg",
    tags: [],
    // slug: "",
  },
  sketchbook02: {
    title: "Sketchbook02",
    coverImage: "sketchbook02.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  seawitch: {
    title: "Seawitch",
    coverImage: "seawitch.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  drip: {
    title: "Drip",
    coverImage: "drip.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  eyescream: {
    title: "Eyescream",
    coverImage: "eyescream.jpg",
    tags: [],
    // slug: "",
  },
  unease: {
    title: "Unease",
    coverImage: "unease.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  eyestudy: {
    title: "Eye study",
    coverImage: "eyestudy.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  charcoal: {
    title: "charcoal",
    coverImage: "charcoal.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  eyerose: {
    title: "Eye Rose",
    coverImage: "eyerose.jpg",
    tags: [],
    // slug: "",
  },
  patronportrait: {
    title: "Patron Portrait",
    coverImage: "patronportrait.jpg",
    tags: [],
    // slug: "",
  },
  facestudy: {
    title: "facestudy",
    coverImage: "facestudy.jpg",
    tags: [],
    // slug: "",
  },
  fractured: {
    title: "fractured",
    coverImage: "fractured.jpg",
    tags: [],
    // slug: "",
  },
  siren: {
    title: "siren",
    coverImage: "siren.jpg",
    tags: [],
    // slug: "",
  },
  beetle: {
    title: "beetle",
    coverImage: "beetle.jpg",
    tags: [],
    // slug: "",
  },
  bonelamp: {
    title: "bonelamp",
    coverImage: "bonelamp.jpg",
    tags: [],
    // slug: "",
  },
  facestudy1: {
    title: "facestudy1",
    coverImage: "facestudy1.jpg",
    tags: [],
    // slug: "",
  },
  marble: {
    title: "marble",
    coverImage: "marble.jpg",
    tags: ["Digital"],
    // slug: "",
  },
  numb: {
    title: "numb",
    coverImage: "numb.jpg",
    tags: ["Digital"],
    // slug: "",
  },
  paradise: {
    title: "paradise",
    coverImage: "paradise.jpg",
    tags: ["Digital"],
    // slug: "",
  },
  sketchbook03: {
    title: "sketchbook03",
    coverImage: "sketchbook03.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  storm: {
    title: "storm",
    coverImage: "storm.jpg",
    tags: ["Digital"],
    // slug: "",
  },
  sunburst: {
    title: "sunburst",
    coverImage: "sunburst.jpg",
    tags: ["Digital"],
    // slug: "",
  },
  blubs: {
    title: "blubs",
    coverImage: "blubs.jpg",
    tags: [],
    // slug: "",
  },
  anguish: {
    title: "anguish",
    coverImage: "anguish.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  glitch: {
    title: "glitch",
    coverImage: "glitch.jpg",
    tags: ["Digital"],
    // slug: "",
  },
  globe: {
    title: "globe",
    coverImage: "globe.jpg",
    tags: ["sketchbook"],
    // slug: "",
  },
  see: {
    title: "see",
    coverImage: "see.jpg",
    tags: ["Digital"],
    // slug: "",
  },
};

export type ItemTag = {
  name: string;
}

export type Tag = string;
export const itemTags: Record<Tag, ItemTag> = {
  "digital": { name: "Digital" },
  "sketchbook": { name: "Sketchbook" },
};

export const itemSet = (keys: Iterable<string>): Record<string, ArtItem> => {
  const set = new Set(keys);
  return Object.fromEntries(
    Object.entries(artItems)
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      .filter(([key, _]) => set.has(key)),
  );
};

export const homeCarousel = itemSet([
  "borderline",
  "angler",

]);

export default artItems;
