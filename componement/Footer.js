import Link from "next/link";
import Image from "next/image";


export default function Home() {
    return (
        <footer className="w-full bg-[#23262F] flex flex-col gap-15 items-center pt-14 px-6.25 md:px-37.5">
            <div className="w-full flex flex-col md:flex-row items-center justify-between gap-5">
                <Link href={'/'} className="font-bold place-self-start font-Saira text-white text-[24px]">
                    FurniShop
                </Link>
                <div className="flex gap-4">
                    <div className="border border-transparent py-3.75 px-3.75 rounded-[50%] w-fit h-fit bg-purple-900/50"><Link href={'https://www.instagram.com/'} className=""><Image src={'/Icon.png'} width={19} height={22} /></Link></div>
                    <div className="border border-transparent py-3.75 px-3.75 rounded-[50%] w-fit h-fit bg-purple-900/50"><Link href={'https://www.facebook.com/?locale=ar_AR'}><Image src={'/Icon (1).png'} width={19} height={22} /></Link></div>
                    <div className="border border-transparent py-3.75 px-3.75 rounded-[50%] w-fit h-fit bg-purple-900/50"><Link href={'https://x.com/?lang=ar'}><Image src={'/Icon (2).png'} width={19} height={22} /></Link></div>
                    <div className="border border-transparent py-3.75 px-3.75 rounded-[50%] w-fit h-fit bg-purple-900/50"><Link href={'https://github.com/'}><Image src={'/Icon (3).png'} width={19} height={22} /></Link></div>
                    <div className="border border-transparent py-3.75 px-3.75 rounded-[50%] w-fit h-fit bg-purple-900/50"><Link href={'https://www.instagram.com/'}><Image src={'/Icon.png'} width={19} height={22} /></Link></div>
                </div>
            </div>
            <div className="w-full border border-white hidden md:block"></div>
            <div className="w-full flex flex-col md:flex-row justify-between gap-16.5">
                <div className="flex justify-between w-full md:w-3/10">
                    <div className="flex flex-col gap-6 text-white">
                        <Link href={'#'} className="font-Raleway font-medium text-[18px]">Our Products</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">The Support Suite</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">The Sales Suite</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Support</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Guide</Link>
                    </div>
                    <div className="flex flex-col gap-6 text-white">
                        <Link href={'#'} className="font-Raleway font-medium text-[18px]">Top Features</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Ticketing System</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Knowledge Base</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Community Forums</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Help Desk Software</Link>
                    </div>
                </div>
                <div className="flex justify-between w-full md:w-3/10">
                    <div className="flex flex-col gap-6 text-white">
                        <Link href={'#'} className="font-Raleway font-medium text-[18px]">Resources</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Product Support</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Request Demo</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Library</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Peoplepower Blog</Link>
                    </div>
                    <div className="flex flex-col gap-6 text-white">
                        <Link href={'#'} className="font-Raleway font-medium text-[18px]">Company</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">About Us</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Press</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Investors</Link>
                        <Link href={'#'} className="font-Inter font-normal text-[14px]">Events</Link>
                    </div>
                </div>
                <div className="flex flex-col gap-6 text-white">
                    <Link href={'#'} className="font-Raleway font-medium text-[18px]">Favourite Things</Link>
                    <Link href={'#'} className="font-Inter font-normal text-[14px]">For Enterprise</Link>
                    <Link href={'#'} className="font-Inter font-normal text-[14px]">For Startups</Link>
                    <Link href={'#'} className="font-Inter font-normal text-[14px]">For Benchmark</Link>
                    <Link href={'#'} className="font-Inter font-normal text-[14px]">For Small Business</Link>
                </div>
            </div>
            <p className="font-normal text-[14px] leading-5 text-white text-center pb-5">© NameBrand 2022 - All Rights Reserved</p>
        </footer>
    );
};