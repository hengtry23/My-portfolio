import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 items-center gap-12 overflow-hidden"
    >
      {/* PRO MODERN BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-[#070b14] overflow-hidden">

        {/* Floating blobs */}
        <div className="absolute top-[-120px] left-[-120px] w-[450px] h-[450px] bg-cyan-500 rounded-full blur-[140px] opacity-30 animate-float1"></div>

        <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] bg-purple-600 rounded-full blur-[160px] opacity-30 animate-float2"></div>

        <div className="absolute top-[30%] left-[45%] w-[350px] h-[350px] bg-pink-500 rounded-full blur-[150px] opacity-20 animate-float3"></div>

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:22px_22px]"></div>
      </div>

      {/* LEFT CONTENT */}
      <div>
        <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text">
            Hi, I’m
          </span>{" "}
          <span className="text-white">Sambath Hengtry</span>
        </h2>

        <p className="text-slate-300 mt-5 text-lg">
          🚀 Student Developer building modern and colorful web apps using Next.js, Tailwind CSS, and creative UI design.
        </p>

        {/* BUTTONS */}
        <div className="flex gap-4 mt-7">
          <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:scale-105 transition rounded-2xl shadow-lg shadow-cyan-500/30">
            Download CV
          </button>

          <button className="px-6 py-3 border border-white/20 text-white rounded-2xl hover:bg-white/10 transition">
            Contact Me
          </button>
        </div>

        {/* SKILLS */}
        <div className="flex gap-3 mt-6 flex-wrap">
          <span className="px-3 py-1 text-sm bg-cyan-500/20 text-cyan-300 rounded-full">
            Next.js
          </span>
          <span className="px-3 py-1 text-sm bg-purple-500/20 text-purple-300 rounded-full">
            Tailwind CSS
          </span>
          <span className="px-3 py-1 text-sm bg-pink-500/20 text-pink-300 rounded-full">
            UI Design
          </span>
        </div>
      </div>

      {/* RIGHT IMAGE */}
<div className="flex justify-center items-center relative">

  {/* floating glow background */}
  <div className="absolute w-[340px] h-[340px] rounded-full bg-gradient-to-tr from-cyan-500 via-purple-500 to-pink-500 blur-3xl opacity-40 animate-pulse"></div>

  {/* orbit circles decoration */}
  <div className="absolute w-[260px] h-[260px] rounded-full border border-white/10"></div>
  <div className="absolute w-[320px] h-[320px] rounded-full border border-white/5"></div>

  {/* small floating dots */}
  <div className="absolute top-10 left-10 w-3 h-3 bg-cyan-400 rounded-full animate-bounce"></div>
  <div className="absolute bottom-12 right-14 w-2 h-2 bg-pink-400 rounded-full animate-ping"></div>
  <div className="absolute top-20 right-10 w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>

  {/* MAIN PROFILE */}
  <div className="relative z-10 p-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">

    <Image
      src="/profile.jpg"
      width={200}
      height={200}
      alt="Profile"
      className="rounded-full object-cover border-4 border-white/20 hover:scale-110 transition duration-500"
    />
  </div>

  {/* NAME TAG (sticker style) */}
  <div className="absolute -bottom-6 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm text-cyan-300 shadow-lg">
    👨‍💻 Developer
  </div>

</div>
    </section>
  );
}