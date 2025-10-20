// En: src/plugins/http-client.plugins.js

// 1. Cambiamos 'require' por 'import'
import axios from 'axios';

// 2. El código del plugin se queda igual
const httpClientPlugin = {
  get: async (url) => {
    const { data } = await axios.get(url);
    return data;
  },

  // Este código es por si se requiere a futuro:
  post: async (url, body) => {},
  put: async (url, body) => {},
  delete: async (url, body) => {},
};

// 3. Cambiamos 'module.exports' por 'export'
// Esto exporta el objeto con el alias 'http'
export const http = httpClientPlugin;