"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // icons from lucide-react

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-blue-600 text-white shadow-md">
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <div className="text-2xl font-bold">
          <Link href="/">CodeX</Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          <Link href="/" className="hover:text-gray-200">Home</Link>
          <Link href="/courses" className="hover:text-gray-200">Courses</Link>
          <Link href="/contact" className="hover:text-gray-200">Contact Us</Link>
        </div>

        {/* Login Button (Desktop) */}
        <div className="hidden md:block">
          <Link
            href="/login"
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
          >
            Login
          </Link>
        </div>

        {/* Hamburger Button (Mobile & Tablet) */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-700 text-white px-6 py-4 space-y-4">
          <Link href="/" className="block hover:text-gray-200" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/courses" className="block hover:text-gray-200" onClick={() => setIsOpen(false)}>Courses</Link>
          <Link href="/contact" className="block hover:text-gray-200" onClick={() => setIsOpen(false)}>Contact Us</Link>
          <Link
            href="/login"
            className="block bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 text-center"
            onClick={() => setIsOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </header>
  );
}
