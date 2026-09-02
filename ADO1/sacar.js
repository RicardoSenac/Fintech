import { ContaSalario } from './ContaSalario.js'

const conta1 = new ContaSalario(1,"Ricardo", 100);

conta1.consultarSaldo();
conta1.depositar();
conta1.consultarSaldo();


conta1.sacar(50);
conta1.consultarSaldo();

