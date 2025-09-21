import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      {/* Navbar dari Flowbite */}
      <Navbar />

      {/* Konten tambahan di homepage */}
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-4xl font-bold mb-4">Welcome to Praktikum 2</h1>
        <p className="text-gray-600">
          Ini adalah halaman utama dengan Next.js + Tailwind + Flowbite
        </p>
      </div>
    </>
  );
}
