'use client';
import { Menu, User2Icon, LogOutIcon } from "lucide-react";
import { Noto_Sans_Lao } from "next/font/google";
import SidebarAdmin from "@/components/SidebarAdmin";
import { useState } from "react";
import { useRouter } from "next/navigation";
const notoLao = Noto_Sans_Lao({
    subsets: ["lao"],
    weight: ["400", "600", "700"],
});

export default function StudentAdmin() {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    return (
        <div className={`${notoLao.className} w-full h-screen flex flex-col bg-white overflow-hidden`}>
            <nav className="w-full px-6 py-4 shadow-lg flex items-center justify-between flex-none border">
                <div className="flex space-x-3 items-center">
                    <button
                    onClick={()=>setIsOpen(!isOpen)}
                    className="flex md:hidden p-2 border border-teal-600 cursor-pointer rounded-lg hover:scale-95 transition">
                        <Menu className="text-teal-600" />
                    </button>
                    <p className="text-lg md:text-xl text-teal-600 font-bold">Kilteans Center</p>
                </div>
                <div className="items-center flex space-x-3.5">
                    <User2Icon className="text-teal-600 cursor-pointer" />
                    <button 
                      onClick={()=>{
                        router.push("/");
                      }}
                      className="flex p-2 items-center cursor-pointer bg-teal-600 text-white rounded-lg hover:bg-teal-800 transition hover:scale-95">
                        <LogOutIcon />
                        ອອກຈາກລະບົບ
                    </button>
                </div>
            </nav>
            <div className="flex flex-1 overflow-hidden">
                <div className="md:flex hidden">
                    <SidebarAdmin />
                </div>
                {isOpen && (
                    <div className="flex md:hidden">
                        <SidebarAdmin/>
                    </div>
                )}
                <div className="flex-1 p-4 overflow-auto">
                    <div className="container mx-auto">
                        <h1 className="text-4xl">Hello Student</h1>
                    </div>
                </div>
            </div>
        </div>
    );
}
