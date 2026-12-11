/** Enemigos: perseguidor, tirador y jefe. */
export default class Enemy extends Phaser.GameObjects.Sprite {
  constructor(scene, x, y, type = 'normal') {
    super(scene, x, y, 'enemy');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    scene.enemies.add(this);
    this.type = type;
    this.body.setCircle(13, 3, 3);
    this.body.setCollideWorldBounds(true);
    this.health = 2;
    this.speed = Phaser.Math.Between(65, 95);
    this.lastShot = scene.time.now;
    if (type === 'ranged') {
      this.setTint(0x83bdde);
      this.speed = 65;
    } else if (type === 'boss') {
      this.setScale(2);
      this.setTint(0xe4c56a);
      this.health = scene.stage.bossHealth;
      this.speed = 52;
    } else if (type === 'fast') {
      this.setTint(0xe68c8c);
      this.health = 1;
      this.speed = 125;
    }
    this.normalTint = type === 'ranged' ? 0x83bdde : type === 'boss' ? 0xe4c56a : type === 'fast' ? 0xe68c8c : 0xffffff;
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
      return;
    }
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
  }
}
