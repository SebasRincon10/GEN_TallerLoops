let usuarios = [
  {
    nombre: "Lucía",
    movimientos: [14900, -45000, 0, -32000, 10000]
  },
  {
    nombre: "Juan",
    movimientos: [50000, -10000, -5000, 0, 25000]
  },
  {
    nombre: "María",
    movimientos: [-6500, 1200000, 0, -85400, 0]
  }
];

for (let i = 0 ; i<usuarios.length;i++){
  let totalUsuario = 0;
  for (let j = 0 ;j<usuarios[i].movimientos.length;j++){
    totalUsuario += usuarios[i].movimientos[j];
  }
  console.log(usuarios[i].nombre.toUpperCase(),"tiene",totalUsuario);
  
}