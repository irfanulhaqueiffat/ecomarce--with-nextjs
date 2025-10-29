import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b bg-white/60 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">
          irfanStore
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/"  className="rounded-full bg-black text-white px-4 py-2 text-sm hover:opacity-95">
            Home
          </Link>
          <Link href="/product" className="rounded-full bg-black text-white px-4 py-2 text-sm hover:opacity-95">
            Product
          </Link>
        </nav>
      </div>
    </header>
  );
}