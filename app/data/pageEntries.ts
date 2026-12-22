import { basePath } from "../utils/basePath";

export interface PageItem {
  title: string,
  link: string
}

export const pages: Record<string, PageItem> = {
  "artwork": {
    title: "Artwork",
    link: basePath(""),
  },
  // "build": {
  //   title: "Build",
  //   link: basePath("build"),
  // },
  // "performing": {
  //   title: "Performing",
  //   link: basePath("performing"),
  // },
  "resume": {
    title: "Resume",
    link: basePath("resume"),
  },
  "contact": {
    title: "Contact",
    link: basePath("contact"),
  },
};
