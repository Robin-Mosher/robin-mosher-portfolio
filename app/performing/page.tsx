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

            <div className="size-full p-2 bg-gray-200">
              <h1>Flow and Performing Arts</h1>

              <div className="flex flex-col md:flex-row m-10 p-2">
                <div className="w-full bg-green-300">
                  <video className="rounded-lg" controls>
                        <source
                          src={basePath("videos/test2.MOV")}
                        />
                      </video>

                </div>
                <div className="w-full h-40 bg-amber-200">

                </div>
              </div>



            </div>
          </div>
        </div>
      </section>





    </>
  )
}
