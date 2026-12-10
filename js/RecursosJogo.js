export class FabricaItens {
    static criarItem(tipo) {
        if (tipo === 'semente') {
            return { nome: 'Semente dos Deuses', recuperaVida: 50 };
        }
        return { nome: 'Lámen', recuperaVida: 20 };
    }
}

export class FabricaAudio {
    static obterAudio(tipo) {
        if (tipo === 'transformacao') {
            return document.getElementById('som-transformacao');
        }
        if (tipo === 'morte') {
            return document.getElementById('som-morte');
        }
        return null;
    }
}