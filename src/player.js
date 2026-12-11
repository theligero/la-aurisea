/**
 * Odiseo: movimiento en cuatro direcciones, vida, aura y arma equipada.
 */
export default class Player extends Phaser.GameObjects.Sprite {
  /**
   * @param {Phaser.Scene} scene Escena a la que pertenece el jugador
   * @param {number} x Coordenada X
   * @param {number} y Coordenada Y
   * @param {boolean} bowOnly Si el nivel obliga a usar arco
   */
  constructor(scene, x, y, bowOnly = false) {
    super(scene, x, y, 'player_walk');
    this.scene.add.existing(this);
    this.scene.physics.add.existing(this);

    this.setScale(2.5).setDepth(1);
    this.body.setCollideWorldBounds(true);

    this.speed = 250;
    this.health = 100;
    this.aura = 0;
    this.bowOnly = bowOnly;
    this.weapon = bowOnly ? 'arco' : 'espada';
    this.lastAttack = -1000;
    this.invulnerableUntil = 0;
    
    // Solo puede haber una espada visible al mismo tiempo.
    this.swords = scene.add.group({ maxSize: 1 });
    this.sword = null;
    this.attackTime = 0;

    this.setFrame(0);
    this.facing = 'down';
    this.angleAttack = Math.PI / 2;

    this.cursors = scene.input.keyboard.createCursorKeys();
    this.wasd = scene.input.keyboard.addKeys('W,A,S,D');
    this.keys = scene.input.keyboard.addKeys({
      espada: Phaser.Input.Keyboard.KeyCodes.ONE,
      lanza: Phaser.Input.Keyboard.KeyCodes.TWO,
      arco: Phaser.Input.Keyboard.KeyCodes.THREE,
      ataque: Phaser.Input.Keyboard.KeyCodes.SPACE
    });
  }

  /**
   * Cambia de arma cuando se pulsa 1, 2 o 3.
   */
  selectWeapon(weapon) {
    if (this.attackTime > 0) return;
    if (this.bowOnly && weapon !== 'arco') return;
    this.weapon = weapon;
    this.scene.updateHUD();
  }

  // Level llama a este método después de comprobar la pausa.
  updateCombat() {
    if (Phaser.Input.Keyboard.JustDown(this.keys.espada)) this.selectWeapon('espada');
    if (Phaser.Input.Keyboard.JustDown(this.keys.lanza)) this.selectWeapon('lanza');
    if (Phaser.Input.Keyboard.JustDown(this.keys.arco)) this.selectWeapon('arco');
    if (Phaser.Input.Keyboard.JustDown(this.keys.ataque)) this.attack();
  }

  /**
   * Ejecuta el ataque si ha transcurrido el tiempo de reutilización.
   */
  attack() {
    const cooldowns = { espada: 300, lanza: 600, arco: 450 };
    if (this.attackTime > 0 || this.scene.isPaused || this.scene.isFinished ||
        this.scene.time.now - this.lastAttack < cooldowns[this.weapon]) return;

    this.lastAttack = this.scene.time.now;
    if (this.weapon === 'arco') this.shootArrow();
    else {
      this.meleeAttack();
      if (this.weapon === 'espada') this.showSword();
    }
  }

  // Crea una flecha en la dirección en la que mira Odiseo.
  shootArrow() {
    const angle = this.angleAttack;
    const horizontal = this.facing === 'left' || this.facing === 'right';
    const arrow = this.scene.add.sprite(this.x + Math.cos(angle) * 22,
      this.y + Math.sin(angle) * 22, horizontal ? 'arrow_h' : 'arrow_v').setScale(2);
    if (horizontal) arrow.setFlipX(this.facing === 'left');
    else arrow.setFlipY(this.facing === 'down');
    this.scene.physics.add.existing(arrow);
    this.scene.arrows.add(arrow);
    arrow.body.setSize(horizontal ? 14 : 6, horizontal ? 6 : 14, true);
    arrow.body.setVelocity(Math.cos(angle) * 560, Math.sin(angle) * 560);
  }

