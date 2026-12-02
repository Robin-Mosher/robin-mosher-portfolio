"use client";

export type MasonryItem = {
  title: string,
  image: string,
};

export const Masonry = (items: Ma) => {
  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3">
        {
          items.map(({ title, image }) => (
            <div key={title} className="w-full debug mb-4 break-inside-avoid">
              <img
                src={basePath(`images/${image}`)}
                className="size-full"
              />
              {/*<Image
                src={basePath(`images/${image}`)}
                alt="Artist Robin Mosher"
                height={300}
                width={300}
              />*/}
            </div>
          ))
        }
      </div>
    </>
  )
}
