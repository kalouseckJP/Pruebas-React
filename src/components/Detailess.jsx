/**
 * Cartas que solo muestran la imagen de los pokemon y su nombre.
 * @param {Object} pokesDetails JSON desde pokeapi.
 * @returns 
 */
export default function Detailess({ pokesDetails, pokeSelected }) {

  /**
   * Recibe texto sin procesar y cambia la primera letra por una mayuscula.
   * @param {string} string Texto crudo.
   * @returns Texto modificado.
   */
  function upper(string) {
    string = string.charAt(0).toUpperCase() + string.slice(1);
    return string;
  }

  return (
    <button
      type="button"
      className="m-2 hover:cursor-pointer hover:bg-black/50 
      rounded-md p-4 border border-gray-700 bg-gray-600 focus:bg-black/50"
      onClick={() => pokeSelected(pokesDetails.id)}
    >
      <img
        src={pokesDetails.sprites.front_default}
        alt={pokesDetails.name}
        className="image-pixelated"
      />
      <span>{upper(pokesDetails.name)}</span>
    </button>
  );
}
