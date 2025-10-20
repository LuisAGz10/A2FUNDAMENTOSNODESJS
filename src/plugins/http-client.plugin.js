export const httpClientPlugin = {
  fetch: async (url) => {
    const resp = await fetch(url);
    return await resp.json();
  },

  // por si se requieren más métodos
  post: async (url, body) => {},
  put: async (url, body) => {},
  delete: async (url, body) => {},
};

export const http = httpClientPlugin;
export default { http };