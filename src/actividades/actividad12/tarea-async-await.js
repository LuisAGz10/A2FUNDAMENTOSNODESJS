// Fase 1: Función Asíncrona Básica
function esperar(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ejemploAsync() {
    console.log("--- INICIO FASE 1 ---");
    console.log("Inicio de la función...");
    await esperar(2000);
    console.log("Han pasado 2 segundos");
    console.log("--- FIN FASE 1 ---\n");
}

// Fase 2: Login con Objeto User
const user = {
    username: "admin",
    password: "1234",
    active: true,
};

function login(user) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (user.username !== "admin" || user.password !== "1234") {
                return reject("Credenciales incorrectas");
            }
            if (!user.active) {
                return reject("El usuario está inactivo, contacte al administrador.");
            }
            resolve(`Bienvenido ${user.username}, acceso concedido.`);
        }, 2000);
    });
}

async function ejecutarLogin() {
    console.log("--- INICIO FASE 2 ---");
    console.log("Intentando iniciar sesión...");
    try {
        const mensaje = await login(user);
        console.log(mensaje);
    } catch (error) {
        console.error("Error:", error);
    }
    console.log("--- FIN FASE 2 ---\n");
}


function step(nombre, tiempo) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`${nombre} completado`);
            resolve();
        }, tiempo);
    });
}

async function ejecutarPasos() {
    console.log("--- INICIO FASE 3 ---");
    console.log("Iniciando ejecución de pasos...");
    await step("Paso 1", 1000);
    await step("Paso 2", 1000);
    await step("Paso 3", 1000);
    console.log("Todos los pasos completados con async/await");
    console.log("--- FIN FASE 3 ---");
}

export { ejemploAsync, ejecutarLogin, ejecutarPasos };

