import Player from './player.js';
import Enemy from './enemy.js';
import { STAGES } from './stages.js';

// Límites comunes a todas las arenas.
const ARENA = { left: 30, right: 970, top: 90, bottom: 530 };


/**
 * Escena principal: arena cenital, enemigos, colisiones y objetivos.
 * @extends Phaser.Scene
 */
export default class Level extends Phaser.Scene {
  constructor() {
    super({ key: 'level' });
  }

  init(data = {}) {
    this.stageIndex = data.stage ?? 0;
    this.stage = STAGES[this.stageIndex];
  }

  /**
   * Prepara los elementos y controles de la partida.
   */
  create() {
    this.isPaused = false;
    this.isFinished = false;
    this.remainingTime = this.stage.time * 1000;
    this.spawned = 0;
    this.bossDefeated = false;
    this.hazard = null;
    this.hazardTime = 0;
    this.score = 0;

    this.drawArena();
    this.physics.world.setBounds(ARENA.left, ARENA.top,
      ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);

    this.enemies = this.physics.add.group();
    this.arrows = this.physics.add.group();
    this.enemyBullets = this.physics.add.group();
    this.player = new Player(this, 500, 310, this.stage.bowOnly);

    this.physics.add.collider(this.enemies, this.enemies);
    this.physics.add.overlap(this.player, this.enemies, (player, enemy) => {
      player.takeDamage(enemy.type === 'boss' ? 20 : 12);
    });
    this.physics.add.overlap(this.player, this.enemyBullets, (player, bullet) => {
      bullet.destroy();
      player.takeDamage(10);
    });
    this.physics.add.overlap(this.arrows, this.enemies, (arrow, enemy) => {
      if (!arrow.active || !enemy.active) return;
      arrow.destroy();
      enemy.takeHit(2);
    });

    this.makeHUD();
    this.updateHUD();
    this.keys = this.input.keyboard.addKeys({
      pausa: Phaser.Input.Keyboard.KeyCodes.ESC,
      menu: Phaser.Input.Keyboard.KeyCodes.M
    });


    if (this.stage.mode === 'boss') new Enemy(this, 500, 135, 'boss');
    else this.spawnEnemy();
    this.updateObjective();
    this.spawnTimer = this.time.addEvent({
      delay: this.stage.delay,
      callback: this.spawnEnemy,
      callbackScope: this,
      loop: true
    });
  }

