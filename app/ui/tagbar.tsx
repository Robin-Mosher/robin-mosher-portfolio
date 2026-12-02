"use client";

import { useState } from "react";
import { ItemTag, Tag } from "../data/item"

export type TagBarProps = {
  tags: Record<Tag, ItemTag>,
}

export const TagBar = (props: TagBarProps) => {
  const [selectedTags, setSelectedTags] = useState<Set<Tag>>(new Set());

  return (
    <div className="bg-slate-300 flex flex-row gap-2 p-2">
      {
        Object.entries(props.tags).map(([key, tag]) => {
          return (
            <div
              key={key}
              className="p-2 rounded-md hover:bg-slate-400 transition-colors"
              onClick={() => {
                if (selectedTags.has(key)) {
                  setSelectedTags(selected => {
                    selected.delete(key);
                    console.log("Selected", selected);
                    return selected;
                  })
                } else {
                  setSelectedTags(selected => {
                    selected.add(key);
                    console.log("Selected", selected);
                    return selected;
                  })
                }
              }}
            >
              {tag.name}
            </div>
          )
        })
      }
    </div>
  )
}

type MatchMode = "any" | "all";

type Taggable = {
  tags: Tag[],
}

/**
 * Filter items by the selected tags.
 * - "any": item matches if it has AT LEAST ONE selected tag.
 * - "all": item matches if it has EVERY selected tag.
 * When no tags are selected, all items are returned.
 */
function filterTaggedItems<T extends Taggable> (
  items: Record<string, T>,
  selectedTags: Set<Tag>,
  mode: MatchMode,
): Record<string, T> {
  if (selectedTags.size === 0) return items;

  const entries = Object.entries(items).filter(([, item]) => {
    const productTags = new Set(item.tags);
    if (mode === "all") {
      // every selected tag must be on the product
      for (const tag of selectedTags) {
        if (!productTags.has(tag)) return false;
      }
      return true;
    }
    // "any" — at least one selected tag on the product
    for (const tag of selectedTags) {
      if (productTags.has(tag)) return true;
    }
    return false;
  });

  return Object.fromEntries(entries);
}
