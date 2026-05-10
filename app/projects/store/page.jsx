import Link from "next/link";

export default function StorePage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <Link href="/" className="text-cyan-400">← Back Home</Link>

      <h1 className="text-5xl font-bold mt-6">E-Commerce Store</h1>
      <img src="/images/store.jpg" className="rounded-3xl mt-8 w-full max-w-4xl" />

      <p className="mt-6 text-slate-300">
        Shopping website with cart, checkout, and product UI.
      </p>
    </main>
  );
}