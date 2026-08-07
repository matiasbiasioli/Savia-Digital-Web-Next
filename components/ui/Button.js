// Componente de botón reusable con 2 variantes visuales.
// con este componente se edita en UN solo lugar y se aplica en todos los usos.
// ============================================================

// Diccionario de variantes: cada clave es un estilo distinto de
// botón. Separar los estilos así (en vez de "if/else" repetidos)
// es un patrón común y fácil de extender: el día de mañana que
// necesites una tercera variante, solo agregás una clave más.
const variantes = {
  primary:
    "bg-savia-violet text-white hover:bg-savia-violet-dark",
  secondary:
    "border border-neutral-700 hover:border-savia-cyan hover:text-savia-cyan",
};

// "as" nos deja elegir si este botón se renderiza como <a> (link,
// para navegación) o como <button> (para acciones, ej. un submit
// de formulario más adelante). Por defecto es <button>.
// "..." (rest props) junta todo lo demás que le pasen (href,
// target, onClick, etc.) y se lo reenvía al elemento final —
// así el componente es flexible sin tener que declarar cada
// prop posible a mano.
export default function Button({
  children,
  variant = "primary",
  as: Component = "button",
  className = "",
  ...props
}) {
  return (
    <Component
      className={`rounded-full px-6 py-3 text-center font-medium transition-colors ${variantes[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}