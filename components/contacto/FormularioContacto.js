"use client";

import { useState } from "react";

export default function FormularioContacto() {
  const [form, setForm] = useState({ nombre: "", contacto: "", mensaje: "" });
  // "estado" controla qué le mostramos al usuario: idle (normal),
  // enviando (mientras esperamos la respuesta del servidor),
  // exito o error (según cómo terminó)
  const [estado, setEstado] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault(); // evita que el navegador recargue la página
    setEstado("enviando");

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setEstado("exito");
      setForm({ nombre: "", contacto: "", mensaje: "" });
    } catch {
      setEstado("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-surface-border bg-surface p-8 space-y-4">
      <input
        type="text"
        placeholder="Tu nombre"
        required
        value={form.nombre}
        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
        className="w-full rounded-lg bg-background border border-surface-border px-4 py-3 text-sm outline-none focus:border-savia-cyan"
      />
      <input
        type="text"
        placeholder="Tu WhatsApp o mail"
        required
        value={form.contacto}
        onChange={(e) => setForm({ ...form, contacto: e.target.value })}
        className="w-full rounded-lg bg-background border border-surface-border px-4 py-3 text-sm outline-none focus:border-savia-cyan"
      />
      <textarea
        placeholder="Contanos en una línea qué necesitás"
        required
        rows={3}
        value={form.mensaje}
        onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
        className="w-full rounded-lg bg-background border border-surface-border px-4 py-3 text-sm outline-none focus:border-savia-cyan resize-none"
      />

      <button
        type="submit"
        disabled={estado === "enviando"}
        className="w-full rounded-lg bg-savia-violet text-white font-medium py-3 hover:bg-savia-violet-dark transition-colors cursor-pointer disabled:opacity-50"
      >
        {estado === "enviando" ? "Enviando..." : "Enviar y listo"}
      </button>

      {estado === "exito" && (
        <p className="text-sm text-savia-cyan text-center">¡Listo! Te contestamos a la brevedad.</p>
      )}
      {estado === "error" && (
        <p className="text-sm text-red-400 text-center">Algo falló, probá de nuevo o escribinos por WhatsApp.</p>
      )}
    </form>
  );
}