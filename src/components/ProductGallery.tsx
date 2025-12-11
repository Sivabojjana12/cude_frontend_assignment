// src/components/ProductGallery.tsx
import React, { useEffect, useState, useRef } from 'react';

const images = [
  new URL('../assets/product-1.jpg', import.meta.url).href,
  new URL('../assets/product-2.jpg', import.meta.url).href,
  new URL('../assets/product-3.jpg', import.meta.url).href
];
const thumbs = [
  new URL('../assets/thumb-1.jpg', import.meta.url).href,
  new URL('../assets/thumb-2.jpg', import.meta.url).href,
  new URL('../assets/thumb-1.jpg', import.meta.url).href
];

export default function ProductGallery() {
  const [index, setIndex] = useState(0);
  const [fragrance, setFragrance] = useState('original');
  const [purchase, setPurchase] = useState('single');
  const [countsStarted, setCountsStarted] = useState(false);
  const countersRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setIndex(i => (i - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') setIndex(i => (i + 1) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // intersection observer for counters
  useEffect(() => {
    if (!countersRef.current) return;
    const el = countersRef.current;
    const obs = new IntersectionObserver(entries => {
      for (const ent of entries) {
        if (ent.isIntersecting) setCountsStarted(true);
      }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // count helper
  const Counter: React.FC<{ target: number }> = ({ target }) => {
    const [val, setVal] = useState(0);
    useEffect(() => {
      if (!countsStarted) return;
      let current = 0;
      const step = Math.max(1, Math.floor(target / 60));
      const id = setInterval(() => {
        current += step;
        if (current >= target) {
          setVal(target);
          clearInterval(id);
        } else {
          setVal(current);
        }
      }, 16);
      return () => clearInterval(id);
    }, [countsStarted, target]);
    return <div className="text-3xl font-bold text-blue-600">{val}%</div>;
  };

  function prev() { setIndex(i => (i - 1 + images.length) % images.length); }
  function next() { setIndex(i => (i + 1) % images.length); }

  const addToCartUrl = new URL('https://example.com/cart');
  addToCartUrl.searchParams.set('fragrance', fragrance);
  addToCartUrl.searchParams.set('type', purchase);

  return (
    <div className="grid md:grid-cols-[1fr,320px] gap-8">
      <div className="bg-white rounded-xl p-4 shadow">
        <div className="relative">
          <button aria-label="Previous" onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow">‹</button>
          <img src={images[index]} alt={`Product ${index + 1}`} className="w-full rounded-lg mx-auto object-cover" />
          <button aria-label="Next" onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full shadow">›</button>
        </div>

        <div className="flex justify-center gap-3 mt-4">
          {images.map((_, i) => (
            <button key={i} aria-label={`Go to ${i+1}`} onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full ${i===index ? 'bg-blue-600' : 'bg-gray-300'}`}></button>
          ))}
        </div>

        <ul className="flex gap-3 mt-4 justify-center">
          {thumbs.map((t, i) => (
            <li key={i}>
              <img src={t} alt={`Thumb ${i+1}`} onClick={() => setIndex(i)}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer ${i===index ? 'ring-2 ring-blue-500' : ''}`} />
            </li>
          ))}
        </ul>
      </div>

      <aside className="bg-white rounded-xl p-6 shadow flex flex-col gap-4">
        <h2 className="text-xl font-semibold">GTG Perfumes — Signature</h2>
        <div className="text-2xl font-bold">₹ 2,499</div>

        <fieldset>
          <legend className="text-sm font-medium mb-2">Fragrance</legend>
          <div className="flex gap-3">
            <label className="flex items-center gap-2"><input type="radio" name="frag" value="original" checked={fragrance==='original'} onChange={() => setFragrance('original')} />Original</label>
            <label className="flex items-center gap-2"><input type="radio" name="frag" value="rose" checked={fragrance==='rose'} onChange={() => setFragrance('rose')} />Rose</label>
            <label className="flex items-center gap-2"><input type="radio" name="frag" value="ocean" checked={fragrance==='ocean'} onChange={() => setFragrance('ocean')} />Ocean</label>
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-medium mb-2 mt-3">Purchase type</legend>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2"><input type="radio" name="purchase" value="single" checked={purchase==='single'} onChange={() => setPurchase('single')} />Single Subscription</label>
            <label className="flex items-center gap-2"><input type="radio" name="purchase" value="double" checked={purchase==='double'} onChange={() => setPurchase('double')} />Double Subscription</label>
            <label className="flex items-center gap-2"><input type="radio" name="purchase" value="one-time" checked={purchase==='one-time'} onChange={() => setPurchase('one-time')} />One Time</label>
          </div>
        </fieldset>

        {/* Subscription detail */}
        <div className="mt-2">
          {purchase === 'single' && <div className="p-3 bg-gray-50 rounded">Single: 1 bottle monthly.</div>}
          {purchase === 'double' && <div className="p-3 bg-gray-50 rounded">Double: 2 bottles every 2 months.</div>}
          {purchase === 'one-time' && <div className="p-3 bg-gray-50 rounded">One-time purchase.</div>}
        </div>

        <a href={addToCartUrl.toString()} target="_blank" rel="noreferrer" className="mt-3 bg-blue-600 text-white px-4 py-2 rounded text-center">Add to cart — {fragrance} / {purchase}</a>

        <div className="mt-6" ref={countersRef}>
          <h3 className="text-sm font-medium mb-2">Our Impact</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-50 rounded p-3 text-center">
              <Counter target={84} />
              <div className="text-xs text-gray-600">Customer satisfaction</div>
            </div>
            <div className="bg-gray-50 rounded p-3 text-center">
              <Counter target={78} />
              <div className="text-xs text-gray-600">Repeat purchases</div>
            </div>
            <div className="bg-gray-50 rounded p-3 text-center">
              <Counter target={91} />
              <div className="text-xs text-gray-600">Positive reviews</div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="font-medium">Specifications</h4>
          <table className="w-full text-sm mt-2">
            <thead>
              <tr className="text-left text-xs text-gray-600">
                <th className="pb-2">Feature</th>
                <th className="pb-2">Detail</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t"><td className="py-2">Volume</td><td className="py-2">50ml</td></tr>
              <tr className="border-t"><td className="py-2">Ingredients</td><td className="py-2">Ethanol, Fragrance oils</td></tr>
              <tr className="border-t"><td className="py-2">Shelf life</td><td className="py-2">36 months</td></tr>
            </tbody>
          </table>
        </div>
      </aside>
    </div>
  );
}
