"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useEffect } from "react";

export default function GraduationInvite() {
  // Hiệu ứng pháo giấy khi mở trang
  useEffect(() => {
    import("canvas-confetti").then((confetti) => {
      confetti.default({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.7 },
      });
    });
  }, []);

  // Hiệu ứng nền gradient động
  useEffect(() => {
    const body = document.querySelector("body");
    if (body) {
      body.classList.add("animated-bg");
    }
  }, []);

  const handleImageClick = async () => {
    const confetti = (await import("canvas-confetti")).default;
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#a855f7", "#ec4899", "#facc15", "#ffffff"],
    });
  };

  return (
    <main className="relative flex flex-col items-center text-center min-h-screen px-4 py-10 overflow-hidden">
      {/* Glow effect */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-100 via-pink-100 to-white animate-gradient-move" />

      {/* Ảnh người được mời */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-6 flex flex-col items-center"
      >
        <div className="relative w-44 h-44 rounded-full overflow-hidden shadow-xl border-4 border-pink-300 flex justify-center items-center bg-white/20 backdrop-blur-sm">
          <Image
            src="/picture.png"
            alt="Ảnh người bạn"
            width={176}
            height={176}
            className="object-cover object-[58%_50%]" // căn ảnh sang phải một chút
          />
        </div>

        <h1
          className="text-3xl sm:text-4xl font-bold mt-5 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent 
    drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)]"
        >
          Thiệp mời tốt nghiệp 🎓
        </h1>

        <p className="text-gray-600 mt-1 italic">Dành cho người bạn đặc biệt</p>
        <p className="text-2xl font-semibold mt-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-400">
          Ngô Ngọc Kim Cương
        </p>
      </motion.div>

      {/* Thông tin buổi lễ */}
      <motion.section
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="bg-white/80 backdrop-blur-md shadow-lg rounded-2xl p-6 max-w-md w-full mb-6 animate-pulse-glow"
      >
        <h2 className="text-lg font-semibold text-purple-600 mb-3">
          Thông tin buổi lễ
        </h2>
        <p>
          <strong>Thời gian:</strong> 12h30 - 13h30, ngày 21/11/2025
        </p>
        <p>
          <strong>Khung giờ trao bằng trong hội trường:</strong> 11:40 - 12:20
        </p>
        <p className="flex items-center justify-center gap-2 mt-1">
          <strong>Địa điểm:</strong>{" "}
          <a
            href="https://maps.app.goo.gl/9j5zmiiUuAHd5sw39"
            target="_blank"
            className="text-pink-600 underline hover:text-pink-700 flex items-center gap-1"
          >
            <MapPin size={16} /> Trường Đại học FPT HCM
          </a>
        </p>
        <p>
          <strong>Khoa:</strong> Công nghệ Thông tin
        </p>
      </motion.section>

      {/* Lời cảm ơn */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="max-w-md text-gray-700 mb-6 leading-relaxed"
      >
        <p>
          Cảm ơn bạn vì đã luôn đồng hành, chia sẻ và động viên mình trong suốt
          quãng thời gian học tập vừa qua. Ngày tốt nghiệp này sẽ càng ý nghĩa
          hơn nếu có bạn cùng chung vui. 🌸
        </p>
      </motion.section>

      {/* Lời chúc */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-5 shadow-md max-w-md border border-purple-200"
      >
        <p className="text-purple-700 font-medium leading-relaxed">
          Rất mong được gặp bạn trong buổi lễ! 💜 Sự hiện diện của bạn là món
          quà tuyệt vời nhất!
        </p>
      </motion.section>

      {/* Quote cuối */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="text-gray-500 italic mt-8 text-sm"
      >
        “Mỗi hành trình kết thúc là khởi đầu cho một ước mơ mới.” ✨
      </motion.p>
    </main>
  );
}
