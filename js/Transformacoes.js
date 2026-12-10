export class TransformacaoGoku {
    constructor(goku) {
        this.goku = goku;
    }
    aplicar() {}
}

export class SuperSaiyajin extends TransformacaoGoku {
    aplicar() {
        this.goku.nomeForma = "Super Saiyajin";
        this.goku.imagemAtual = "assets/img/Goku_SSJ.png";
        this.goku.mensagemStatus = "(Super Saiyajin!)";
    }
}

export class SuperSaiyajinBlue extends TransformacaoGoku {
    aplicar() {
        this.goku.nomeForma = "SSJ Blue";
        this.goku.imagemAtual = "assets/img/Goku_SSB.png";
        this.goku.mensagemStatus = "(Super Saiyajin Blue!)";
    }
}

export class InstintoSuperior extends TransformacaoGoku {
    aplicar() {
        this.goku.nomeForma = "Instinto Superior";
        this.goku.imagemAtual = "assets/img/Goku_UI.png";
        this.goku.mensagemStatus = "(Instinto Superior!)";
    }
}

export class SuperSaiyajin4 extends TransformacaoGoku {
    aplicar() {
        this.goku.nomeForma = "Super Saiyajin 4";
        this.goku.imagemAtual = "assets/img/Goku_SSJ4.png";
        this.goku.mensagemStatus = "(Super Saiyajin 4 Desbloqueado!)";
    }
}