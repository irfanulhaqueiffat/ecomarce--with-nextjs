import Image from "next/image";
import Link from "next/link";
import Bag from '../../../public/Untitled.jpg'


export default function Home() {
  return (
    <div className="flex min-h-screen items-start justify-center bg-zinc-50 font-sans dark:bg-black py-12">
      <main className="w-full max-w-5xl px-6">
        <section className="mb-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-semibold">Featured products</h1>
            <p className="text-sm text-zinc-600"></p>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3,4,5,6].map((id) => (
            <Link
              key={id}
              href="/product"
              className="block rounded-lg border bg-white p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="h-40 w-full bg-zinc-100 flex items-center justify-center rounded-md mb-4">
                <Image src={Bag} alt="product" width={120} height={40} />
              </div>
              <h3 className="text-lg font-medium">Bag </h3>
              <p className="text-sm text-zinc-600 mt-2"> Rugged: durable, water-resistant canvas
    Light and spacious: with a capacity of 30 liters
    Resilient: strong leather and canvas straps .</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-semibold">tk490</span>
                <span className="text-sm text-zinc-500">View</span>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
