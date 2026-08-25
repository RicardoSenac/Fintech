const fila = ["Robert ","Laura ","Luiz "];

console.log("fila de clientes " + fila);

function atendeCliente(cliente){
    console.log("Atendendo cliente: " + cliente);
    
    fila.shift();

}

function exibirFila (fila){
    if (fila <1){
        console.log("Fila Vazia");
        } else 
            console.log(fila);

}
while (fila.length >0){
    atendeCliente(fila[0]);
    exibirFila (fila);

}
console.log("Fim da fila");




