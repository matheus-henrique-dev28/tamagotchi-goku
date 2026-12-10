import { GokuBase, GokuDerrotado, GokuSSJ4 } from './EstadosGoku.js';
import { TreinoNaTerra, CombateIntenso } from './ModosTreino.js';
import {
    SuperSaiyajin,
    SuperSaiyajinBlue,
    InstintoSuperior
} from './Transformacoes.js';

export class Goku {
    constructor(dependencias) {
        if (Goku.instancia) {
            return Goku.instancia;
        }

        this.observadores = dependencias?.observadores || [];
        this.modoTreino = dependencias?.modoTreino || new TreinoNaTerra();
        this.modoCombate = dependencias?.modoCombate || new CombateIntenso();

        this.reiniciar();
        Goku.instancia = this;
    }

    reiniciar() {
        this.vida = 100;
        this.ki = 0;
        this.raiva = 0;
        this.nivelTransformacao = 0;
        this.nomeForma = "Base";
        this.imagemAtual = "assets/img/Goku_Base.png";
        this.mensagemStatus = "(Base)";
        this.estado = new GokuBase(this);
        this.notificarObservadores();
    }

    definirEstado(novoEstado) {
        this.estado = novoEstado;
        this.notificarObservadores();
    }

    definirModoTreino(novoModo) {
        this.modoTreino = novoModo;
    }

    adicionarObservador(obs) {
        this.observadores.push(obs);
    }

    notificarObservadores(evento = null) {
        this.observadores.forEach(obs => obs.atualizar(this, evento));
    }

    alterarAtributos(vidaDelta, kiDelta, raivaDelta) {
        this.vida = Math.max(0, Math.min(100, this.vida + vidaDelta));
        this.ki = Math.max(0, Math.min(100, this.ki + kiDelta));
        this.raiva = Math.max(0, Math.min(100, this.raiva + raivaDelta));
        this.notificarObservadores();
    }

    evoluirTransformacaoNormal() {
        this.nivelTransformacao++;
        let transformacao;

        if (this.nivelTransformacao === 1) {
            transformacao = new SuperSaiyajin(this);
        } else if (this.nivelTransformacao === 2) {
            transformacao = new SuperSaiyajinBlue(this);
        } else {
            this.nivelTransformacao = 3;
            transformacao = new InstintoSuperior(this);
        }

        transformacao.aplicar();
        this.notificarObservadores('transformacao');

        setTimeout(() => {
            if (!(this.estado instanceof GokuDerrotado) && !(this.estado instanceof GokuSSJ4)) {
                this.ki = 0;
                this.notificarObservadores();
            }
        }, 1200);
    }

    comer(item) { this.estado.comer(item); }
    treinar() { this.estado.treinar(this.modoTreino); }
    apanhar() { this.estado.apanhar(this.modoCombate); }
}