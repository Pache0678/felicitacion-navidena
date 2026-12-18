import { useState } from "react";

export default function Regalo({ deseos = [] }) {
  const [abierto, setAbierto] = useState(false);
  const [indice, setIndice] = useState(0);

  const otro = () => setIndice((i) => (i + 1) % deseos.length);

  return (
    <div className="regalo">
      <button
        className="regalo-boton"
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        aria-label={abierto ? "Cerrar el regalo" : "Abrir el regalo"}
      >
        <svg viewBox="0 0 200 190" aria-hidden="true">
          <rect x="40" y="90" width="120" height="90" fill="#b3202a" stroke="#1d2a44" strokeWidth="4" />
          <rect x="92" y="90" width="16" height="90" fill="#f0b429" stroke="#1d2a44" strokeWidth="3" />
          <g className={abierto ? "tapa abierta" : "tapa"}>
            <rect x="30" y="68" width="140" height="28" fill="#c93a44" stroke="#1d2a44" strokeWidth="4" />
            <rect x="92" y="68" width="16" height="28" fill="#f0b429" stroke="#1d2a44" strokeWidth="3" />
            <ellipse cx="78" cy="58" rx="20" ry="12" fill="#f0b429" stroke="#1d2a44" strokeWidth="3" transform="rotate(-20 78 58)" />
            <ellipse cx="122" cy="58" rx="20" ry="12" fill="#f0b429" stroke="#1d2a44" strokeWidth="3" transform="rotate(20 122 58)" />
            <circle cx="100" cy="62" r="8" fill="#f7efe0" stroke="#1d2a44" strokeWidth="3" />
          </g>
        </svg>
        <span>{abierto ? "Cerrar" : "Ábrelo"}</span>
      </button>

      {abierto && deseos.length > 0 && (
        <div className="regalo-nota">
          <p>{deseos[indice]}</p>
          {deseos.length > 1 && (
            <button className="boton" onClick={otro}>Otro deseo</button>
          )}
        </div>
      )}

      <style>{`
        .regalo { display: grid; justify-items: center; gap: 1rem; }
        .regalo-boton {
          font: inherit;
          font-weight: 700;
          color: var(--crema);
          background: none;
          border: 0;
          padding: 0;
          cursor: pointer;
          display: grid;
          justify-items: center;
          gap: 0.3rem;
        }
        .regalo-boton svg { width: 170px; height: auto; overflow: visible; }
        .tapa {
          transform-box: fill-box;
          transform-origin: left bottom;
          transition: transform 0.35s ease;
        }
        .tapa.abierta { transform: translate(18px, -44px) rotate(14deg); }
        .regalo-nota {
          background: var(--crema);
          color: var(--tinta);
          border-radius: 12px;
          padding: 1rem 1.2rem;
          text-align: center;
          display: grid;
          gap: 0.8rem;
          max-width: 320px;
        }
        .regalo-nota p { margin: 0; font-size: 1.1rem; font-weight: 600; }
        @media (prefers-reduced-motion: reduce) {
          .tapa { transition: none; }
        }
      `}</style>
    </div>
  );
}