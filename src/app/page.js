"use client"
import Link from "next/link";
import Image from "next/image";
import Nav from "../../componement/Nav";
import { HiArrowRight } from "react-icons/hi2";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import Footer from "../../componement/Footer";
import { useState } from "react";

export default function Home() {
  let [valid, isvalid] = useState(true)

  function isValidEmail() {
    const email = document.getElementById('email').value;
    const test = /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);

    if (!test) {
      isvalid(valid = false)
    }
    else {
      isvalid(valid = true)
    }
  }




  return (
    <div className="">
      <header>
        <section className="relative w-full bg-[url('/modern-living-room-interior-2021-09-02-08-41-17-utc.png')] md:bg-[url('/couch.png')] bg-cover bg-center h-[850px] px-6.25 md:px-25 pt-[28px] mb-[274px]">
          <Nav />
          <div className="h-screen flex flex-col justify-center gap-7.5">
            <h1 className="font-Saira font-semibold md:text-[64px] text-[24px] text-white text-center leading-[120%]">Creative Home Simpify<br className="block md:hidden" /> your<br className="hidden md:block" /> Furniture</h1>
            <p className="font-Saira font-normal md:text-[20px] text-[14px] text-white text-center">Do i have consent to record this meeting gain locaion, root-and-<br className="hidden md:block" />branch, review, nor game plan who’s the goto</p>
            <button className="mt-7.5 font-Saira font-semibold text-[14px] md:text-[20px] leading-[150%] text-white px-8.75 md:px-20 py-2.25 md:py-4 bg-white/25 backdrop-blur-md rounded-lg flex place-self-center-safe">Shop Now</button>
          </div>
          <div className="h-20 w-full absolute bottom-0 left-0 bg-linear-to-b from-transparent to-white"></div>
          <div className="w-full relative">
            <div className="w-full h-68.25 md:h-45 bg-[#286F6C] rounded-[20px] absolute left-0 px-6.25 md:py-10 py-7.25 md:px-27 flex flex-col md:flex-row items-center justify-center">
              {/*block 1*/}
              <div className="w-full flex justify-evenly h-full items-center">
                <div>
                  <p className="font-Saira font-semibold text-[24px] md:text-[40px] leading-[120%] text-center text-white">7</p>
                  <p className="font-Saira font-normal text-[14px] md:text-[20px] leading-[130%] text-center text-white">Year<br />Experience</p>
                </div>
                <div className="border border-[white] w-px h-5/10 md:h-full"></div>
                <div>
                  <p className="font-Saira font-semibold text-[24px] md:text-[40px] leading-[120%] text-center text-white">2</p>
                  <p className="font-Saira font-normal text-[14px] md:text-[20px] leading-[130%] text-center text-white">Opened in<br /> the country</p>
                </div>
              </div>

              {/*horizontal line */}
              <div className="h-full hidden md:flex">
                <div className="border border-[white] w-px h-full"></div>
              </div>
              {/*horizontal line */}

              {/*block 2*/}
              <div className="w-full flex justify-evenly h-full items-center">
                <div>
                  <p className="font-Saira font-semibold text-[24px] md:text-[40px] leading-[120%] text-center text-white">10k+</p>
                  <p className="font-Saira font-normal text-[14px] md:text-[20px] leading-[130%] text-center text-white">Furniture<br /> sold</p>
                </div>
                <div className="border border-[white] w-px h-5/10 md:h-full"></div>
                <div>
                  <p className="font-Saira font-semibold text-[24px] md:text-[40px] leading-[120%] text-center text-white">260+</p>
                  <p className="font-Saira font-normal text-[14px] md:text-[20px] leading-[130%] text-center text-white">Variant<br /> Furniture</p>
                </div>
              </div>
            </div>
          </div>
        </section >
      </header>
      <main className="">
        {/*what we do?*/}
        <section className="w-full flex flex-col-reverse md:flex-row justify-center items-center px-6 md:px-25 md:gap-25 gap-12.5">
          <div className="relative w-full md:w-5/10 h-[270px] md:h-110.75">
            <Image src={'/lui-peng-8NxTrV6i4WQ-unsplash 1.png'} fill alt="" className="rounded-md" />
          </div>
          <div className="w-full md:w-5/10 flex flex-col gap-[35px]">
            <div className="flex flex-col gap-3.5">
              <h2 className="font-Saira font-semibold text-[24px] md:text-[40px] leading-[130%] text-[#23262F]">We Create your home More aestetic</h2>
              <p className="font-Saira font-normal text-[14px]  md:text-[20px] leading-[170%] text-[#23262F]">Furnitre power is a software as services for multiperpose business management system,</p>
            </div>
            <div>
              <div className="flex items-center gap-4">
                <Image src={'/Shape.png'} width={24.89} height={24.89} className="self-start" />
                <div className="">
                  <p className="font-Saira font-semibold text-[16px] md:text-[20px]">Valuation Services</p>
                  <p className="font-Saira font-normal text-[14px] md:text-[16px] leading-[28px]">Sometimes features require a short description.  This can be detailed description</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Image src={'/Shape.png'} width={24.89} height={24.89} className="self-start" />
                <div className="">
                  <p className="font-Saira font-semibold text-[16px] md:text-[20px]">Development of Furniture Modelss</p>
                  <p className="font-Saira font-normal text-[14px] md:text-[16px] leading-[28px]">Sometimes features require a short description. This can be detailed description</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*new in store section */}
        <section className="w-full h-[486px] md:h-100 flex flex-col md:flex-row pl-5.25 md:pl-26 mt-[144px]">
          {/*first box*/}
          <div className="w-full md:w-4/10 flex flex-row md:flex-col justify-between items-center md:items-start mb-6.25 md:gap-22.5 pr-3.5">
            <h2 className="font-Saira font-semibold text-[24px] md:text-[40px] leading-[130%] text-[#23262F]">New In<br />Store Now</h2>
            <p className="font-Saira font-normal text-[14px] md:text-[16px] leading-[170%]">Get the latest items<br className="block md:hidden" /> immediately<br className="hidden md:block" /> with promo prices</p>
            <div className="items-center -mt-11 gap-2 hidden md:flex">
              <Link href={'#'} className="font-Saira font-medium text-[16px] leading-[160%] underline underline-offset-4">Check All</Link>
              <HiArrowRight />
            </div>
          </div>
          {/*second box*/}
          <div className="w-full h-full flex gap-5 overflow-x-scroll" id="scroll">
            <Image src={'/lui-peng-8NxTrV6i4WQ-unsplash.png'} width={265} height={400} alt="" className="rounded-[5px]" />
            <Image src={'/erik-mclean-Ij9nIghkI6k-unsplash.png'} width={265} height={400} alt="" className="rounded-[5px]" />
            <Image src={'/sanibell-bv-g01h0WtY22s-unsplash.png'} width={265} height={400} alt="" className="rounded-[5px]" />
            <Image src={'/jean-philippe-delberghe-Ry9WBo3qmoc-unsplash.png'} width={265} height={400} alt="" className="rounded-[5px]" />
          </div>
        </section>
        {/**/}
        <section className="md:mt-50 mt-40 w-full gap-10.5 flex flex-col md:flex-row items-center justify-center px-6.25 md:px-22 pb-12.5 md:pt-17.25">
          <div className="w-full md:w-5/10 flex flex-col gap-9">
            <h2 className="font-Saira font-semibold text-[24px] md:text-[40px] leading-[130%]">What people are saying about us</h2>
            <div className="flex items-center gap-5">
              <div className="relative w-10 h-10 md:w-20 md:h-20">
                <Image src={'/Ellipse 202.png'} fill alt="" />
              </div>
              <div>
                <p className="font-Saira font-semibold text-[14px] md:text-[20px] leading-[100%] text-[#23262F]">Josh Smith</p>
                <p className="font-Saira font-normal text-[10px] md:text-[14px] leading-[100%] text-gray-500">Manager of The New York Times</p>
              </div>
            </div>
            <p className="font-Saira font-normal text-[14px] md:text-[20px] leading-[170%] text-[#23262F]">“They are have a perfect touch for make something so professional ,interest and useful for a lot of people .”</p>
            <div className="hidden md:flex justify-center md:justify-start items-center cursor-pointer gap-6">
              <GoArrowLeft className=" w-9 h-9 md:w-12 md:h-12 border border-transparent p-2.5 md:p-3 rounded-[50%] shadow-[3px_5px_5px_grey]" />
              <GoArrowRight className="w-9 h-9 md:w-12 md:h-12 border border-transparent text-white bg-[#286F6C] p-2.5 md:p-3 rounded-[50%] shadow-[3px_5px_5px_grey]" />
            </div>
          </div>
          <div className="w-full md:w-5/10 relative h-50.5 md:h-85">
            <Image src={'/Rectangle 925.png'} fill alt="" />
          </div>
          <div className="flex md:hidden justify-center md:justify-start items-center cursor-pointer gap-6">
            <GoArrowLeft className=" w-9 h-9 md:w-12 md:h-12 border border-transparent p-2.5 md:p-3 rounded-[50%] shadow-[3px_5px_5px_grey]" />
            <GoArrowRight className="w-9 h-9 md:w-12 md:h-12 border border-transparent text-white bg-[#286F6C] p-2.5 md:p-3 rounded-[50%] shadow-[3px_5px_5px_grey]" />
          </div>
        </section>
        <section className="w-full bg-[url('/Rectangle_928_(1).png')] md:bg-[url('/Rectangle_928.png')] bg-cover bg-center h-[250px] md:h-122.5 mt-12.5 flex items-center justify-center md:justify-end-safe px-25">
          <div className="flex flex-col gap-7">
            <h2 className="font-Saira font-semibold text-[24px] text-center md:text-start md:text-[40px] leading-[135%] text-[#FFFFFF]">Get more discount<br className="hidden md:block" /> Off<br className="block md:hidden" /> your order</h2>
            <p className="font-Saira font-normal text-[14px] md:text-[20px] leading-[100%] text-[#FFFFFF] text-center md:text-start">Join our mailing list</p>
            <div className="flex items-start md:gap-6 gap-4">
              <div>
                <input type="email" name="email" id="email" placeholder="Your email address" className={`font-Saira font-normal text-[12px] md:text-[16px] leading-[100%] text-gray-400 border rounded-[8px] md:w-[30vw] w-[60vw] bg-white md:py-5 md:px-6 py-3.5 px-5`} />
                {(!valid && <p className="text-red-600 md:text-[18px] text-[14px]">Invalid email address</p>)}
              </div>
              <button onClick={isValidEmail} className="cursor-pointer font-Saira font-semibold text-[12px] md:text-[20px] leading-[100%] text-white bg-[#23262F] py-3 md:py-6 px-6 md:px-7 rounded-[8px]">Shop Now</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div >
  );
};