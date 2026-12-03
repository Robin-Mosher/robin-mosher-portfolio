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
  duality: {
    title: "Duality",
    coverImage: "duality.jpg",
    tags: [],
    // slug: "",
  },
  sketchbook01: {
    title: "Storm",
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

  storm: {
    title: "Storm",
    coverImage: "storm.jpg",
    tags: [],
    // slug: "",
  },
  sketchbook02: {
    title: "Storm",
    coverImage: "sketchbook02.jpg",
    tags: [],
    // slug: "",
  },
  // storm: {
  //   title: "Storm",
  //   coverImage: "storm.jpg",
  //   tags: [],
  //   // slug: "",
  // },
  // storm: {
  //   title: "Storm",
  //   coverImage: "storm.jpg",
  //   tags: [],
  //   // slug: "",
  // },
  // storm: {
  //   title: "Storm",
  //   coverImage: "storm.jpg",
  //   tags: [],
  //   // slug: "",
  // },
  // storm: {
  //   title: "Storm",
  //   coverImage: "storm.jpg",
  //   tags: [],
  //   // slug: "",
  // },
  // storm: {
  //   title: "Storm",
  //   coverImage: "storm.jpg",
  //   tags: [],
  //   // slug: "",
  // },
  // storm: {
  //   title: "Storm",
  //   coverImage: "storm.jpg",
  //   tags: [],
  //   // slug: "",
  // },
  // storm: {
  //   title: "Storm",
  //   coverImage: "storm.jpg",
  //   tags: [],
  //   // slug: "",
  // },
  // storm: {
  //   title: "Storm",
  //   coverImage: "storm.jpg",
  //   tags: [],
  //   // slug: "",
  // },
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
