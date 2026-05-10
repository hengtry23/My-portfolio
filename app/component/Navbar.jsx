export default function Navbar() {
  return (
    <header className="border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between">
        <h1 className="text-white font-bold text-xl">My Portfolio</h1>
        <nav className="flex gap-6 text-slate-300">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

