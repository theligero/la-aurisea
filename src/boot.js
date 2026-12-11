/**
 * Escena de precarga de los recursos del juego.
 */
export default class Boot extends Phaser.Scene {
  constructor() {
    super({ key: 'boot' });
  }

  /**
   * Se cargan los sprites de Odiseo, los enemigos y misceláneo
   */
  preload() {
    // Sprites
    this.load.image('arrow_h', 'assets/sprites/arrow_horizontal.png');
    this.load.image('arrow_v', 'assets/sprites/arrow_vertical.png');

    this.load.image('sword_v', 'assets/sprites/sword_horizontal.png');
    this.load.image('sword_h', 'assets/sprites/sword_vertical.png');

    // Spritesheets
    this.load.spritesheet('player_walk', 'assets/sprites/player_walk.png', { frameWidth: 16, frameHeight: 16 });
    this.load.spritesheet('player_attack', 'assets/sprites/player_attack.png', { frameWidth: 16, frameHeight: 16 });
    this.load.spritesheet('octorok', 'assets/sprites/octorok.png', { frameWidth: 16, frameHeight: 16 });
  }

  /**
   * Se cargan las animaciones del jugador
   */
  create() {
    // Andado (jugador)
    this.anims.create({
      key: 'walking_down',
      frames: this.anims.generateFrameNumbers('player_walk', { start: 0, end: 1 }),
      frameRate: 4,
      repeat: -1
    });

    this.anims.create({
      key: 'walking_side',
      frames: this.anims.generateFrameNumbers('player_walk', { start: 2, end: 3 }),
      frameRate: 4,
      repeat: -1
    });

    this.anims.create({
      key: 'walking_up',
      frames: this.anims.generateFrameNumbers('player_walk', { start: 4, end: 5 }),
      frameRate: 4,
      repeat: -1
    });

    // Ataque (jugador)
    this.anims.create({
      key: 'attacking_down',
      frames: this.anims.generateFrameNumbers('player_attack', { start: 0, end: 3 }),
      frameRate: 4,
      repeat: -1
    });

    this.anims.create({
      key: 'attacking_side',
      frames: this.anims.generateFrameNumbers('player_attack', { start: 5, end: 7 }),
      frameRate: 4,
      repeat: -1
    });

    this.anims.create({
      key: 'attacking_up',
      frames: this.anims.generateFrameNumbers('player_attack', { start: 8, end: 11 }),
      frameRate: 4,
      repeat: -1
    });

    // Movimiento (enemigo)
    this.anims.create({
      key: 'octorok_orange_v',
      frames: this.anims.generateFrameNumbers('octorok', { start: 0, end: 1 }),
      frameRate: 4,
      repeat: -1
    });

    this.anims.create({
      key: 'octorok_orange_h',
      frames: this.anims.generateFrameNumbers('octorok', { start: 2, end: 3 }),
      frameRate: 4,
      repeat: -1
    });

    this.anims.create({
      key: 'octorok_blue_v',
      frames: this.anims.generateFrameNumbers('octorok', { start: 4, end: 5 }),
      frameRate: 4,
      repeat: -1
    });

    this.anims.create({
      key: 'octorok_blue_h',
      frames: this.anims.generateFrameNumbers('octorok', { start: 6, end: 7 }),
      frameRate: 4,
      repeat: -1
    });

    const graphics = this.make.graphics({ x: 0, y: 0 });


    // Soldado provisional dibujado con rectángulos, sin recursos externos.
    graphics.fillStyle(0x3e3029);
    graphics.fillRect(6, 9, 20, 20);
    graphics.fillStyle(0xa34b38);
    graphics.fillRect(8, 15, 16, 12);
    graphics.fillStyle(0xd8a369);
    graphics.fillRect(10, 5, 12, 12);
    graphics.fillStyle(0xc3aa73);
    graphics.fillRect(8, 3, 16, 5);
    graphics.fillStyle(0x55382b);
    graphics.fillRect(12, 10, 3, 3);
    graphics.fillRect(18, 10, 3, 3);
    graphics.fillRect(8, 27, 6, 4);
    graphics.fillRect(18, 27, 6, 4);
    graphics.generateTexture('enemy', 32, 32);
    graphics.destroy();

    this.scene.start('menu');
  }
}