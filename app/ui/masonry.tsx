"use client";

import { ArtItem } from "../data/item";
import { basePath } from "../utils/basePath";

export type MasonryProps = {
  items: Record<string, ArtItem>,
};

export const Masonry = (props: MasonryProps) => {
  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3">
        {
          Object.entries(props.items).map((([key, item]) => (
            <div key={item.title} className="w-full mb-4 break-inside-avoid">
              <img
                src={basePath(`images/${item.coverImage}`)}
                className="size-full rounded-lg"
              />
              {/*<Image
                src={basePath(`images/${image}`)}
                alt="Artist Robin Mosher"
                height={300}
                width={300}
              />*/}
            </div>
          )))
        }
      </div>
    </>
  )
}
