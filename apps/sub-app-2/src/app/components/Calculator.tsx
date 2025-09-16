"use client";
import { useState } from 'react';

export default function Calculator() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  return (
    <div style={{ marginTop: 32, padding: 16, border: '1px solid #eee', borderRadius: 8 }}>
      <h3>Calculator</h3>
      <div style={{ display: 'flex', gap: 8 }}>
        <input type="number" value={a} onChange={e => setA(Number(e.target.value))} style={{ width: 80 }} />
        <span>+</span>
        <input type="number" value={b} onChange={e => setB(Number(e.target.value))} style={{ width: 80 }} />
        <span>=</span>
        <span style={{ fontWeight: 'bold' }}>{a + b}</span>
      </div>
    </div>
  );
}
