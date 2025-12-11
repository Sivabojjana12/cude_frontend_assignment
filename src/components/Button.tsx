// src/components/Button.tsx
import React from 'react';
export default function Button({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return <button onClick={onClick} className="bg-blue-600 text-white px-4 py-2 rounded">{children}</button>;
}
