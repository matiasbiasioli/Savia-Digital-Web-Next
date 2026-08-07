// Simula una ventana de navegador alrededor de una captura:
// 3 puntitos (semáforo) + barra de URL falsa arriba de la imagen
export default function BrowserFrame({ url, imagen, alt, className = "" }) {
  return (
    <div className={`rounded-xl border border-surface-border bg-surface overflow-hidden shadow-2xl ${className}`}>
      {/* Barra superior falsa */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-surface-border">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
        </div>
        <span className="text-xs text-foreground/40 ml-2 truncate">{url}</span>
      </div>
      <img src={imagen} alt={alt} className="w-full h-auto object-cover object-top" />
    </div>
  );
}