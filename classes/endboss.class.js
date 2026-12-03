class Endboss extends MovableObject {
    y = 55;
    height = 400;
    width = 250;
    moveLeftInterval;
    endbossReactionInterval;

    IMAGES_WALKING = [
        'img/4_enemie_boss_chicken/1_walk/G1.png',
        'img/4_enemie_boss_chicken/1_walk/G2.png',
        'img/4_enemie_boss_chicken/1_walk/G3.png',
        'img/4_enemie_boss_chicken/1_walk/G4.png'
    ];

    IMAGES_ALERT = [
        'img/4_enemie_boss_chicken/2_alert/G5.png',
        'img/4_enemie_boss_chicken/2_alert/G6.png',
        'img/4_enemie_boss_chicken/2_alert/G7.png',
        'img/4_enemie_boss_chicken/2_alert/G8.png',
        'img/4_enemie_boss_chicken/2_alert/G9.png',
        'img/4_enemie_boss_chicken/2_alert/G10.png',
        'img/4_enemie_boss_chicken/2_alert/G11.png',
        'img/4_enemie_boss_chicken/2_alert/G12.png'
    ];

    IMAGES_ATTACK = [
        'img/4_enemie_boss_chicken/3_attack/G13.png',
        'img/4_enemie_boss_chicken/3_attack/G14.png',
        'img/4_enemie_boss_chicken/3_attack/G15.png',
        'img/4_enemie_boss_chicken/3_attack/G16.png',
        'img/4_enemie_boss_chicken/3_attack/G17.png',
        'img/4_enemie_boss_chicken/3_attack/G18.png',
        'img/4_enemie_boss_chicken/3_attack/G19.png',
        'img/4_enemie_boss_chicken/3_attack/G20.png'
    ];

    IMAGES_HURT = [
        'img/4_enemie_boss_chicken/4_hurt/G21.png',
        'img/4_enemie_boss_chicken/4_hurt/G22.png',
        'img/4_enemie_boss_chicken/4_hurt/G23.png',
    ];

    IMAGES_DEAD = [
        'img/4_enemie_boss_chicken/5_dead/G24.png',
        'img/4_enemie_boss_chicken/5_dead/G25.png',
        'img/4_enemie_boss_chicken/5_dead/G26.png',
    ];

    isDead = false;
    isAlert = false;
    isAttacking = false;
    hits = 0;
    isHurt = false;
    deathFinished = false;
    fallInterval;
    offset = { top: 70, left: 40, right: 40, bottom: 10 };

    constructor() {
        super().loadImage(this.IMAGES_WALKING[0]);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_ALERT);
        this.loadImages(this.IMAGES_ATTACK);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);
        this.x = 2500;
        this.animate();
        this.speed = 0.15 + Math.random() * 0.5;
    }

    animate() {
        this.moveLeftInterval = setInterval(() => {
            if (!this.isDead && !this.isAlert && !this.isAttacking) {
                this.moveLeft();
            }
        }, 1000 / 60);

        this.endbossReactionInterval = setInterval(() => {
            if (!this.isDead && this.isHurt && this.currentImage < this.IMAGES_HURT.length) {
                this.playAnimation(this.IMAGES_HURT);
            } else
                if (!this.isDead && this.isAttacking) {
                    this.playAnimation(this.IMAGES_ATTACK);
                    if (this.currentImage % this.IMAGES_ATTACK.length === 6) {
                        this.greatLeapForward();
                        console.log(this.currentImage % this.IMAGES_ATTACK.length);
                    }

                } else if (!this.isDead && this.isAlert) {
                    this.playAnimation(this.IMAGES_ALERT);
                } else if (!this.isDead && !this.isAlert) {
                    this.playAnimation(this.IMAGES_WALKING);
                } else if (this.isDead && this.currentImage < this.IMAGES_DEAD.length) {
                    this.playAnimation(this.IMAGES_DEAD);
                    if (!this.fallInterval) {
                        this.applyGravityEndboss();
                    }
                }
        }, 200);
        intervalIds.push(this.endbossReactionInterval);
        intervalIds.push(this.moveLeftInterval);
    }

    takeBottleHit() {
        this.hits += 1;
        this.isHurt = true;
        this.currentImage = 0;
    }

    applyGravityEndboss() {
        this.fallInterval = setInterval(() => {
            this.y -= this.speedY;
            this.speedY -= this.acceleration;
            if (this.y > 480) {
                clearInterval(this.fallInterval);
                this.deathFinished = true;
                youWon();
            }
        }, 1000 / 25);
        intervalIds.push(this.fallInterval);
    }
}