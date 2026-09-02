export class ContaCorrente {
    //atributos ou propriedades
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
        this.saldo += valorDeposito;
    }
}
