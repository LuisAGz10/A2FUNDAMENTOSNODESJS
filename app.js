import dotenv from 'dotenv';
dotenv.config();

console.log("Iniciando app.js");

// Todos los 'imports' de archivos locales ahora deben terminar en .js
import { saludar } from './src/actividades/actividad3/saludos.js';
console.log(saludar("Luis"));

import { sumar, restar, multiplicar } from './src/actividades/actividad3/operaciones.js';
console.log("suma: ", sumar(5, 3));
console.log("resta: ", restar(5, 3));
console.log("multiplicacion: ", multiplicar(5, 3));

import { despedir } from './src/actividades/actividad3/despedida.js';
console.log(despedir("Luis"));

import './src/actividades/actividad4/index.js';

import './src/actividades/actividad5/variables-entorno.js';
import './src/actividades/actividad6/destructuring.js';
import './src/actividades/actividad7/callbacks.js';
import './src/actividades/actividad8/arrow-functions.js';
import './src/actividades/actividad9/01-ejemplo-basico-promise.js';

import getPokemonById from './src/actividades/actividad10/promise.js';
getPokemonById(1).then((name) => console.log("Pokemon 1:", name));
getPokemonById(4).then((name) => console.log("Pokemon 4:", name));
getPokemonById(7).then((name) => console.log("Pokemon 7:", name));

import { getPokemonById as getPokemonByIdAsync } from "./src/actividades/actividad11/async-await.js";
getPokemonByIdAsync(6)
    .then((pokemon) => console.log(`El Pokémon es: ${pokemon}`))
    .catch((err) => console.log("Error: Por favor intente de nuevo"))
    .finally(() => console.log("Búsqueda finalizada."));

import {
  ejemploAsync,
  ejecutarLogin,
  ejecutarPasos
} from './src/actividades/actividad12/tarea-async-await.js';

ejemploAsync();
ejecutarLogin();
ejecutarPasos();

// Actividad 13
import { getPokemonById as getPokemonByIdAdapter } from './src/actividades/actividad13/async-await-patronadaptador.js';

getPokemonByIdAdapter(8)
  .then((pokemon) => console.log({ pokemon }))
  .catch((err) => console.error('Ocurrió un error:', err))
  .finally(() => console.log("Finalizamos"));


import { } from './src/plugins/http-client.plugins.js';
import { getProductById } from './src/actividades/actividad14/axios.js'; 

getProductById(2)
  .then((product) => console.log({ product }))
  .catch((err) => console.log("Por favor intente de nuevo"))
  .finally(() => console.log("Finalizamos")); 


