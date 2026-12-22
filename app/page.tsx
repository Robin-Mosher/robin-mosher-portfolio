import { basePath } from "./utils";
import Image from "next/image";
import Sidebar from "./ui/sidebar";
import MobileMenu from "./ui/mobile-menu";
import Link from "next/link";
import { Masonry } from "./ui/masonry";
import artItems, { itemTags } from "./data/item";
import { TagBar } from "./ui/tagbar";
// import { Masonry } from "./ui/masonry";



export default function Home() {
  return (
    <>
      <section className="size-full">
      <div className="size-full flex flex-row ">
        <Sidebar></Sidebar>
          <div className="size-full">
            <MobileMenu></MobileMenu>
            {/*<TagBar tags={itemTags} />*/}
            <div className="bg-gray-200 p-2 ">
            <Image
              src={basePath("images/sketchbanner.jpg")}
              alt="Sketch Banner"
              height={200}
              width={200}
              className="w-full h-auto rounded-lg object-cover"
              />
            </div>
            <div className="w-full p-2 bg-gray-200">
              <Masonry items={artItems}></Masonry>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

function Divider() {
  return <div className="mx-auto w-[80%] border-b border-secondary"></div>;
}