  // La espada tiene más apertura y la lanza más alcance.
  meleeAttack() {
    const x = this.x;
    const y = this.y;
    const angle = this.angleAttack;
    const isSword = this.weapon === 'espada';
    const range = isSword ? 85 : 150;
    const halfAngle = isSword ? Math.PI / 3 : Math.PI / 7;
    const damage = 2;

    this.scene.enemies.getChildren().slice().forEach(enemy => {
      if (!enemy.active) return;
      const distance = Phaser.Math.Distance.Between(x, y, enemy.x, enemy.y);
      const direction = Phaser.Math.Angle.Between(x, y, enemy.x, enemy.y);
      if (distance <= range && Math.abs(Phaser.Math.Angle.Wrap(direction - angle)) <= halfAngle)
        enemy.takeHit(damage);
    });

    // Indicador del alcance de cada arma.
    const effect = this.scene.add.graphics();
    effect.lineStyle(isSword ? 2 : 3, isSword ? 0xe8bb70 : 0xd0d9dc, isSword ? 0.45 : 1);
    if (isSword) {
      effect.beginPath();
      effect.arc(x, y, range, angle - halfAngle, angle + halfAngle);
      effect.strokePath();
    } else {
      effect.lineBetween(x, y, x + Math.cos(angle) * range, y + Math.sin(angle) * range);
    }
    this.scene.time.delayedCall(110, () => effect.destroy());
  }

  // Sacamos la espada del pool y la orientamos igual que al jugador.
  showSword() {
    const horizontal = this.facing === 'left' || this.facing === 'right';
    const texture = horizontal ? 'sword_h' : 'sword_v';
    const sword = this.swords.get(this.x + Math.cos(this.angleAttack) * 46,
      this.y + Math.sin(this.angleAttack) * 46, texture);
    if (!sword) return;
    sword.setTexture(texture).setActive(true).setVisible(true).setScale(3.5);
    sword.setFlipX(this.facing === 'left');
    sword.setFlipY(this.facing === 'down');
    sword.setDepth(2);
    this.sword = sword;
    this.attackTime = 200;
    this.body.setVelocity(0);
    this.play(horizontal ? 'attacking_side' : 'attacking_' + this.facing);
  }

  addAura(amount) {
    this.aura = Math.min(100, this.aura + amount);
    this.scene.updateHUD();
  }

  /**
   * Recibe daño y evita impactos consecutivos durante un breve intervalo.
   */
  takeDamage(amount) {
    if (this.scene.time.now < this.invulnerableUntil || this.scene.isFinished) return;

    this.health = Math.max(0, this.health - amount);
    this.aura = Math.max(0, this.aura - 8);
    this.invulnerableUntil = this.scene.time.now + 900;
    this.setTint(0xff7777);
    this.setAlpha(0.65);
    this.scene.time.delayedCall(180, () => {
      if (this.active) this.clearTint();
    });
    this.scene.time.delayedCall(900, () => {
      if (this.active) this.setAlpha(1);
    });
    this.scene.updateHUD();

    if (this.health === 0) this.scene.finish(false, 'Odiseo ha caído en combate');
  }

  /**
   * Mueve al personaje en un solo eje y conserva la última orientación.
   * @override
   */
  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    if (this.scene.isPaused || this.scene.isFinished) {
      this.body.setVelocity(0);
      this.anims.pause();
      return;
    }

    this.anims.resume();
    // Durante la estocada no cambiamos de dirección ni de animación.
    if (this.attackTime > 0) {
      this.attackTime -= delta;
      this.body.setVelocity(0);
      if (this.attackTime > 0) return;
      this.swords.killAndHide(this.sword);
      this.sword = null;
      this.attackTime = 0;
      this.anims.stop();
      this.setTexture('player_walk');
    }
    const left = this.cursors.left.isDown || this.wasd.A.isDown;
    const right = this.cursors.right.isDown || this.wasd.D.isDown;
    const up = this.cursors.up.isDown || this.wasd.W.isDown;
    const down = this.cursors.down.isDown || this.wasd.S.isDown;

    let vx = 0;
    let vy = 0;
    if (left && !right) {
      vx = -this.speed;
      this.facing = 'left';
      this.angleAttack = Math.PI;
    } else if (right && !left) {
      vx = this.speed;
      this.facing = 'right';
      this.angleAttack = 0;
    } else if (up && !down) {
      vy = -this.speed;
      this.facing = 'up';
      this.angleAttack = -Math.PI / 2;
    } else if (down && !up) {
      vy = this.speed;
      this.facing = 'down';
      this.angleAttack = Math.PI / 2;
    }
    this.body.setVelocity(vx, vy);
    const side = this.facing === 'left' || this.facing === 'right';
    const animation = side ? 'walking_side' : 'walking_' + this.facing;
    this.setFlipX(this.facing === 'left');
    if (vx !== 0 || vy !== 0) this.play(animation, true);
    else {
      this.anims.stop();
      this.setFrame(side ? 2 : this.facing === 'up' ? 4 : 0);
    }
  }
}
