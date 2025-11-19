"use client";
import { useState, useEffect } from "react";
import {
   LayoutDashboard,
   Users,
   Package,
   Settings,
   ChevronRight,
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

export default function SidebarAdmin() {
   const router = useRouter();
   const pathname = usePathname();
   const [active, setActive] = useState("");
   const menuItems = [
      { key: "dashboard", label: "ໜ້າຫຼັກ", icon: <LayoutDashboard size={20} />, path: "/admin-dashboard" },
      { key: "users", label: "ຜູ້ໃຊ້", icon: <Users size={20} />, path: "/admin-student" },
      { key: "products", label: "ສິນຄ້າ", icon: <Package size={20} />, path: "/admin-dashboard" },
      { key: "settings", label: "ຕັ້ງຄ່າ", icon: <Settings size={20} />, path: "/admin-dashboard" },
   ];

   useEffect(() => {
      const found = menuItems.find(item => pathname.startsWith(item.path));
      if (found) setActive(found.key);
   }, [pathname]);

   return (
      <div className="h-full w-64 bg-white shadow-xl flex flex-col p-5 rounded-2xl border-4 mt-1 border-gray-200">

         {/* Logo */}
         <div className="flex flex-col items-center mb-10">
            <img
               className="w-20 h-20 mb-3 drop-shadow"
               src="https://png.pngtree.com/png-clipart/20241216/original/pngtree-book-and-education-logo-vector-png-image_17924456.png"
               alt="logo"
            />
            <p className="text-lg font-semibold text-teal-700">Kilteans Admin</p>
         </div>

         {/* Menu */}
         <nav className="flex flex-col space-y-1">
            {menuItems.map((item) => (
               <button
                  key={item.key}
                  onClick={() => router.push(item.path)}
                  className={`
                     flex items-center justify-between px-3 py-2.5 rounded-lg text-left
                     transition-all duration-200 cursor-pointer
                     ${active === item.key
                        ? "bg-teal-600 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100"}
                  `}
               >
                  <div className="flex items-center space-x-3">
                     {item.icon}
                     <span className="font-medium">{item.label}</span>
                  </div>

                  <ChevronRight
                     size={18}
                     className={`transition-opacity ${active === item.key ? "opacity-100" : "opacity-0"}`}
                  />
               </button>
            ))}
         </nav>

         {/* Footer */}
         <div className="mt-auto pt-4 border-t text-sm text-gray-500">
            © 2025 Kilteans Center
         </div>
      </div>
   );
}
