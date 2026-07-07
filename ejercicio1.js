

let total = 0;
let cantidadRetiros = 0;
let movimientos = [100,200,-300,500,-400,150];

for (let i = 0; i<movimientos.length;i++){
  total += movimientos[i];
  //console.log(total);
  if (movimientos[i]<0){
    cantidadRetiros +=1
  }
}
console.log(total);
console.log(cantidadRetiros);