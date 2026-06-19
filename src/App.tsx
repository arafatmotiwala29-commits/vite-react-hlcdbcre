import React, { useState } from 'react';

const COFFEE_MENU = [
  { id: 1, name: "Signature Cold Brew", category: "Cold Coffee", origin: "Ethiopia", price: 5.50, image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500" },
  { id: 2, name: "Velvet Flat White", category: "Hot Espresso", origin: "Colombia", price: 4.75, image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=500" },
  { id: 3, name: "Kyoto Drip Espresso", category: "Specialty", origin: "Sumatra", price: 6.25, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500" }
];

export default function App() {
  const [menu] = useState(COFFEE_MENU);
  const [tipPercentage, setTipPercentage] = useState(15);
  const [quantity, setQuantity] = useState(1);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', backgroundColor: '#120f0e', color: '#f5efe6', minHeight: '100vh' }}>
      {/* Navigation */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: '#1c1412', borderBottom: '1px solid #2c1e1b' }}>
        <h3 style={{ margin: 0, color: '#d9a066', letterSpacing: '1px' }}>APEX ROAST LAB</h3>
        <span style={{ fontSize: '12px', color: '#a8928a' }}>ID: P26224</span>
      </nav>

      {/* Hero Section */}
      <div style={{ textAlign: 'center', padding: '30px 20px 10px 20px' }}>
        <span style={{ backgroundColor: '#2c1e1b', color: '#d9a066', padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' }}>
          STEM111 Final Submission — Arafat Anis
        </span>
        <h1 style={{ fontSize: '2rem', margin: '15px 0 10px 0' }}>Interactive Cafe Interface</h1>
      </div>

      {/* Dynamic Calculator Controls */}
      <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '20px', backgroundColor: '#1c1412', padding: '15px', borderRadius: '12px', border: '1px solid #2c1e1b' }}>
          <h2 style={{ margin: '0 0 12px 0', color: '#d9a066', fontSize: '1.2rem' }}>Live Order Calculations</h2>
          <div style={{ display: 'flex', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: '#a8928a', marginBottom: '4px' }}>Quantity</label>
              <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))} style={{ backgroundColor: '#120f0e', border: '1px solid #3d2b27', color: '#fff', padding: '8px', borderRadius: '6px', width: '60px', textAlign: 'center' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', color: '#a8928a', marginBottom: '4px' }}>Select Tip</label>
              <select value={tipPercentage} onChange={(e) => setTipPercentage(Number(e.target.value))} style={{ backgroundColor: '#120f0e', border: '1px solid #3d2b27', color: '#fff', padding: '8px', borderRadius: '6px', width: '90px' }}>
                <option value="15">15% Tip</option>
                <option value="20">20% Tip</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Menu Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {menu.map(item => {
            const subtotal = item.price * quantity;
            const tax = subtotal * 0.0825;
            const tip = subtotal * (tipPercentage / 100);
            const total = subtotal + tax + tip;

            return (
              <div key={item.id} style={{ backgroundColor: '#1c1412', borderRadius: '14px', overflow: 'hidden', border: '1px solid #2c1e1b' }}>
                <img src={item.image} alt={item.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                <div style={{ padding: '20px' }}>
                  <span style={{ fontSize: '10px', backgroundColor: '#d9a066', color: '#120f0e', padding: '3px 8px', borderRadius: '4px', fontWeight: '700' }}>{item.category}</span>
                  <h3 style={{ margin: '10px 0 4px 0', color: '#f5efe6' }}>{item.name}</h3>
                  <p style={{ color: '#a8928a', fontSize: '13px', margin: '0 0 15px 0' }}>Origin: {item.origin}</p>
                  
                  <div style={{ borderTop: '1px solid #2c1e1b', paddingTop: '12px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#a8928a' }}>Unit Price:</span><span>${item.price.toFixed(2)}</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#a8928a' }}>Subtotal ({quantity}x):</span><span>${subtotal.toFixed(2)}</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', color: '#d9a066', marginTop: '4px', fontSize: '15px' }}>
                      <span>Landed Estimate:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
