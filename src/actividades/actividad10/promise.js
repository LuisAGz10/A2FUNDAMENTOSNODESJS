/*const getPokemonById = (id) => {
  console.log(`Pokemon con el ID ${id}`);
};
module.exports = getPokemonById;*/


/*const getPokemonById = (id) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
  fetch(url)
    .then((response) => response.json())
    .then((pokemon) => {
      console.log(pokemon.name);
    });
};
module.exports = getPokemonById;*/


/*const getPokemonById = (id, callback) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
  fetch(url)
    .then((response) => response.json())
    .then((pokemon) => callback(pokemon.name));
};
module.exports = getPokemonById;*/

const getPokemonById = (id) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
  return fetch(url)
    .then((response) => response.json())
    .then((pokemon) => pokemon.name);
};
export default getPokemonById;