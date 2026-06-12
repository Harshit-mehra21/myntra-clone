export default function Hero() {
  return (
    <section className="bg-pink-100 h-screen flex flex-col items-center justify-center text-center px-4">

      <h1 className="text-6xl md:text-7xl font-bold text-pink-600">
        Fashion For Everyone
      </h1>

      <p className="mt-6 text-lg md:text-2xl text-gray-700 max-w-2xl">
        Discover premium fashion, trendy styles, and exclusive collections.
      </p>

      <button className="mt-8 bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition">
        Shop Now
      </button>

    </section>
  );
}