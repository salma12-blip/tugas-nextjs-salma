import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center">
      <main className="bg-white shadow-2xl rounded-2xl p-10 text-center max-w-lg">
        
        <Image
          src="/next.svg"
          alt="Next.js Logo"
          width={120}
          height={30}
          className="mx-auto mb-6"
        />

        <h1 className="text-4xl font-bold text-purple-700 mb-4">
          Selamat Datang
        </h1>

        <p className="text-lg text-gray-700 mb-2">
          Nama: <span className="font-semibold text-pink-600">Salma Adinda Aishella</span>
        </p>

        <p className="text-lg text-gray-700 mb-6">
          Mata Kuliah: <span className="font-semibold text-blue-600">Pemrograman Web II</span>
        </p>

        <div className="flex justify-center gap-4 flex-wrap">

          <a
            href="/about"
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            Halaman About
          </a>

          <a
            href="/profile"
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Profile
          </a>

          <a
            href="https://nextjs.org"
            className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition"
            target="_blank"
          >
            Belajar Next.js
          </a>

        </div>

      </main>
    </div>
  );
}