// La importación ahora pide explícitamente { http }
import { http } from '../../plugins/index.js';

const getPokemonById = async (id) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
  
  // Esta línea ya es correcta y no necesita cambios
const pokemon = await http.fetch(url); // Cambiado de .get a .fetch
  
  return pokemon.name;
};

export {
  getPokemonById,
};