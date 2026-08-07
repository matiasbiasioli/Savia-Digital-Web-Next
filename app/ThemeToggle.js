// ============================================================
// app/ThemeToggle.js
// ------------------------------------------------------------
// "use client" es OBLIGATORIO acá. Marca este archivo como
// Client Component: se ejecuta también en el navegador (no
// solo en el servidor), porque necesita "useState" (recordar
// un valor que cambia) y "onClick" (reaccionar a una acción
// del usuario) — cosas que un Server Component no puede hacer.
// ============================================================
"use client";

import { useState } from "react";

export default function ThemeToggle() {
  // "isLight" es el ESTADO: un valor que React recuerda entre
  // renders, y que al cambiar, hace que el componente se vuelva
  // a dibujar solo. Arranca en "false" (tema oscuro por defecto).
  const [isLight, setIsLight] = useState(false);

  function toggleTheme(event) {
    // Tomamos la posición X/Y exacta del click en el botón —
    // ahí es donde tiene que "nacer" el círculo de la animación.
    const x = event.clientX;
    const y = event.clientY;

    // Función que hace el cambio real: agrega o saca la clase
    // "light" del <html>. La separamos aparte porque la vamos
    // a llamar DENTRO de startViewTransition más abajo.
    function applyTheme() {
      document.documentElement.classList.toggle("light");
      setIsLight((prev) => !prev);
    }

    // Si el navegador NO soporta la View Transitions API
    // (Firefox/Safari viejos), aplicamos el cambio de una,
    // sin animación — el sitio sigue funcionando igual, solo
    // que sin el efecto circular.
    if (!document.startViewTransition) {
      applyTheme();
      return;
    }

    // Acá está la magia: startViewTransition le dice al navegador
    // "voy a cambiar algo visual, sacá una foto del antes, aplicá
    // el cambio, sacá una foto del después, y andá animando entre
    // ambas". Nosotros solo definimos el "clip-path" circular que
    // crece desde el punto del click — el resto lo hace el CSS
    // de más abajo (::view-transition-new).
    const transition = document.startViewTransition(() => {
      applyTheme();
    });

    transition.ready.then(() => {
      // Calculamos el radio máximo que necesita el círculo para
      // cubrir toda la pantalla desde el punto del click (la
      // esquina más lejana define ese radio).
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: "ease-in-out",
          // Le decimos qué "capa" de la transición animar: la
          // vista NUEVA (el tema al que estamos yendo) crece
          // como un círculo sobre la vista vieja.
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label="Cambiar tema claro/oscuro"
      className="p-2 rounded-full hover:bg-neutral-800 hover:text-white transition-colors cursor-pointer"
    >
      {/* Mostramos un ícono distinto según el tema actual:
          sol si estamos en modo claro, luna si estamos en oscuro. */}
      {isLight ? (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.36 6.36l-.7-.7M6.34 6.34l-.7-.7m12.02 0l-.7.7M6.34 17.66l-.7.7M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )}
    </button>
  );
}