import Link from "next/link";
import Image from "next/image";
import bag from '../../../public/Untitled.jpg';
export default function ProductPage() {
  return (
    <div className="min-h-screen bg-zinc-50 py-12">
      <main className="mx-auto max-w-4xl px-6">
        <div className="mb-6">
          <Link href="/" className="text-sm text-zinc-600 hover:underline">
            ← Return To Home
          </Link>
        </div>

        <div className="bg-white rounded-lg p-6 shadow">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="lg:w-1/2 flex items-center justify-center bg-zinc-100 rounded-md p-4">
              <Image src={bag} alt="Product image" width={240} height={80} />
            </div>
            <div className="lg:w-1/2">
              <h1 className="text-2xl font-semibold mb-2">Bag</h1>
              <p className="text-zinc-600 mb-4">    Rugged: durable, water-resistant canvas
    Light and spacious: with a capacity of 30 liters
    Resilient: strong leather and canvas straps.</p>
              <div className="text-xl font-bold mb-4">tk490</div>
              <div className="flex gap-3">
                <button className="rounded-md bg-black text-white px-4 py-2">Add to cart</button>
                <button className="rounded-md border px-4 py-2">Wishlist</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
