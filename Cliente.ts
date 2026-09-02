export class Cliente {

    nome: string;
    email: string;
    idade: number;
    telefone: number;

    constructor(pNome: string, pEmail: string, pIdade: number, pTelefone: number) {
        this.nome = pNome
        this.email = pEmail
        this.idade = this.idade;
    }

    //Métodos
    verificarIdade() {
        if (this.idade >= 18) {
            console.log('pode abrir conta')
        }
        else {
            console.log('aguarda alguns anos')
        }
    }

}