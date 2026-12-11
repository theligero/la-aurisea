/** Enemigos: perseguidor, tirador y jefe. */
export default class Enemy extends Phaser.GameObjects.Sprite {
  constructor(scene, x, y, type = 'normal') {
    super(scene, x, y, 'octorok', type === 'ranged' ? 4 : 0);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    scene.enemies.add(this);
    this.type = type;
    this.body.setCollideWorldBounds(true);
    this.setScale(2);
    this.health = 2;
    this.speed = Phaser.Math.Between(65, 95);
    this.lastShot = scene.time.now;
    if (type === 'ranged') {
      this.speed = 65;
    } else if (type === 'boss') {
      this.setScale(4);
      this.setTint(0xe4c56a);
      this.health = scene.stage.bossHealth;
      this.speed = 52;
    } else if (type === 'fast') {
      this.setScale(1.5);
      this.health = 1;
      this.speed = 125;
    }
    this.normalTint = type === 'boss' ? 0xe4c56a : 0xffffff;
    this.color = type === 'ranged' || (type === 'boss' && scene.stage.ranged) ? 'blue' : 'orange';
  }

  takeHit(damage) {
    if (!this.active) return;
    this.health -= damage;
    if (this.health <= 0) {
      this.scene.enemyDefeated(this);
      this.destroy();
    } else {
      this.setTint(0xff7777);
      this.scene.time.delayedCall(100, () => {
        if (this.active) this.setTint(this.normalTint);
      });
    }
  }

  shoot() {
    const bullet = this.scene.add.circle(this.x, this.y, 6, 0x8fd8ff);
    this.scene.physics.add.existing(bullet);
    this.scene.enemyBullets.add(bullet);
    this.scene.physics.moveToObject(bullet, this.scene.player, 200);
  }

  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    if (this.scene.isPaused || this.scene.isFinished) {
      this.body.setVelocity(0);
      this.anims.pause();
      return;
    }
    this.anims.resume();
    const player = this.scene.player;
    const distance = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
    if (this.type === 'ranged' || (this.type === 'boss' && this.scene.stage.ranged)) {
      if (distance < 220) this.body.setVelocity(0);
      else this.scene.physics.moveToObject(this, player, this.speed);
      if (time - this.lastShot > 2200 && distance < 380) {
        this.lastShot = time;
        this.shoot();
      }
    } else {
      this.scene.physics.moveToObject(this, player, this.speed);
    }

    // Los frames laterales se reutilizan para izquierda y derecha.
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    const horizontal = Math.abs(dx) > Math.abs(dy);
    this.setFlipX(horizontal && dx > 0);
    this.setFlipY(!horizontal && dy < 0);
    this.play('octorok_' + this.color + (horizontal ? '_h' : '_v'), true);
  }
}
