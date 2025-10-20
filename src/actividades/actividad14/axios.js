
import axios from 'axios';

// Exportamos la función para que app.js pueda importarla
export const getProductById = async (id) => {
  

  const url = `https://fakestoreapi.com/products/${id}`;

  try {
    //Hacemos la petición
    const { data } = await axios.get(url);
    
    [cite_start]
    return data.title; 

  } catch (error) {
    // 3. Si falla, avisamos en consola y lanzamos un error
    //    para que el .catch() de app.js lo reciba
    console.error(`Error al buscar el producto ${id}:`, error.message);
    throw new Error('Producto no encontrado');
  }
};