import { SuperSaiyajin4 } from './Transformacoes.js';

export class EstadoPersonagem {
    constructor(goku) {
        this.goku = goku;
    }
    comer(item) {}
    treinar(modoTreino) {}
    apanhar(modoCombate) {}
    verificarTransicao() {}
}

export class GokuBase extends EstadoPersonagem {
    comer(item) {
        this.goku.alterarAtributos(item.recuperaVida, 0, 0);
        this.goku.mensagemStatus = `(Comeu ${item.nome}!)`;
        this.verificarTransicao();
    }

    treinar(modoTreino) {
        modoTreino.executar(this.goku);
        this.verificarTransicao();
    }

    apanhar(modoCombate) {
        modoCombate.executar(this.goku);
        this.verificarTransicao();
    }

    verificarTransicao() {
        if (this.goku.vida === 0) {
            this.goku.definirEstado(new GokuDerrotado(this.goku));
            return;
        }
        if (this.goku.raiva >= 100) {
            this.goku.definirEstado(new GokuSSJ4(this.goku));
            return;
        }
        if (this.goku.ki >= 100) {
            this.goku.evoluirTransformacaoNormal();
            this.goku.definirEstado(new GokuTransformado(this.goku));
        }
    }
}

export class GokuTransformado extends GokuBase {
    verificarTransicao() {
        if (this.goku.vida === 0) {
            this.goku.definirEstado(new GokuDerrotado(this.goku));
            return;
        }
        if (this.goku.raiva >= 100) {
            this.goku.definirEstado(new GokuSSJ4(this.goku));
            return;
        }
        if (this.goku.ki >= 100) {
            this.goku.evoluirTransformacaoNormal();
        }
    }
}

export class GokuSSJ4 extends EstadoPersonagem {
    constructor(goku) {
        super(goku);
        this.goku.raiva = 100;
        this.goku.nivelTransformacao = 4;
        const transformacao = new SuperSaiyajin4(this.goku);
        transformacao.aplicar();
        this.goku.notificarObservadores('transformacao');
    }

    comer(item) {
        this.goku.alterarAtributos(item.recuperaVida, 0, 0);
        this.goku.mensagemStatus = `(SSJ4 comeu ${item.nome}!)`;
        this.verificarTransicao();
    }

    treinar() {
        this.goku.alterarAtributos(0, +25, 0);
        this.goku.mensagemStatus = "(SSJ4 no auge do poder!)";
        this.verificarTransicao();
    }

    apanhar() {
        this.goku.alterarAtributos(-20, 0, 0);
        if (this.goku.vida > 0) {
            this.goku.mensagemStatus = "(SSJ4 resistiu ao golpe!)";
        }
        this.verificarTransicao();
    }

    verificarTransicao() {
        if (this.goku.vida === 0) {
            this.goku.definirEstado(new GokuDerrotado(this.goku));
        }
    }
}

export class GokuDerrotado extends EstadoPersonagem {
    constructor(goku) {
        super(goku);
        this.goku.nomeForma = "Morto";
        this.goku.imagemAtual = "assets/img/Goku_Fallen.png";
        this.goku.mensagemStatus = "(MORREU / K.O.)";
        this.goku.notificarObservadores('morte');
    }

    comer() { this.goku.mensagemStatus = "(Goku está morto. Use as Esferas!)"; this.goku.notificarObservadores(); }
    treinar() { this.goku.mensagemStatus = "(Goku não pode treinar morto!)"; this.goku.notificarObservadores(); }
    apanhar() { this.goku.mensagemStatus = "(Ele já está caído!)"; this.goku.notificarObservadores(); }
}