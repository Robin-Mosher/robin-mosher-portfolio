import { basePath } from "../utils";
import Image from "next/image";
import Sidebar from "../ui/sidebar";
import MobileMenu from "../ui/mobile-menu";
import Link from "next/link";
import { Masonry } from "../ui/masonry";
import artItems, { itemTags } from "../data/item";
import { TagBar } from "../ui/tagbar";


export default function Flow() {
  return (
    <>
      <section className="size-full">
      <div className="size-full flex flex-row ">
        <Sidebar></Sidebar>
          <div className="size-full">
            <MobileMenu></MobileMenu>
            <TagBar tags={itemTags} />
            <div className="size-full p-2 bg-gray-200">
              <h1>Artwork</h1>
            </div>
          </div>
        </div>
      </section>





    </>
  )
}
