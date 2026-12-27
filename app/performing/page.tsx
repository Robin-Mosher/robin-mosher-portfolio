import { basePath } from "../utils";
import Image from "next/image";
import Sidebar from "../ui/sidebar";
import MobileMenu from "../ui/mobile-menu";
import Link from "next/link";
import { TagBar } from "../ui/tagbar";


export default function Flow() {
  return (
    <>
      <section className="size-full">
      <div className="size-full flex flex-row ">
        <Sidebar></Sidebar>
          <div className="size-full">
            <MobileMenu></MobileMenu>

            <div className="w-full h-auto p-2 bg-gray-200">
              <h1 className="text-center pt-8">Flow and Performing Arts</h1>

              {/*<div className="flex flex-col md:flex-row mx-10 p-2 gap-4">
                  <iframe
                    className="aspect-video h-auto w-full rounded-lg"
                    src="https://www.youtube.com/embed/gn4eaNw-wkI"
                    title="Mandolin Orange - Wildfire"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    loading="lazy"
                  >
                    </iframe>
                  <iframe
                    className="aspect-video h-auto w-full rounded-lg"
                    src="https://www.youtube.com/embed/AFrxPpNcmMA"
                    title="Mandolin Orange - Wildfire"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    loading="lazy"
                  >
                    </iframe>
              </div>*/}

              <div className="mx-10 py-4">
                <iframe
                  className="aspect-video h-auto w-full rounded-lg"
                  src="https://www.youtube.com/embed/gn4eaNw-wkI"
                  title="Mandolin Orange - Wildfire"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  loading="lazy"
                >
                  </iframe>
              </div>
            </div>
          </div>
        </div>
      </section>





    </>
  )
}
