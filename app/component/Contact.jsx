export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-12 text-white">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>
      <form className="grid gap-4">
        <input className="p-3 rounded-xl bg-slate-900" placeholder="Name" />
        <input className="p-3 rounded-xl bg-slate-900" placeholder="Email" />
        <textarea className="p-3 rounded-xl bg-slate-900" placeholder="Message" />
        <button className="bg-cyan-500 py-3 rounded-xl">Send</button>
      </form>
    </section>
  );
}