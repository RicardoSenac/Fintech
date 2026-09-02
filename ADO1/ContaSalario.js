export class ContaSalario {
    numero
    nomeCliente
    saldo

    constructor(pNumero, pNome, pSaldo = 0) {
        this.numero = pNumero;
        this.nomeCliente = pNome;
        this.saldo = pSaldo;
    }
    
    consultarSaldo(){
        console.log("Saldo de " + this.nomeCliente + " - R$ " + this.saldo);
    }

    depositar(valorDeposito){

         if (valorDeposito >0){
        this.saldo += valorDeposito;
         } else{
            console.log('valor invalido')
         }
       
        
}

    sacar(valorSaque){
        this.saldo -= valorSaque;

    }
}