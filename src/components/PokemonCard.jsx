/**
 * Carta que muestra al pokemon y sus estadisticas.
 * @param {Object} pokemonSelected JSON desde pokeapi.
 * @returns 
 */
export default function PokemonCard({ pokemonSelected, onClose }) {
  /**
   * Recibe texto sin procesar y cambia la primera letra por una mayuscula.
   * @param {string} string Texto crudo.
   * @returns Texto modificado.
   */
  function upper(string) {
    string = string.charAt(0).toUpperCase() + string.slice(1);
    return string;
  }

  /**
   * Recibe el index de los tipos de los pokemons devolviendo su código de color respectivo
   * @param {number} i Index de los tipos de los pokemons
   * @returns Codigo de color de cada tipo.
   */
  function color(i) {
    const tipo = pokemonSelected.types[i]?.type.name;
    const colores = {
      fire: "#F08030",
      water: "#6890F0",
      grass: "#78C850",
      electric: "#F8D030",
      ice: "#98D8D8",
      fighting: "#C03028",
      poison: "#A040A0",
      ground: "#E0C068",
      flying: "#A890F0",
      psychic: "#F85888",
      bug: "#A8B820",
      rock: "#B8A038",
      ghost: "#705898",
      dragon: "#7038F8",
      dark: "#705848",
      steel: "#B8B8D0",
      fairy: "#EE99AC",
    };
    return colores[tipo] || "#c3c3c3";
  }

  return (
    // Background
    <div
      className="bg-black/50 w-dvw  h-dvh  fixed z-20 top-0 left-0 grid items-center justify-center justify-items-center grid-cols-1"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 py-4 px-10 max-w-3/4 min-w-1/3 flex flex-col rounded-xl border border-gray-600"
        onClick={(e) => e.stopPropagation()}
      >
        <h1 className="text-2xl text-white self-center font-bold">
          {upper(pokemonSelected.name)}
        </h1>
        <img
          src={pokemonSelected.sprites.front_default}
          alt={pokemonSelected.name}
          className="image-pixelated bg-gray-600 rounded-xl"
        />
        <div className="grid grid-cols-2">
          <span className="font-bold">ID:</span>
          <span>{pokemonSelected.id}</span>
          <span className="font-bold">NAME:</span>
          <span>{upper(pokemonSelected.name)}</span>
          <span className="font-bold">HP:</span>
          <span>{pokemonSelected.stats[0].base_stat}</span>
          <span className="font-bold">SPD:</span>
          <span>{pokemonSelected.stats[5].base_stat}</span>
          <span className="font-bold">ATK:</span>
          <span>{pokemonSelected.stats[1].base_stat}</span>
          <span className="font-bold">DEF:</span>
          <span>{pokemonSelected.stats[2].base_stat}</span>
          <span className="font-bold">SP. ATK:</span>
          <span>{pokemonSelected.stats[3].base_stat}</span>
          <span className="font-bold">SP. DEF:</span>
          <span>{pokemonSelected.stats[4].base_stat}</span>
          <span className="font-bold pt-1">TYPE:</span>
          <div className="flex pt-1">
            {pokemonSelected.types.map((e, i) => (
              <span
                key={i}
                style={{ backgroundColor: color(i), borderColor: color() }}
                className={
                  "rounded-md border text-black me-1 p-0.5 px-1 font-bold"
                }
              >
                {upper(e.type.name)}
                <br />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
