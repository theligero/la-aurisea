export default class Menu extends Phaser.Scene {
  constructor() {
    super({ key: 'menu' });
  }

  create() {
    this.cameras.main.setBackgroundColor('#17140f');
    this.add.text(500, 140, 'LA AURISEA', {
      fontFamily: 'Georgia', fontSize: '56px', color: '#f0c96b'
    }).setOrigin(0.5);
    this.add.text(500, 220, 'El regreso de Odiseo', {
      fontSize: '24px', color: '#f4efe3'
    }).setOrigin(0.5);
    this.add.sprite(500, 300, 'player_walk', 0).setScale(4);
    this.add.text(500, 390, 'Pulsa ENTER o haz clic para jugar', {
      fontSize: '24px', color: '#f0c96b'
    }).setOrigin(0.5);
    this.add.text(500, 465, 'WASD / flechas: mover   ·   ESPACIO: atacar\n1 / 2 / 3: armas   ·   ESC: pausa', {
      fontSize: '18px', align: 'center', color: '#f4efe3'
    }).setOrigin(0.5);
    this.input.keyboard.once('keydown-ENTER', () => this.scene.start('level', { stage: 0 }));
    this.input.once('pointerdown', () => this.scene.start('level', { stage: 0 }));
  }
}