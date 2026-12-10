import { JogoController } from './JogoController.js';

const jogo = new JogoController();

document.getElementById('btn-comer').addEventListener('click', () => jogo.alimentarGoku());
document.getElementById('btn-treinar').addEventListener('click', () => jogo.treinarGoku());
document.getElementById('btn-mudar-treino').addEventListener('click', () => jogo.mudarModoDeTreino());
document.getElementById('btn-bater').addEventListener('click', () => jogo.baterNoGoku());
document.getElementById('btn-reiniciar').addEventListener('click', () => jogo.reiniciarJogo());