const user = process.env.USER;
const password = process.env.PASSWORD;
const port = process.env.PORT;

console.log("Usuario:", user);
console.log("Contraseña:", password);
console.log(`Servidor corriendo en el puerto ${port}`);

const nodeEnv = process.env.NODE_ENV || "development";

if (process.env.NODE_ENV === "production") {
  console.log("Production optimizations enabled");
  
  // Habilitar caracteristicas de producción
} else {
  console.log(`Running in ${nodeEnv} mode`);
}



  