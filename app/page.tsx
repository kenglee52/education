"use client";
import Image from "next/image";
import MyNavbar from "@/components/MyNavbar";
import { Noto_Sans_Lao } from "next/font/google";
import Swal from "sweetalert2";
const notoLao = Noto_Sans_Lao({
  subsets: ["lao"],
  weight: ["400", "600", "700"],
});
import { LogIn } from "lucide-react";

export default function Home() {
  const login = () => {
    Swal.fire({
      showConfirmButton: false,
      showCloseButton: true,
      html: `
      <div class="flex flex-col justify-center items-center" style="font-family: 'Noto Sans Lao';">

        <img class="md:w-60 md:h-60 w-40 h-40 object-fill mb-4" 
          src="https://png.pngtree.com/png-clipart/20241216/original/pngtree-book-and-education-logo-vector-png-image_17924456.png"/>

        <p class="text-2xl md:text-4xl mb-8 font-bold">Kilteans Center</p>

        <!-- Input Phone -->
        <div class="relative w-full mb-3">
          <div class="absolute inset-y-0 left-0 flex items-center pl-3">
            <svg class="w-5 h-5 text-teal-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.12 3.36a1 1 0 01-.31 1.08l-1.7 1.7a11.05 11.05 0 005.05 5.05l1.7-1.7a1 1 0 011.08-.31l3.36 1.12a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.16 21 3 14.84 3 7V5z" />
            </svg>
          </div>

          <input type="number" placeholder="ປ້ອນເບີໂທລະສັບ"
            class="pl-10 pr-3 py-2.5 border-2 border-teal-600 rounded-lg w-full focus:outline-none" />
        </div>

        <!-- Input Password -->
        <div class="relative w-full mb-3">
          <div class="absolute inset-y-0 left-0 flex items-center pl-3">
            <svg class="w-5 h-5 text-teal-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 11c1.657 0 3-1.343 3-3V5a3 3 0 00-6 0v3c0 1.657 1.343 3 3 3z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M5 11h14v10H5z" />
            </svg>
          </div>

          <input type="password" placeholder="ປ້ອນລະຫັດຜ່ານ"
            class="pl-10 pr-3 py-2.5 border-2 border-teal-600 rounded-lg w-full focus:outline-none" />
        </div>

        <!-- Remember -->
        <div class="flex mb-3 items-center flex-row justify-end gap-2 w-full">
          <input type="checkbox" />
          <label>ສະແດງລະຫັດຜ່ານ</label>
        </div>

        <!-- Login Button -->
        <button class="p-3 btn rounded-lg w-full bg-linear-to-r from-teal-600 to-teal-800 mb-8
          text-xl font-bold text-white cursor-pointer hover:scale-95 transition flex items-center justify-center gap-2">

          <svg xmlns="http://www.w3.org/2000/svg" 
            class="w-6 h-6" fill="none" viewBox="0 0 24 24" 
            stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" 
              d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5m0 0l-5-5m5 5H3" />
          </svg>

          ເຂົ້າສູ່ລະບົບ
        </button>
        <div class="flex text-lg md:text-xl font-bold gap-2">
          <p>ຖ້າບໍ່ທັນມີບັນຊີ</p>
          <a class="text-blue-500" href="">ລົງທະບຽນ</a>
        </div>

      </div>
    `,
      didOpen: () => {
        const btn = document.querySelector('.btn');
        btn?.addEventListener("click", () => {
          window.location.href = "/admin-dashboard";
        })
      }
    });
  };
  return (
    <div className={`${notoLao.className} scroll-smooth`}>
      <MyNavbar />

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex flex-col justify-center items-center text-center text-white bg-linear-to-t from-teal-900 via-teal-950 to-white/20 overflow-hidden"
      >
        {/* Background Overlay */}
        <Image
          src="/images/education-bg.avif"
          alt="Hero Background"
          fill
          className="object-cover opacity-10"
        />

        {/* Content */}
        <div className="z-10 flex flex-col md:flex-row items-center justify-between max-w-6xl w-full px-8">
          {/* Left Text Section */}
          <div className="text-left space-y-6 md:w-1/2">
            <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-md">
              Kilteans Center
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-gray-100 drop-shadow-sm">
              ພັດທະນາທັກສະພາສາອັງກິດຂອງທ່ານ ດ້ວຍຫຼັກສູດທີ່ທັນສະໄໝ ແລະ ຄູຜູ້ຊຳນານດ້ານການສອນ.
            </p>
            <div className="flex justify-center md:justify-start">
              <button onClick={login} className="flex cursor-pointer bg-amber-600 hover:bg-amber-700 transition-all duration-300 px-8 py-3 rounded-full text-lg font-bold shadow-lg hover:shadow-amber-700/40">
                <LogIn />&nbsp;&nbsp;ເຂົ້າສູ່ລະບົບ
              </button>
            </div>
          </div>
          {/* Right Image Section */}
          <div className="mt-10 md:mt-0 md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:min-w-96 md:h-96 flex items-center justify-center">
              <img
                src="/images/english.webp"
                alt="Education Logo"
                className="w-full h-full object-contain drop-shadow-lg rounded-full border-8 border-teal-600"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Courses Section */}
      <section id="courses" className="py-20 px-6 md:px-20 bg-linear-to-b from-white to-teal-50">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-teal-700 mb-10">
          ຫຼັກສູດທີ່ມີໃຫ້ຮຽນ
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "English for Kids", desc: "ພັດທະນາທັກສະໃນວັຍເດັກ", img: "/images/English-for-kids.jpg" },
            { title: "IELTS Preparation", desc: "ຝຶກເພື່ອການສອບທີ່ແນ່ນອນ", img: "/images/ielts.webp" },
            { title: "Conversation Class", desc: "ຝຶກສົນທະນາໃນສະຖານະການຈິງ", img: "/images/iStock-902801564_master.webp" },
          ].map((course, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-xl hover:border-4 hover:border-teal-600 hover:shadow-2xl transition transform hover:scale-105 duration-500 overflow-hidden">
              <Image src={course.img} alt={course.title} width={400} height={350} className="w-full h-56 object-cover" />
              <div className="p-6 text-center space-y-2">
                <h3 className="text-2xl font-bold text-teal-700">{course.title}</h3>
                <p className="text-gray-600">{course.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Details Section */}
      <section
        id="details"
        className="py-20 bg-white px-6 md:px-20 flex flex-col md:flex-row items-center gap-10"
      >
        <div className="flex-1 space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold text-teal-700">ກ່ຽວກັບສູນສອນ</h2>
          <p className="text-gray-700 text-lg">
            Kilteans Center ເປັນສູນສອນພາສາອັງກິດທີ່ມີມາດຕະຖານສາກົນ ມີຫຼັກສູດທີ່ອອກແບບໂດຍຜູ້ຊຳນານ
            ເພື່ອສົ່ງເສີມການຮຽນຮູ້ຢ່າງມີປະສິດທິຜົນ ທັງດ້ານເວົ້າ, ຟັງ, ອ່ານ ແລະ ຂຽນ.
          </p>
          <ul className="list-disc list-inside text-gray-600">
            <li>ຄູຜູ້ຊຳນານຈາກຕ່າງປະເທດ</li>
            <li>ຫ້ອງຮຽນທັນສະໄໝ ແລະ ສະດວກສະບາຍ</li>
            <li>ຫຼັກສູດປັບໃຫ້ເໝາະກັບຜູ້ຮຽນ</li>
          </ul>
        </div>

        {/* ✅ Image container fixed */}
        <div className="w-full md:w-1/2 relative">
          <div className="relative w-full h-[250px] sm:h-[300px] md:h-[450px]">
            <Image
              src="/images/lessons-for-learning-english-conversation-1.webp"
              alt="Details"
              fill
              className="object-cover rounded-2xl shadow-lg"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="relative py-20 text-white text-center bg-teal-700">
        <Image src="/images/english-convo-group.jpeg" alt="Contact" fill className="object-cover opacity-20" />
        <div className="relative z-10 space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">ຕິດຕໍ່ພວກເຮົາ</h2>
          <p className="text-lg">ໂທ: +856 20 5555 1234 | Email: info@kilteanscenter.com</p>
          <button className="bg-amber-500 hover:bg-amber-600 px-6 py-3 rounded-xl font-semibold transition cursor-pointer">
            ຕິດຕໍ່ຕອນນີ້
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-teal-200 text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} Kilteans Center — All rights reserved.
      </footer>
    </div>
  );
}
