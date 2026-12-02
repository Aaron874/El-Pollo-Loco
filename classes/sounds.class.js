class Sounds {

    music;
    bottleHit;
    pepeHurt;
    collectingCoin;
    collectingBottle;

    BACKGROUNDSONG = 'audio/99instrumentals-latin-america-643044.mp3';
    SOUND_BOTTLEHIT = 'audio/stu9-shatter-363188.mp3';
    SOUND_PEPEHURT = 'audio/stepir44-hurt-sound-435314.mp3';
    SOUND_COLLECTINGCOIN = 'audio/driken5482-retro-coin-4-236671.mp3';
    SOUND_COLLECTINGBOTTLE = 'audio/litupsubway-key-collect-sfx-522219.mp3';

    constructor(type) {
       this.music = this.loadAudio(this.BACKGROUNDSONG, 0.1, true);
       this.bottleHit = this.loadAudio(this.SOUND_BOTTLEHIT, 0.3, false);
       this.pepeHurt = this.loadAudio(this.SOUND_PEPEHURT, 0.3, false);
       this.collectingCoin = this.loadAudio(this.SOUND_COLLECTINGCOIN, 0.3, false);
       this.collectingBottle = this.loadAudio(this.SOUND_COLLECTINGBOTTLE, 0.3, false);
    }

    loadAudio(path, vlm, loop) {
        let audio = new Audio();
        audio.src = path;
        audio.loop = loop;
        audio.volume = vlm;
        return audio;
    }
}