/** Resultado del encuentro y paso al siguiente nivel. */
export default class End extends Phaser.Scene {
  constructor() {
    super({ key: 'end' });
  }

  init(data) {
    this.result = data;
  }

  create() {
    this.cameras.main.setBackgroundColor('#17140f');
    let title = 'FIN DE LA PARTIDA';
    if (this.result.victory) title = this.result.last ? '¡VICTORIA FINAL!' : '¡ENCUENTRO SUPERADO!';
    this.add.text(500, 185, title, {
      fontFamily: 'Georgia', fontSize: '40px', color: '#f0c96b'
    }).setOrigin(0.5);
    this.add.text(500, 290, this.result.message + '\nBajas: ' + this.result.score + '  ·  Aura: ' + this.result.aura + '/100', {
      fontSize: '22px', color: '#f4efe3', align: 'center'
    }).setOrigin(0.5);
    const next = this.result.victory && !this.result.last;
    this.add.text(500, 420, (next ? 'ENTER: siguiente nivel' : this.result.victory ? 'ENTER: volver al menú' : 'ENTER: reintentar') + '\nM: menú principal', {
      fontSize: '19px', align: 'center', color: '#f0c96b'
    }).setOrigin(0.5);
    this.input.keyboard.once('keydown-ENTER', () => {
      if (this.result.victory && this.result.last) this.scene.start('menu');
      else this.scene.start('level', { stage: this.result.stage + (next ? 1 : 0) });
    });
    this.input.keyboard.once('keydown-M', () => this.scene.start('menu'));
  }
}
