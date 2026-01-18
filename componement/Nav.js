"use client"
import Link from "next/link";
import Image from "next/image";
import { GoX } from "react-icons/go";

export default function Home() {

    function ToggleOn() {
        const left = document.getElementById('sideBar');
        left.classList.add('left-0')
        left.classList.remove('left-[-200%]')
    }

    function ToggleOff() {
        const left = document.getElementById('sideBar');
        left.classList.remove('left-0')
        left.classList.add('left-[-200%]')
    }


    return (
        <nav className="w-full flex items-center justify-between">
            <Link href={'/'} className="font-bold font-Saira md:text-[36px] text-white text-[24px]">
                FurniShop
            </Link>
            <div className="hidden gap-16 md:flex">
                <Link href={''} className="font-normal font-Saira text-[16px] text-white">Home</Link>
                <Link href={''} className="font-normal font-Saira text-[16px] text-white">About</Link>
                <Link href={''} className="font-normal font-Saira text-[16px] text-white">Features</Link>
                <Link href={''} className="font-normal font-Saira text-[16px] text-white">Contact</Link>
            </div>
            <Image src={'/align-right.png'} width={24} height={24} className="block md:hidden" onClick={ToggleOn} />
            <div className="fixed w-screen h-screen bg-[#286F6C] -left-full bottom-0 z-999 block md:hidden duration-400 ease-linear" id="sideBar">
                <div className="gap-5 flex flex-col">
                    <GoX className="text-[white] w-11 h-11" onClick={ToggleOff} />
                    <div className="gap-5 flex flex-col pl-7">
                        <Link href={''} className="font-normal font-Saira text-[16px] text-white">Home</Link>
                        <Link href={''} className="font-normal font-Saira text-[16px] text-white">About</Link>
                        <Link href={''} className="font-normal font-Saira text-[16px] text-white">Features</Link>
                        <Link href={''} className="font-normal font-Saira text-[16px] text-white">Contact</Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}