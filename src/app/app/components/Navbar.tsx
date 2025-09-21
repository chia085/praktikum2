"use client";

export default function Navbar() {
  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            Praktikum2
          </span>
        </a>
        <div className="w-auto">
          <ul className="font-medium flex space-x-8">
            <li><a href="/" className="text-gray-900 dark:text-white">Home</a></li>
            <li><a href="/blog/1" className="text-gray-900 dark:text-white">Blog</a></li>
            <li><a href="/about" className="text-gray-900 dark:text-white">About</a></li>
            <li><a href="/contact" className="text-gray-900 dark:text-white">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}