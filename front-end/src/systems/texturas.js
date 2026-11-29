// Gerador de Texturas Procedurais em Pixel Art para Phaser 3
// Fornece sprites charmosos e cenários retro para suprir a ausência dos arquivos do Lucas.

export function gerarTexturasProcedurais(cena) {
  // Evita recriar se já existirem no cache de texturas
  if (cena.textures.exists('castor_rosa')) return;

  // 1. Castor Rosa (48x48)
  const cvCastor = cena.textures.createCanvas('castor_rosa', 48, 48);
  const ctxCastor = cvCastor.getContext();
  // Corpo rosa chiclete
  ctxCastor.fillStyle = '#ff758f';
  ctxCastor.fillRect(12, 16, 24, 24);
  // Barriguinha rosa clara
  ctxCastor.fillStyle = '#ffb3c1';
  ctxCastor.fillRect(16, 24, 16, 14);
  // Orelhas
  ctxCastor.fillStyle = '#c9184a';
  ctxCastor.fillRect(10, 8, 8, 8);
  ctxCastor.fillRect(30, 8, 8, 8);
  // Olhos
  ctxCastor.fillStyle = '#111111';
  ctxCastor.fillRect(16, 18, 4, 6);
  ctxCastor.fillRect(28, 18, 4, 6);
  ctxCastor.fillStyle = '#ffffff';
  ctxCastor.fillRect(16, 18, 2, 2);
  ctxCastor.fillRect(28, 18, 2, 2);
  // Focinho
  ctxCastor.fillStyle = '#590d22';
  ctxCastor.fillRect(22, 22, 4, 3);
  // Dente de castor
  ctxCastor.fillStyle = '#ffffff';
  ctxCastor.fillRect(22, 25, 4, 4);
  ctxCastor.fillStyle = '#aaaaaa';
  ctxCastor.fillRect(24, 25, 1, 4);
  // Cauda de castor larga rosa escura
  ctxCastor.fillStyle = '#a4133c';
  ctxCastor.fillRect(2, 26, 10, 12);
  ctxCastor.fillStyle = '#590d22';
  ctxCastor.fillRect(4, 28, 6, 2);
  ctxCastor.fillRect(4, 32, 6, 2);
  // Patas
  ctxCastor.fillStyle = '#800f2f';
  ctxCastor.fillRect(14, 40, 6, 6);
  ctxCastor.fillRect(28, 40, 6, 6);
  cvCastor.refresh();

  // 2. Pipa (Coelhinha com laço azul) (48x48)
  const cvPipa = cena.textures.createCanvas('pipa', 48, 48);
  const ctxPipa = cvPipa.getContext();
  // Corpo branco fofo
  ctxPipa.fillStyle = '#f8f9fa';
  ctxPipa.fillRect(14, 20, 20, 20);
  // Orelhas longas
  ctxPipa.fillRect(14, 4, 6, 16);
  ctxPipa.fillRect(28, 4, 6, 16);
  ctxPipa.fillStyle = '#ffccd5';
  ctxPipa.fillRect(16, 6, 2, 12);
  ctxPipa.fillRect(30, 6, 2, 12);
  // Laço azul de Pipa
  ctxPipa.fillStyle = '#3a86ff';
  ctxPipa.fillRect(12, 14, 6, 6);
  ctxPipa.fillRect(20, 14, 6, 6);
  ctxPipa.fillStyle = '#004e89';
  ctxPipa.fillRect(17, 15, 4, 4);
  // Olhinhos expressivos
  ctxPipa.fillStyle = '#212529';
  ctxPipa.fillRect(18, 24, 3, 5);
  ctxPipa.fillRect(27, 24, 3, 5);
  // Focinho e bochecha
  ctxPipa.fillStyle = '#ffb3c1';
  ctxPipa.fillRect(22, 27, 4, 3);
  ctxPipa.fillRect(14, 28, 4, 2);
  ctxPipa.fillRect(30, 28, 4, 2);
  // Cotovelo machucado com arranhão leve
  ctxPipa.fillStyle = '#e63946';
  ctxPipa.fillRect(10, 28, 4, 4);
  cvPipa.refresh();

  // 3. Capitã Aurora (Onça-pintada com uniforme) (52x52)
  const cvCapita = cena.textures.createCanvas('capita', 52, 52);
  const ctxCapita = cvCapita.getContext();
  // Cabeça e orelhas de onça
  ctxCapita.fillStyle = '#e09f3e';
  ctxCapita.fillRect(14, 10, 24, 20);
  ctxCapita.fillRect(12, 6, 8, 6);
  ctxCapita.fillRect(32, 6, 8, 6);
  // Pintas de onça
  ctxCapita.fillStyle = '#3d2616';
  ctxCapita.fillRect(16, 12, 4, 4);
  ctxCapita.fillRect(32, 14, 4, 4);
  ctxCapita.fillRect(24, 8, 4, 3);
  // Chapéu de comando dos Bombeiros (azul-marinho com insígnia dourada)
  ctxCapita.fillStyle = '#14213d';
  ctxCapita.fillRect(12, 4, 28, 8);
  ctxCapita.fillStyle = '#fca311';
  ctxCapita.fillRect(24, 5, 4, 4);
  // Uniforme de gala / instrutora
  ctxCapita.fillStyle = '#14213d';
  ctxCapita.fillRect(14, 28, 24, 18);
  ctxCapita.fillStyle = '#e63946'; // Faixa vermelha de socorrista
  ctxCapita.fillRect(24, 28, 4, 18);
  // Olhos firmes
  ctxCapita.fillStyle = '#2ec4b6';
  ctxCapita.fillRect(18, 18, 4, 4);
  ctxCapita.fillRect(30, 18, 4, 4);
  ctxCapita.fillStyle = '#ffffff';
  ctxCapita.fillRect(19, 18, 1, 1);
  ctxCapita.fillRect(31, 18, 1, 1);
  cvCapita.refresh();

  // 4. Dona Jacira (Capivara com óculos e cardigã) (50x50)
  const cvJacira = cena.textures.createCanvas('jacira', 50, 50);
  const ctxJacira = cvJacira.getContext();
  // Cabeça larga de capivara
  ctxCapita.fillStyle = '#8b5a2b';
  ctxJacira.fillStyle = '#8b5a2b';
  ctxJacira.fillRect(12, 12, 26, 20);
  // Cardigã de tricô verde aconchegante
  ctxJacira.fillStyle = '#588157';
  ctxJacira.fillRect(10, 28, 30, 18);
  // Óculos redondos
  ctxJacira.strokeStyle = '#e0a96d';
  ctxJacira.lineWidth = 2;
  ctxJacira.strokeRect(16, 18, 7, 7);
  ctxJacira.strokeRect(27, 18, 7, 7);
  ctxJacira.fillStyle = '#111';
  ctxJacira.fillRect(19, 21, 2, 2);
  ctxJacira.fillRect(30, 21, 2, 2);
  // Cesta de frutas
  ctxJacira.fillStyle = '#bc6c25';
  ctxJacira.fillRect(34, 30, 12, 10);
  ctxJacira.fillStyle = '#e63946';
  ctxJacira.fillRect(36, 28, 4, 4);
  ctxJacira.fillStyle = '#ffb703';
  ctxJacira.fillRect(41, 28, 4, 4);
  cvJacira.refresh();

  // 5. Piso do Cais de Madeira (32x32)
  const cvCais = cena.textures.createCanvas('tile_cais', 32, 32);
  const ctxCais = cvCais.getContext();
  ctxCais.fillStyle = '#8d5b4c';
  ctxCais.fillRect(0, 0, 32, 32);
  ctxCais.fillStyle = '#734338';
  ctxCais.fillRect(0, 0, 32, 2);
  ctxCais.fillRect(0, 16, 32, 2);
  ctxCais.fillRect(15, 0, 2, 16);
  ctxCais.fillRect(28, 16, 2, 16);
  // Pregos
  ctxCais.fillStyle = '#3c2415';
  ctxCais.fillRect(2, 4, 2, 2);
  ctxCais.fillRect(28, 4, 2, 2);
  ctxCais.fillRect(2, 20, 2, 2);
  cvCais.refresh();

  // 6. Tábua Molhada escorregadia (onde Pipa escorregou) (64x32)
  const cvMolhada = cena.textures.createCanvas('tabua_molhada', 64, 32);
  const ctxMolhada = cvMolhada.getContext();
  ctxMolhada.fillStyle = '#4a2c20';
  ctxMolhada.fillRect(0, 0, 64, 32);
  // Brilho de poça d'água
  ctxMolhada.fillStyle = '#a8dadc';
  ctxMolhada.globalAlpha = 0.6;
  ctxMolhada.fillRect(12, 8, 40, 16);
  ctxMolhada.fillStyle = '#ffffff';
  ctxMolhada.fillRect(20, 10, 20, 4);
  ctxMolhada.globalAlpha = 1.0;
  cvMolhada.refresh();

  // 7. Água do Mar (32x32)
  const cvAgua = cena.textures.createCanvas('tile_agua', 32, 32);
  const ctxAgua = cvAgua.getContext();
  ctxAgua.fillStyle = '#1d3557';
  ctxAgua.fillRect(0, 0, 32, 32);
  ctxAgua.fillStyle = '#457b9d';
  ctxAgua.fillRect(4, 6, 12, 2);
  ctxAgua.fillRect(18, 18, 10, 2);
  ctxAgua.fillStyle = '#a8dadc';
  ctxAgua.fillRect(8, 8, 4, 1);
  cvAgua.refresh();

  // 8. Barril de Cais (Obstáculo) (32x32)
  const cvBarril = cena.textures.createCanvas('barril', 32, 32);
  const ctxBarril = cvBarril.getContext();
  ctxBarril.fillStyle = '#7f4f24';
  ctxBarril.fillRect(4, 2, 24, 28);
  ctxBarril.fillStyle = '#495057'; // Aros de metal
  ctxBarril.fillRect(2, 6, 28, 3);
  ctxBarril.fillRect(2, 23, 28, 3);
  ctxBarril.fillStyle = '#936639';
  ctxBarril.fillRect(8, 10, 16, 12);
  cvBarril.refresh();

  // 9. Lar Girassol - Piso Interno Acolhedor (32x32)
  const cvPisoLar = cena.textures.createCanvas('piso_lar', 32, 32);
  const ctxPisoLar = cvPisoLar.getContext();
  ctxPisoLar.fillStyle = '#d4a373';
  ctxPisoLar.fillRect(0, 0, 32, 32);
  ctxPisoLar.fillStyle = '#bc6c25';
  ctxPisoLar.fillRect(0, 31, 32, 1);
  ctxPisoLar.fillRect(31, 0, 1, 32);
  cvPisoLar.refresh();

  // 10. Lar Girassol - Parede Amarela (32x32)
  const cvParedeLar = cena.textures.createCanvas('parede_lar', 32, 32);
  const ctxParedeLar = cvParedeLar.getContext();
  ctxParedeLar.fillStyle = '#dda15e';
  ctxParedeLar.fillRect(0, 0, 32, 32);
  ctxParedeLar.fillStyle = '#bc6c25';
  ctxParedeLar.fillRect(0, 30, 32, 2);
  ctxParedeLar.fillStyle = '#fefae0';
  ctxParedeLar.fillRect(8, 6, 16, 16);
  ctxParedeLar.fillStyle = '#dda15e';
  ctxParedeLar.fillRect(15, 6, 2, 16);
  ctxParedeLar.fillRect(8, 13, 16, 2);
  cvParedeLar.refresh();

  // 11. Girassol Gigante (48x48)
  const cvGirassol = cena.textures.createCanvas('girassol', 48, 48);
  const ctxGirassol = cvGirassol.getContext();
  // Caule e folhas
  ctxGirassol.fillStyle = '#38b000';
  ctxGirassol.fillRect(22, 24, 4, 24);
  ctxGirassol.fillRect(12, 32, 10, 4);
  ctxGirassol.fillRect(26, 36, 10, 4);
  // Pétalas amarelas
  ctxGirassol.fillStyle = '#ffb703';
  ctxGirassol.beginPath();
  ctxGirassol.arc(24, 20, 16, 0, Math.PI * 2);
  ctxGirassol.fill();
  // Miolo marrom
  ctxGirassol.fillStyle = '#6f1d1b';
  ctxGirassol.beginPath();
  ctxGirassol.arc(24, 20, 8, 0, Math.PI * 2);
  ctxGirassol.fill();
  cvGirassol.refresh();

  // 12. Portal de Transição (40x50)
  const cvPortal = cena.textures.createCanvas('portal', 40, 50);
  const ctxPortal = cvPortal.getContext();
  ctxPortal.fillStyle = '#52b788';
  ctxPortal.fillRect(0, 0, 40, 50);
  ctxPortal.fillStyle = '#d8f3dc';
  ctxPortal.fillRect(6, 6, 28, 44);
  ctxPortal.fillStyle = '#2d6a4f';
  ctxPortal.fillRect(16, 22, 8, 8);
  cvPortal.refresh();

  // 13. Estrela Dourada (40x40)
  const cvEstrelaCheia = cena.textures.createCanvas('estrela_cheia', 40, 40);
  const ctxEstrela = cvEstrelaCheia.getContext();
  desenharEstrela(ctxEstrela, 20, 20, 5, 18, 9, '#ffb703', '#d48b00');
  cvEstrelaCheia.refresh();

  // 14. Estrela Vazia (40x40)
  const cvEstrelaVazia = cena.textures.createCanvas('estrela_vazia', 40, 40);
  const ctxEstrelaVazia = cvEstrelaVazia.getContext();
  desenharEstrela(ctxEstrelaVazia, 20, 20, 5, 18, 9, '#343a40', '#212529');
  cvEstrelaVazia.refresh();
}

function desenharEstrela(ctx, cx, cy, spikes, outerRadius, innerRadius, corPreenchimento, corBorda) {
  let rot = (Math.PI / 2) * 3;
  let x = cx;
  let y = cy;
  const step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
  ctx.fillStyle = corPreenchimento;
  ctx.fill();
  ctx.strokeStyle = corBorda;
  ctx.lineWidth = 2;
  ctx.stroke();
}

export default gerarTexturasProcedurais;
