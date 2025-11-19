"use client";
import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
export default function MyNavbar() {
    const [menu, setMenu] = useState<any[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const MenuList = [
        { id: 1, name: "ໜ້າຫຼັກ", link: "#home" },
        { id: 2, name: "ຫຼັກສູດ", link: "#courses" },
        { id: 3, name: "ລາຍລະອຽດ", link: "#details" },
        { id: 4, name: "ຕິດຕໍ່", link: "#contact" },
    ];

    useEffect(() => {
        setMenu(MenuList);
    }, []);

    return (
        <nav className="text-lg px-6 py-4 bg-white/70 backdrop-blur-md border-b border-teal-100 fixed w-full top-0 z-50">
            <div className="flex mx-auto container items-center justify-between">
                <div className="text-teal-800 font-bold text-lg md:text-xl">
                    Kilteans Center
                </div>

                <ul className="text-teal-700 font-bold space-x-8 hidden md:flex">
                    {menu.map((item) => (
                        <li key={item.id}>
                            <a
                                href={item.link}
                                className="cursor-pointer hover:text-amber-600 transition duration-300"
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
                <button
                 className="cursor-pointer hidden md:flex px-5 py-2 rounded-xl bg-cyan-700 hover:scale-95 transform transition duration-500 hover:bg-cyan-900">
                    ລົງທະບຽນ
                </button>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden cursor-pointer rounded-xl border-2 border-teal-600 p-2 hover:scale-95 transition duration-300"
                >
                    <Menu className="text-teal-600" />
                </button>
            </div>

            {isOpen && (
                <div className="md:hidden space-y-4 mt-4 bg-white/90 backdrop-blur-md rounded-xl py-3">
                    {menu.map((item) => (
                        <a
                            href={item.link}
                            key={item.id}
                            className="block text-center text-teal-700 font-semibold hover:text-amber-600 transition"
                            onClick={() => setIsOpen(false)}
                        >
                            {item.name}
                        </a>
                    ))}
                    <div className="flex flex-col gap-2 px-4">
                        <button className="w-full px-3 py-2 rounded-xl border-4 font-bold border-cyan-700 text-cyan-700 hover:bg-cyan-700 hover:text-white transition">
                            ລົງທະບຽນ
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}
