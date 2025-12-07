/**
 * Tarjeta personalizable
 * @param {children} children Elementos HTML.
 * @param {className} className Clases Tailwind
 * @returns 
 */
export default function Card({ children, className=""}) {
  return (
    <div className={`md:w-fit h-fit rounded-xl shadow bg-gray-800 border-gray-800 border ${className}`}>
      {children}
    </div>
  );
}
