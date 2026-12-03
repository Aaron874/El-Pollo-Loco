class World {
    character = new Character();
    level = level1;
    ctx;
    canvas;
    keyboard;
    camera_x = 0;
    statusbarHealth = new Statusbar('health', 0);
    statusbarCoin = new Statusbar('coin', 45);
    statusbarBottle = new Statusbar('bottle', 90);
    bottles = [
        new Collectables('bottle'),
        new Collectables('bottle'),
        new Collectables('bottle'),
        new Collectables('bottle'),
        new Collectables('bottle'),
        new Collectables('bottle'),
        new Collectables('bottle'),
        new Collectables('bottle')
    ];
    coins = [
        new Collectables('coin'),
        new Collectables('coin'),
        new Collectables('coin'),
        new Collectables('coin'),
        new Collectables('coin'),
        new Collectables('coin')
    ];
    throwableObjects = [];
    drawableObject = new DrawableObject();
    runInterval;
    runAlsoInterval;

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.draw();
        this.setWorld();
        this.run();
        this.runAlso();
    }

    setWorld() {
        this.character.world = this;
    }

    run() {
        this.runInterval = setInterval(() => {
            this.checkCollisions();
            this.checkCollection(this.bottles, this.statusbarBottle, sounds.collectingBottle);
            this.checkCollection(this.coins, this.statusbarCoin, sounds.collectingCoin);
            this.checkBottleHit(this.throwableObjects);
            this.checkDistanceEndboss();
        }, 200);
        intervalIds.push(this.runInterval);
    }

    runAlso() {
        this.runAlsoInterval = setInterval(() => {
            this.checkLandedBottles();
            this.throwableObjects = this.throwableObjects.filter(b => !b.isGone);
        }, 1000 / 60);
        intervalIds.push(this.runAlsoInterval);
    }

    throwBottle() {
        if (this.statusbarBottle.amount > 0) {
            let bottle = new ThrowableObject(this.character.x + 100, this.character.y + 100);
            this.throwableObjects.push(bottle);
            this.statusbarBottle.amount -= 20;
            this.statusbarBottle.setPercentage(this.statusbarBottle.amount);
        }
    }

    checkCollisions() {
        this.level.enemies.forEach((enemy) => {
            if (this.character.isColliding(enemy) && !enemy.isDead && !this.character.isDead()) {
                sounds.pepeHurt.currentTime = 0;
                sounds.pepeHurt.play();
                if (this.character.isColliding(this.level.enemies[this.level.enemies.length - 1])) {
                    this.character.endbossHit();
                    this.statusbarHealth.setPercentage(this.character.energy);
                } else {
                    this.character.hit();
                    this.statusbarHealth.setPercentage(this.character.energy);
                }
            }
        });
    }

    checkBottleHit(items) {
        items.forEach((item) => {
            this.level.enemies.forEach((enemy) => {
                if (!item.isBroken && enemy.isColliding(item) && item.isInAir()) {
                    sounds.bottleHit.currentTime = 0;
                    sounds.bottleHit.play();
                    item.splash();
                    if (enemy instanceof Chicken) {
                        enemy.isDead = true;
                    } else if (enemy instanceof Endboss) {
                        if (enemy.hits < 3) {
                            enemy.takeBottleHit();
                        } else if (enemy.isDead === false) {
                            enemy.isHurt = false;
                            enemy.isDead = true;
                            enemy.currentImage = 0;
                        }
                    }

                }
            })
        });
    }

    checkDistanceEndboss() {
        let endboss = this.level.enemies[this.level.enemies.length - 1];
        if (endboss.isClose(this.character)) {
            endboss.isAttacking = true;
            endboss.isAlert = false;
        } else if (endboss.isNear(this.character)) {
            endboss.isAlert = true;
            endboss.isAttacking = false;
        } else {
            endboss.isAlert = false;
            endboss.isAttacking = false;
        }
    }

    checkLandedBottles() {
        this.throwableObjects.forEach((bottle) => {
            if (bottle.hasLanded && !bottle.isGone) {
                let collectable = new Collectables('bottle');
                collectable.x = bottle.x;
                this.bottles.push(collectable);
                bottle.isGone = true;
            }
        });
    }

    checkCollection(items, statusbar, collectingSound) {
        items.forEach((item, index) => {
            if (this.character.isColliding(item) && statusbar.amount < 100) {
                collectingSound.currentTime = 0;
                collectingSound.play();
                statusbar.isCollected();
                statusbar.setPercentage(statusbar.amount);
                items.splice(index, 1);
            }
        });
    }

    // draw() wird immer wieder ausgeführt
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.level.backgroundObject);
        this.addToMap(this.character);

        this.ctx.translate(-this.camera_x, 0); // space for fixed objects
        this.addToMap(this.statusbarHealth);
        this.addToMap(this.statusbarCoin);
        this.addToMap(this.statusbarBottle);
        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.level.clouds);
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.bottles);
        this.addObjectsToMap(this.coins);
        this.addObjectsToMap(this.throwableObjects);
        this.ctx.translate(-this.camera_x, 0);

        let self = this;
        requestAnimationFrame(function () {
            if (!self.isGameOver() && !self.isGameWon()) {
                self.draw();
            }
        });
    }

    isGameOver() {
        return this.character.isDead();
    }

    isGameWon() {
        return this.level.enemies[this.level.enemies.length - 1].deathFinished;
    }

    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo);
        }

        mo.draw(this.ctx);

        // mo.drawFrame(this.ctx);

        if (mo.otherDirection) {
            this.flipImageBack(mo);
        }
    }

    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }

    flipImageBack(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }

    addObjectsToMap(objects) {
        objects.forEach(o => {
            this.addToMap(o);
        });
    }
}