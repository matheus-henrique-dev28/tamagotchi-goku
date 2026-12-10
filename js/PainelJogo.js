export class ObservadorInterface {
    constructor(elementosDOM) {
        this.dom = elementosDOM;
    }

    atualizar(goku) {                                                                                                                                       
        this.dom.vidaValor.innerText = goku.vida;
        this.dom.kiValor.innerText = goku.ki;
        this.dom.raivaValor.innerText = goku.raiva;
        this.dom.humorDisplay.innerText = goku.mensagemStatus;
        this.dom.avatar.src = goku.imagemAtual;

        this.dom.barraVida.style.width = goku.vida + "%";
        this.dom.barraKi.style.width = goku.ki + "%";
        this.dom.barraRaiva.style.width = goku.raiva + "%";

        if (goku.vida > 50) this.dom.barraVida.style.backgroundColor = "#2ecc71";
        else if (goku.vida > 20) this.dom.barraVida.style.backgroundColor = "#f1c40f";
        else this.dom.barraVida.style.backgroundColor = "#e74c3c";

        this.dom.barraKi.style.backgroundColor = goku.ki < 50 ? "#3498db" : "#f1c40f";
        this.dom.barraRaiva.style.backgroundColor = goku.raiva < 50 ? "#e67e22" : "#c0392b";
    }
}

export class ObservadorAudio {
    constructor(fabricaAudio) {
        this.fabricaAudio = fabricaAudio;
    }

    atualizar(goku, evento) {
        if (!evento) return;
        const audio = this.fabricaAudio.obterAudio(evento);
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(() => console.log("Áudio aguardando interação do usuário."));
        }
    }
}