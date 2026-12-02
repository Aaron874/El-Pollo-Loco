class Sounds {

    audio;
    BACKGROUNDSONG = 'audio/99instrumentals-latin-america-643044.mp3';
    SOUND_BOTTLEHIT = 'audio/stu9-shatter-363188.mp3';
    SOUND_PEPEHURT = 'audio/stepir44-hurt-sound-435314.mp3';
    SOUND_COLLECTINGCOIN = 'audio/driken5482-retro-coin-4-236671.mp3';
    SOUND_COLLECTINGBOTTLE = 'audio/litupsubway-key-collect-sfx-522219.mp3';

    constructor() {
        this.loadAudio(this.BACKGROUNDSONG, 0.1, true);
    }

    loadAudio(path, vlm, loop) {
            this.audio = new Audio();
            this.audio.src = path;
            this.audio.loop = loop;
            this.audio.volume = vlm;
    }
}