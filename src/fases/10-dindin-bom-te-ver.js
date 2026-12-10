// Mundo HOBBIES — Fase 10: Dindin Bom Te Ver (inspirada no dindin gourmet "Bom te ver")
// Novidades: freezer de chão escorregadio, linha de produção de dindin (esteira) e formiguinhas gulosas.
import { Fase } from './construtor.js';

const f = new Fase({ numero: 10, nome: 'Dindin Bom Te Ver', tema: 'dindin',
  descricao: 'Bom te ver, Mermããã!!! Dindin gourmet de todo sabor. Cuidado com o freezer e com as formigas gulosas.' });

f.reto(24)
  .placa(-3.4, 3, ['Bom te ver, Mermããã!!!', 'Bem-vinda ao mundo do dindin'], '🍧')
  .linha(0, 4, 0, 14, 5)
  .caixa('comum', -2, 8).caixa('comum', 2, 8)
  .inimigo('formiga', -3, 3, 16, 2.5)
  .pudim(-2.5, 20)
  .caixa('tesouro', -3.5, 11);
f.gelo(20)
  .placa(3.4, 3, ['Freezer ligado:', 'o chão escorrega!'], '🧊')
  .linha(0, 5, 0, 17, 5)
  .caixa('comum', -2.5, 8).caixa('comum', 2.5, 12)
  .inimigoFrente('formiga', -2, 10, 16, 2);
f.desabam(4);
f.reto(18)
  .caixa('checkpoint', 0, 3)
  .placa(-3.4, 5, ['Calda de bala baiana:', 'perfeita!'], '🍬')
  .goiaba(1.5, 10)
  .pilha('comum', -2.5, 12, 3)
  .caixa('explosiva', 2.5, 14);
f.esteira(20, { vel: 3 })
  .placa(3.4, 2, ['Linha de produção:', 'um HINO de dindin!'], '🎶')
  .caixa('comum', -3, 7).caixa('comum', 3, 11).caixa('comum', -3, 15)
  .linha(0, 4, 0, 18, 6)
  .inimigo('formiga', -3, 3, 10, 3);
f.moveis(3, { eixo: 'y', amp: 1.8, vel: 0.4, alternar: false });
f.reto(28)
  .caixa('checkpoint', 0, 3)
  .placa(-3.4, 5, ['Box da perdição:', 'tá lotaaada de gostosura'], '🎁')
  .caixa('mola', 3, 8).caixaNoAr('comum', 3, 8, 5).alianca(3, 8, 6.3)
  .muroMola(13)
  .inimigoFrente('formiga', 0, 18, 24, 3)
  .pilha('comum', -2.5, 19, 2)
  .caixa('vida', 3.5, 4)
  .fim(25);

export default f.pronto();
