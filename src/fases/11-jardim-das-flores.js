// Mundo JARDIM — Fase 11: Jardim das Flores (a Bia ama flores)
// Novidades: abelhas voando, ponte sobre o laguinho e canteiros soltos subindo.
import { Fase } from './construtor.js';

const f = new Fase({ numero: 11, nome: 'Jardim das Flores', tema: 'jardim',
  descricao: 'Tulipas, girassóis e roseiras. Colha todas as flores, mas cuidado com as abelhas!' });

f.reto(26)
  .placa(-3.4, 3, ['Jardim da Bia', 'Flor pra quem é flor'], '🌷')
  .zigue(3, 15, 7)
  .caixa('comum', -2.5, 7).caixa('comum', 2.5, 10)
  .inimigo('abelha', -3, 3, 17, 2.2)
  .pudim(2.5, 22)
  .caixa('tesouro', -3.5, 11)
  .gabi(-3.5, 21);
f.ponte(14, { largura: 2.4 });
f.reto(16)
  .caixa('checkpoint', 0, 3)
  .placa(3.4, 4, ['Cuidado:', 'abelha trabalhando'], '🐝')
  .inimigoFrente('abelha', -2, 6, 13, 2).inimigoFrente('abelha', 2, 13, 6, 2)
  .linha(0, 5, 0, 14, 4)
  .pilha('comum', -3.2, 9, 2).pilha('comum', 3.2, 9, 2);
f.pedras([[-2, 0.5], [2, 1], [-2, 1.5]], { vao: 2.4 });
f.subir(1.5).reto(18)
  .caixa('checkpoint', 0, 3)
  .placa(-3.4, 5, ['Girassol segue o sol', 'e eu sigo a Bia'], '🌻')
  .goiabeira(0, 17, 3, 2.4, 6)
  .caixa('comum', -3, 8).caixa('comum', 3, 11).caixa('explosiva', 0, 13);
f.moveis(3, { eixo: 'x', amp: 5, vel: 0.35 });
f.reto(28)
  .caixa('checkpoint', 0, 3)
  .placa(3.4, 4, ['Buquê completo:', 'faltam só as rosas!'], '💐')
  .caixa('mola', -3, 8).caixaNoAr('comum', -3, 8, 5).alianca(-3, 8, 6.3)
  .muroMola(13)
  .linha(-3, 16, 3, 23, 6)
  .inimigo('abelha', -3, 3, 20, 3)
  .pilha('comum', -2.5, 24, 2).pilha('comum', 2.5, 24, 2)
  .caixa('vida', 3.5, 4)
  .fim(25);

export default f.pronto();
