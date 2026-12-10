import { TreinoNaTerra, TreinoSalaDoTempo } from './ModosTreino.js';

export class ComandoJogo {
    executar() {}
}

export class ComerSementeComando extends ComandoJogo {
    constructor(goku, fabricaItens) {
        super();
        this.goku = goku;
        this.fabricaItens = fabricaItens;
    }
    executar() {
        const semente = this.fabricaItens.criarItem('semente');
        this.goku.comer(semente);
    }
}

export class TreinarKiComando extends ComandoJogo {
    constructor(goku) {
        super();
        this.goku = goku;
    }
    executar() {
        this.goku.treinar();
    }
}

export class LutarComando extends ComandoJogo {
    constructor(goku) {
        super();
        this.goku = goku;
    }
    executar() {
        this.goku.apanhar();
    }
}

export class AlternarTreinoComando extends ComandoJogo {
    constructor(goku, modoDisplayElement) {
        super();
        this.goku = goku;
        this.modoDisplay = modoDisplayElement;
        this.usandoSalaDoTempo = false;
    }
    executar() {
        this.usandoSalaDoTempo = !this.usandoSalaDoTempo;
        const novoModo = this.usandoSalaDoTempo
            ? new TreinoSalaDoTempo()
            : new TreinoNaTerra();

        this.goku.definirModoTreino(novoModo);
        this.modoDisplay.innerText = novoModo.nome;
    }
}

export class ReiniciarJogoComando extends ComandoJogo {
    constructor(goku) {
        super();
        this.goku = goku;
    }
    executar() {
        this.goku.reiniciar();
    }
}