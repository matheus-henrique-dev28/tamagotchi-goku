import { Goku } from './Goku.js';
import { FabricaItens, FabricaAudio } from './RecursosJogo.js';
import { ObservadorInterface, ObservadorAudio } from './PainelJogo.js';
import { TreinoNaTerra, CombateIntenso } from './ModosTreino.js';
import {
    ComerSementeComando,
    TreinarKiComando,
    LutarComando,
    AlternarTreinoComando,
    ReiniciarJogoComando
} from './AcoesJogador.js';

export class JogoController {
    constructor() {
        const elementosDOM = {
            vidaValor: document.getElementById('vida-valor'),
            kiValor: document.getElementById('ki-valor'),
            raivaValor: document.getElementById('raiva-valor'),
            humorDisplay: document.getElementById('humor-display'),
            avatar: document.getElementById('goku-avatar'),
            barraVida: document.getElementById('barra-vida'),
            barraKi: document.getElementById('barra-ki'),
            barraRaiva: document.getElementById('barra-raiva')
        };

        // Injeção de Dependências (Dependency Injection)
        const obsInterface = new ObservadorInterface(elementosDOM);
        const obsAudio = new ObservadorAudio(FabricaAudio);

        this.goku = new Goku({
            observadores: [obsInterface, obsAudio],
            modoTreino: new TreinoNaTerra(),
            modoCombate: new CombateIntenso()
        });

        // Registro dos Comandos (Command)
        this.comandos = {
            comer: new ComerSementeComando(this.goku, FabricaItens),
            treinar: new TreinarKiComando(this.goku),
            lutar: new LutarComando(this.goku),
            alternarTreino: new AlternarTreinoComando(
                this.goku,
                document.getElementById('modo-treino-display')
            ),
            reiniciar: new ReiniciarJogoComando(this.goku)
        };
    }

    alimentarGoku() { this.comandos.comer.executar(); }
    treinarGoku() { this.comandos.treinar.executar(); }
    baterNoGoku() { this.comandos.lutar.executar(); }
    mudarModoDeTreino() { this.comandos.alternarTreino.executar(); }
    reiniciarJogo() { this.comandos.reiniciar.executar(); }
}