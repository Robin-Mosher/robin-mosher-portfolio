import { basePath } from "../utils";
import Image from "next/image";
import Sidebar from "../ui/sidebar";
import MobileMenu from "../ui/mobile-menu";
import Link from "next/link";
import { Masonry } from "../ui/masonry";
import artItems, { itemTags } from "../data/item";
import { TagBar } from "../ui/tagbar";
// import { Masonry } from "./ui/masonry";



export default function Home() {
  return (
    <>
      <section className="size-full">
      <div className="size-full flex flex-row">
        <Sidebar></Sidebar>
          <div className="size-full">
            <MobileMenu></MobileMenu>
            <div className="size-full py-2 px-10 md:py-10 md:px-20 bg-gray-200 transition-all">
              <div className="bg-gray-100 h-70">
                <div className="p-4">
                <h1 className="text-2xl">
                  About Me
                </h1>
                <p>
                  Some things about me
                </p>
                </div>

                <div className="p-4">
                <h1 className="text-2xl">
                  Experience
                </h1>
                <h2 className="text-xl">
                  Job Title and Details
                </h2>
                <p>
                  Things about the experience
                </p>
                </div>
              </div>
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
