/**
 * Barra de búsqueda de pokemons, recibe tanto nombre como ID.
 * @param {string} onSearch Envia el valor dentro del la barra de búsqueda.
 * @returns
 */
export default function PokeSearchBar({ onSearch }) {
  /**
   * Recibe el valor ingresado en la barra de búsqueda, lo transforma a minúscula.
   * Establece el valor de `onSearch` al valor en la barra de búsqueda.
   * @param {string} respuesta Nombre o ID del pokemon.
   * @returns
   */
  function searchMon(respuesta) {
    const value = respuesta.toLowerCase().trim();
    if (!value) return;
    onSearch(value);
  }

  return (
    <div className="w-3/4">
      <h1 className="text-xl">Buscar un pokemon por nombre o ID</h1>
      <input
        type="text"
        name="pokemon"
        id="searchbar"
        placeholder="Charmander o 4"
        className="border rounded-md bg-black border-gray-600 p-2 w-full"
        onKeyUp={(e) => {
          e.key === "Enter" ? searchMon(e.target.value) : null;
        }}
      />
    </div>
  );
}
