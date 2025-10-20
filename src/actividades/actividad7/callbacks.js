//Fase 1: Ejemplo basico de callback

function greet(name, callback){
    console.log("Procesando...");
    setTimeout(() =>{
        callback('Hola, ${name}, Bienvenido a Node.js');
    }, 2000);
}

function showMessage(message){
    console.log(message);
}

greet("Luis", showMessage);

//Fase 2 : Simulacion de un Login usando callbacks

const user = {
    username: 'admin',
    password: '1234',
}

function login(user, callback) {
    setTimeout(() => {
        if (user.username === 'admin' && user.password === '1234') {
            callback(null, 'Login exitoso para ${user.username}');
        } else {
            callback('Credenciales incorrectas', null);
        }
    }, 3000);
}

login(user, (error, message) => {
    if (error) {
        console.error(error);
    } else {
        console.log(message);
    }
});

//Fase 4: Callback Hell
function step1(next){
    setTimeout(() => {
        console.log("Paso 1 Completado");
        next();
    }, 1000);
}

function step2(next){
    setTimeout(() => {
        console.log("Paso 2 Completado");
        next();
    }, 1000);
}

function step3(next){
    setTimeout(() => {
        console.log("Paso 3 Completado");
        next();
    }, 1000);
}

step1(() => {
    step2(() => {
        step3(() => {
            console.log("Todos los pasos completados");
        });
    });
});