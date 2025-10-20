const person = {
  firstname: "Luis",
  lastname: "Gomez",
  age: 21,
};

let { firstname, lastname} = person;
console.log(firstname);

let { firstname: Firstname, lastname: Lastname, country = "MX"} = person;
console.log(country);

let { lastname: myLastname } = person;
console.log(myLastname);

let texto = "Esta es una cadena de texto";

//Destructuring 
let [s1, s2, s3, s4, s5, s6, s7, s8] = texto;
console.log(s6); //e

const fruits = ["Apple", "Sandia", "Pepino"];
let [fruits1, fruits2, , fruits4 = "Mango"] = fruits;
console.log(fruits4); //Mango

const numbers = [1, 2, 3, 4, 5, 6, 7];
const [a, b, ...rest] = numbers;
console.log(rest); 


//Acceda a multiples variables de env con desestructuring
const {PORT = 3000, HOST = 'localhost'} = process.env;
console.log('Server running at http://${HOST}:${PORT}');