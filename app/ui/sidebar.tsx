"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { pages } from "../data/pageEntries";
import { basePath } from "../utils";

export default function Sidebar() {
  return (
    <div className="h-full hidden lg:flex flex-col p-8 gap-10">
      {/* === Desktop Sidebar === */}
        <div className="w-50 ">
          <Image
            src={basePath("images/robin.jpg")}
            alt="Artist Robin Mosher"
            height={300}
            width={300}
            className="rounded-full object-cover"
          />
        </div>
        <div className="">
          <>
            {
              Object.entries(pages).map(([key, item]) => (
                <div key={item.title} className="p-1">
                  <a href={item.link}>
                    <div className="bg-darkteal hover:bg-gray-200 rounded-xl p-1 hover:scale-105 transition-all">
                      <div className="text-white text-center text-md transition-all hover:text-darkteal">{item.title}</div>
                    </div>
                  </a>
                </div>
              ))
            }
          </>
        </div>
    </div>
  );
}
