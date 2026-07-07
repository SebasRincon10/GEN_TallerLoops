const prompt = require('prompt-sync')();

const pin = 1234;
let intento = Number(prompt("Escribe Pin: "));
while (intento !== pin) {
  console.log("Pin Incorrecto, intenta de nuevo");
  intento = Number(prompt("Escribe Pin: "));
}
console.log("Pin Correcto! - Bienvenido a la app!");
