const movimientos = [14900, -45000, 0, -32000, 10000, 15000, 0, -85400, 1200000, -6500];

let i=0;
for ( i = 0; i< movimientos.length;i++){
  if (movimientos[i] == 0) continue;
  if (movimientos[i] == -85400) break;
}
console.log("Posición: ",[i]);
