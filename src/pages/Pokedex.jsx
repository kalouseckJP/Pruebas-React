import Detailess from "../components/Detailess";
import PokemonCard from "../components/PokemonCard";
import PokeSearchBar from "../components/PokeSearchBar";
import Card from "../components/Cards";
import { useEffect, useState } from "react";

export default function Pokedex() {
  const [pokemons, setPokemons] = useState([]);
  const [buscado, setBuscado] = useState();

  /**
   * Establece el valor de `buscado` a la respuesta de la pokeapi al utilizar el nombre o ID de un pokemon.  
   * 
   * Si no se encuentra el pokemon da una alerta dando aviso. 
   * @param {String} id Nombre o ID de un pokemon.
   */
  async function buscaPorNombreId(id) {
    try {
      const res = await fetch(` https://pokeapi.co/api/v2/pokemon/${id}`).then(
        (res) => res.json()
      );
      setBuscado(res);
    } catch (e) {
      alert("No se encontró el Pokemon");
    }
  }

  /**
   * Hace las peticiones a la pokeapi, se ejecuta al cargar la página.  
   * Establece `pokemons` al array con los 150 primeros pokemons.
   */
  async function fetchMons() {
    const requests = Array.from({ length: 150 }, (_, i) =>
      fetch(`https://pokeapi.co/api/v2/pokemon/${i + 1}`).then((r) => r.json())
    );

    const mons = await Promise.all(requests);
    setPokemons(mons);
  }

  let load = false;

  useEffect(() => {
    if (!load) {
      fetchMons();
      load = true;
    }
  }, []);

  return (
    <div className="text-white self-center w-full grid justify-items-center">
      <h1 className="font-bold text-5xl">POKEDEX</h1>
      <Card className="p-2 m-2">
        <p className="text-justify">
          Proyecto en clases de crear una Pokedex en Vue, portado a React, se
          utiliza la pokeapi para conseguir los datos de los pokemons. &shy;En
          la lista hay un total de 150 pokemons y con la barra de búsqueda se
          puede buscar cualquier pokemon, tanto por nombre como por ID
        </p>
      </Card>
      <PokeSearchBar onSearch={buscaPorNombreId} />
      <div className="grid md:grid-cols-6 grid-cols-3">
        {pokemons.map((pokes, i) => (
          <Detailess
            key={i}
            pokesDetails={pokes}
            pokeSelected={buscaPorNombreId}
          />
        ))}
      </div>
      {buscado && (
        <PokemonCard
          pokemonSelected={buscado}
          onClose={() => setBuscado(null)}
        />
      )}
    </div>
  );
}
