"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navbar line */}
      <div className="flex items-center justify-between bg-white shadow-md px-6 py-4">
        {/* Left side pic */}
        <div className="w-14 h-14 relative">
          <Image
            src="/profile.jpg" // apni pic public folder me rakho
            alt="Nimra Tabbassum"
            fill
            className="object-cover rounded-full"
          />
        </div>

        {/* Center name */}
        <h1 className="text-xl font-bold text-gray-900 absolute left-1/2 transform -translate-x-1/2">
          Nimra Tabbassum
        </h1>
      </div>

      {/* Second line: introduction */}
      <div className="px-6 py-4 text-center">
        <p className="text-gray-700 text-lg">
          I am an <span className="font-semibold">AI student</span> exploring 
          modern technologies and building creative projects.
        </p>
      </div>
    </div>
  );
}
