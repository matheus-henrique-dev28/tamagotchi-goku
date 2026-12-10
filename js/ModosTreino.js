export class TreinoNaTerra {
    constructor() {
        this.nome = "Normal (+25 Ki)";
    }
    executar(goku) {
        goku.alterarAtributos(0, +25, 0);
        goku.mensagemStatus = "(Treinando o Ki na Terra!)";
    }
}

export class TreinoSalaDoTempo {
    constructor() {
        this.nome = "Sala do Tempo (+50 Ki / -10 Vida)";
    }
    executar(goku) {
        goku.alterarAtributos(-10, +50, +5);
        goku.mensagemStatus = "(Treino intenso na Sala do Tempo!)";
    }
}

export class CombateIntenso {
    executar(goku) {
        goku.alterarAtributos(-20, 0, +15);
        if (goku.vida > 0) {
            goku.mensagemStatus = "(Apanhou e ficou furioso!)";
        }
    }
}