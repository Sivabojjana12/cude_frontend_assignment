// src/App.tsx
import React from 'react';
import ProductGallery from './components/ProductGallery';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow">
        <div className="container-max flex items-center justify-between h-16 mx-auto">
          <div className="flex items-center gap-3">
            <img src={new URL('./assets/logo.jpeg', import.meta.url).href} alt="GTG Logo" className="h-9 w-auto"/>
            <span className="font-semibold">GTG Perfumes</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm text-gray-700">
            <a href="#product" className="hover:text-black">Product</a>
            <a href="#stats" className="hover:text-black">Stats</a>
            <a href="#specs" className="hover:text-black">Specs</a>
          </nav>
        </div>
      </header>

      <main className="py-8">
        <section className="container-max mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl font-bold mb-3">GTG Perfumes — Signature</h1>
              <p className="text-gray-600 mb-4">Experience a bold, long-lasting fragrance handcrafted for modern tastes.</p>
              <a href="#product" className="inline-block bg-blue-600 text-white px-4 py-2 rounded shadow">Explore product</a>
            </div>
            <div className="w-full">
              <img src={new URL('./assets/hero.jpeg', import.meta.url).href} alt="hero" className="rounded-xl shadow-lg w-full object-cover" />
            </div>
          </div>
        </section>

        <section id="product" className="container-max mx-auto px-4 mt-10">
          <ProductGallery />
        </section>
      </main>

      <footer className="border-t py-6 mt-12">
        <div className="container-max mx-auto px-4 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} GTG Perfumes
        </div>
      </footer>
    </div>
  );
}
