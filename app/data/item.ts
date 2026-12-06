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
  afterlife: {
    title: "Afterlife",
    coverImage: "afterlife.jpg",
    tags: [],
    // slug: "",
  },
  alignment: {
    title: "Alignment",
    coverImage: "alignment.jpg",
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
    tags: [],
    // slug: "",
  },
  sketchbook01: {
    title: "Sketchbook01",
    coverImage: "sketchbook01.jpg",
    tags: [],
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
    tags: [],
    // slug: "",
  },
  seawitch: {
    title: "Seawitch",
    coverImage: "seawitch.jpg",
    tags: [],
    // slug: "",
  },
  bone_lamp: {
    title: "Sketchbook03",
    coverImage: "bone_lamp.jpg",
    tags: [],
    // slug: "",
  },
  drip: {
    title: "Drip",
    coverImage: "drip.jpg",
    tags: [],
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
    tags: [],
    // slug: "",
  },
  eyestudy: {
    title: "Eye study",
    coverImage: "eyestudy.jpg",
    tags: [],
    // slug: "",
  },
  charcoal: {
    title: "charcoal",
    coverImage: "charcoal.jpg",
    tags: [],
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
  template: {
    title: "template",
    coverImage: "template.jpg",
    tags: [],
    // slug: "",
  },
};

export type ItemTag = {
  name: string;
}

export type Tag = string;
export const itemTags: Record<Tag, ItemTag> = {
  "digital-art": { name: "Digital" },
  "sketches": { name: "Sketches" },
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
