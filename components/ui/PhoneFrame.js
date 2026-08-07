// Marco de celular reusable. Ya lo repetimos "a mano" en 2
// lugares (Responsive del home, Hero de Tiendas Online) — a la
// tercera vez, corresponde centralizarlo.
export default function PhoneFrame({ imagen, alt, className = "" }) {
  return (
    <div className={`rounded-3xl border-4 border-neutral-700 bg-neutral-900 overflow-hidden aspect-[9/19] shadow-2xl ${className}`}>
      <img src={imagen} alt={alt} className="w-full h-full object-cover object-top" />
    </div>
  );
}