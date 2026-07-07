const prompt = require('prompt-sync')();

let opc = 0;
do {
  console.log(`
  |-----------------------|  
  |     MENU              |
  |  1. VER SALDO         |
  |  2. ENVIAR DINERO     |
  |  3. RECARGAR DINERO   |
  |  4. SALIR             |
  |-----------------------|  
    `);
  opc = Number(prompt("Escoja opción: "));
  if (opc == 1 ) console.log("Tienes poco saldo, Ve a Trabajar!");
  if (opc == 2 ) console.log("No tienes dinero para REGALAR");
  if (opc == 3 ) console.log("Ya era hora, Alimentame!");
  if (opc == 4) console.log("Vuelve Pronto, te extrañare 🥲");
  
} while (opc !== 4);