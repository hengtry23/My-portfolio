import Link from "next/link";

export default function RacingPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <Link href="/" className="text-cyan-400">← Back Home</Link>

      <h1 className="text-5xl font-bold mt-6">Car Racing Game</h1>
      <p className="text-slate-400 mt-4">
        Python game built using Pygame.
      </p>

      <img src="/images/racing.jpg" className="rounded-3xl mt-8 w-full max-w-4xl" />

      <ul className="mt-10 space-y-2 text-slate-300">
        <li>✔ Coins system</li>
        <li>✔ Score system</li>
        <li>✔ Enemy cars</li>
        <li>✔ Game over animation</li>
      </ul>
    </main>
  );
}