class BackgroundMusic {

    audio;
    BACKGROUNDSONG = 'audio/99instrumentals-latin-america-643044.mp3';

    constructor() {
        this.loadAudio(this.BACKGROUNDSONG);
    }

    loadAudio(path) {
            this.audio = new Audio();
            this.audio.src = path;
            this.audio.loop = true;
            this.audio.volume = 0.3;
    }
}