  /**
   * Dibuja un suelo provisional sin las plataformas del proyecto anterior.
   */
  drawArena() {
    const ground = this.add.graphics();
    ground.fillStyle(this.stage.color);
    ground.fillRect(ARENA.left, ARENA.top,
      ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
    ground.lineStyle(1, 0x514a37, 0.35);
    for (let x = ARENA.left + 40; x < ARENA.right; x += 40)
      ground.lineBetween(x, ARENA.top, x, ARENA.bottom);
    for (let y = ARENA.top + 40; y < ARENA.bottom; y += 40)
      ground.lineBetween(ARENA.left, y, ARENA.right, y);
    ground.lineStyle(4, this.stage.border);
    ground.strokeRect(ARENA.left, ARENA.top,
      ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);

    // Pequeños detalles del suelo. No tienen colisión.
    ground.fillStyle(this.stage.border, 0.18);
    for (let x = ARENA.left + 55; x < ARENA.right - 25; x += 125) {
      ground.fillRect(x, ARENA.top + 10, 25, 7);
      ground.fillRect(x, ARENA.bottom - 17, 25, 7);
    }

    this.add.text(500, 61, (this.stageIndex + 1) + '/6 · ' + this.stage.name.toUpperCase(), {
      fontFamily: 'Georgia, serif', fontSize: '20px', color: '#e8c382'
    }).setOrigin(0.5);
  }

  /**
   * Genera enemigos desde alguno de los cuatro lados de la arena.
   */
  spawnEnemy() {
    if (this.isPaused || this.isFinished || this.bossDefeated) return;
    if (this.stage.mode === 'clear' && this.spawned >= this.stage.total) return;
    if (this.enemies.getChildren().length >= 12) return;

    // Probamos varias posiciones para no crear enemigos junto a Odiseo.
    for (let attempt = 0; attempt < 12; attempt++) {
      const side = Phaser.Math.Between(0, 3);
      const x = Phaser.Math.Between(ARENA.left + 20, ARENA.right - 20);
      const y = Phaser.Math.Between(ARENA.top + 20, ARENA.bottom - 20);
      const positions = [
        [ARENA.left + 20, y], [ARENA.right - 20, y],
        [x, ARENA.top + 20], [x, ARENA.bottom - 20]
      ];
      const [spawnX, spawnY] = positions[side];
      if (Phaser.Math.Distance.Between(spawnX, spawnY, this.player.x, this.player.y) > 170) {
        let type = 'normal';
        if ((this.stage.ranged && this.spawned % 3 === 0) ||
            (this.stageIndex === 0 && this.spawned % 4 === 3)) type = 'ranged';
        else if (this.stageIndex >= 1 && this.spawned % 3 === 1) type = 'fast';
        new Enemy(this, spawnX, spawnY, type);
        this.spawned++;
        return;
      }
    }
  }

  /**
   * Incrementa la puntuación y el aura cuando muere un enemigo.
   */
  enemyDefeated(enemy) {
    if (enemy.type === 'boss') this.bossDefeated = true;
    this.score++;
    this.player.addAura(10);
  }

  /**
   * Crea los indicadores mínimos de vida, aura, tiempo y arma actual.
   */
  makeHUD() {
    this.hudBars = this.add.graphics().setDepth(10);
    const style = { fontFamily: 'Arial, sans-serif', fontSize: '16px', color: '#f4efe3' };
    this.healthText = this.add.text(30, 10, '', style).setDepth(10);
    this.auraText = this.add.text(30, 39, '', style).setDepth(10);
    this.scoreText = this.add.text(500, 12, '', style).setOrigin(0.5, 0).setDepth(10);
    this.timerText = this.add.text(970, 12, '', style).setOrigin(1, 0).setDepth(10);
    this.weaponText = this.add.text(500, 557, '', style).setOrigin(0.5).setDepth(10);
    this.pauseText = this.add.text(500, 305, 'PAUSA\nESC: continuar · M: menú', {
      fontFamily: 'Arial, sans-serif', fontSize: '32px', align: 'center',
      color: '#f0c96b', backgroundColor: '#17140f'
    }).setOrigin(0.5).setDepth(20).setVisible(false);
  }

  /**
   * Actualiza el HUD a partir de los valores de la partida.
   */
  updateHUD() {
    this.hudBars.clear();
    this.hudBars.fillStyle(0x4b382c).fillRect(99, 17, 145, 12);
    this.hudBars.fillStyle(0xc8574c).fillRect(99, 17, 145 * this.player.health / 100, 12);
    this.hudBars.fillStyle(0x4b382c).fillRect(99, 46, 145, 12);
    this.hudBars.fillStyle(0xd7a84f).fillRect(99, 46, 145 * this.player.aura / 100, 12);
    this.healthText.setText('Vida');
    this.auraText.setText('Aura');
    this.scoreText.setText('Bajas: ' + this.score);
    this.updateObjective();
    const names = { espada: 'Espada', lanza: 'Lanza', arco: 'Arco (∞)' };
    this.weaponText.setText('Arma: ' + names[this.player.weapon] + (this.stage.bowOnly ? '  ·  Solo arco' : '  ·  [1] [2] [3]'));
  }

  updateObjective() {
    if (this.stage.mode === 'survival') {
      this.timerText.setText('Tiempo: ' + Math.ceil(this.remainingTime / 1000) + ' s · Meta aura: ' + this.stage.aura);
    } else if (this.stage.mode === 'boss') {
      const boss = this.enemies.getChildren().find(enemy => enemy.type === 'boss');
      this.timerText.setText(boss ? this.stage.boss + ': ' + Math.max(0, boss.health) + ' PV' : 'Elimina los enemigos restantes');
    } else {
      this.timerText.setText('Restantes: ' + (this.stage.total - this.score));
    }
  }

  updateHazard(delta) {
    this.hazardTime += delta;
    if (!this.hazard && this.hazardTime >= 5000) {
      this.hazardTime = 0;
      const x = Phaser.Math.Clamp(this.player.x, ARENA.left + 65, ARENA.right - 65);
      const y = Phaser.Math.Clamp(this.player.y, ARENA.top + 65, ARENA.bottom - 65);
      this.hazard = this.add.circle(x, y, 62, 0xe1b56c, 0.28).setStrokeStyle(3, 0xe1b56c);
    } else if (this.hazard && this.hazardTime >= 1000) {
      const distance = Phaser.Math.Distance.Between(this.hazard.x, this.hazard.y, this.player.x, this.player.y);
      if (distance < 72) this.player.takeDamage(18);
      this.hazard.destroy();
      this.hazard = null;
      this.hazardTime = 0;
    }
  }

  /**
   * Congela el movimiento y el tiempo, manteniendo los controles activos.
   */
  togglePause() {
    this.isPaused = !this.isPaused;
    this.pauseText.setVisible(this.isPaused);
    this.spawnTimer.paused = this.isPaused;
    if (this.isPaused) this.physics.world.pause();
    else this.physics.world.resume();
  }

  /**
   * Termina el encuentro al perder la vida o cumplir su objetivo.
   */
  finish(victory, message) {
    if (this.isFinished) return;
    this.isFinished = true;
    this.scene.start('end', { victory, message, score: this.score, aura: this.player.aura, stage: this.stageIndex, last: this.stageIndex === STAGES.length - 1 });
  }

  /**
   * Pausa, objetivos, temporizador y limpieza de proyectiles.
   * @override
   */
  update(time, delta) {
    if (Phaser.Input.Keyboard.JustDown(this.keys.pausa)) this.togglePause();
    if (this.isPaused && Phaser.Input.Keyboard.JustDown(this.keys.menu)) {
      this.physics.world.resume();
      this.scene.start('menu');
      return;
    }
    if (this.isPaused || this.isFinished) return;
    this.player.updateCombat();

    if (this.stage.mode === 'survival') {
      this.remainingTime = Math.max(0, this.remainingTime - delta);
      if (this.remainingTime === 0) {
        const victory = this.player.aura >= this.stage.aura;
        this.finish(victory, victory ? '¡Has superado el encuentro!' : 'No has reunido suficiente aura');
        return;
      }
    } else if (this.stage.mode === 'boss' && this.bossDefeated && this.enemies.getChildren().length === 0) {
      this.finish(true, '¡Has derrotado a ' + this.stage.boss + '!');
      return;
    } else if (this.stage.mode === 'clear' && this.score === this.stage.total) {
      this.finish(true, '¡Odiseo ha regresado a Ítaca!');
      return;
    }
    this.updateObjective();
    if (this.stage.hazard) this.updateHazard(delta);

    this.enemyBullets.getChildren().slice().forEach(bullet => {
      if (bullet.x < ARENA.left || bullet.x > ARENA.right ||
          bullet.y < ARENA.top || bullet.y > ARENA.bottom) bullet.destroy();
    });
    this.arrows.getChildren().slice().forEach(arrow => {
      if (arrow.x < ARENA.left || arrow.x > ARENA.right ||
          arrow.y < ARENA.top || arrow.y > ARENA.bottom) arrow.destroy();
    });
  }
}
