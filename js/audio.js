import { AUDIO_TRACKS } from "../data/works.js";

/**
 * Reprodutor de Áudio Real (arquivos MP3 em assets/audio/)
 * Suporta fade suave, controle de volume, loop e aviso caso o MP3 ainda não esteja na pasta.
 */
class RealAudioPlayer {
  constructor() {
    this.audio = new Audio();
    this.audio.loop = true;
    this.audio.preload = "none";
    this.targetVolume = 0.45;
    this.audio.volume = this.targetVolume;
    this.currentKey = "mute";
    this.fadeTimer = null;
    this.onErrorCallback = null;

    this.audio.addEventListener("error", () => {
      if (this.currentKey !== "mute" && this.onErrorCallback) {
        this.onErrorCallback(this.currentKey);
      }
      this.currentKey = "mute";
    });
  }

  setOnError(cb) {
    this.onErrorCallback = cb;
  }

  setVolume(val) {
    this.targetVolume = Math.min(1, Math.max(0, Number(val)));
    if (!this.audio.paused) {
      this.audio.volume = this.targetVolume;
    }
  }

  fadeTo(goalVolume, durationMs = 650, onComplete = null) {
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    const steps = 16;
    const stepTime = durationMs / steps;
    const startVol = this.audio.volume;
    const delta = (goalVolume - startVol) / steps;
    let count = 0;

    this.fadeTimer = setInterval(() => {
      count++;
      const next = Math.min(1, Math.max(0, startVol + delta * count));
      this.audio.volume = next;
      if (count >= steps) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
        if (onComplete) onComplete();
      }
    }, stepTime);
  }

  select(trackKey, onStateChange) {
    if (trackKey === "mute" || !AUDIO_TRACKS[trackKey]) {
      this.currentKey = "mute";
      if (!this.audio.paused) {
        this.fadeTo(0, 450, () => {
          this.audio.pause();
          this.audio.currentTime = 0;
        });
      }
      if (onStateChange) onStateChange("mute", "Mudo");
      return;
    }

    const track = AUDIO_TRACKS[trackKey];
    this.currentKey = trackKey;
    this.audio.src = track.src;
    this.audio.volume = 0.02;

    this.audio
      .play()
      .then(() => {
        this.fadeTo(this.targetVolume, 750);
        if (onStateChange) onStateChange(trackKey, track.label);
      })
      .catch(() => {
        if (this.onErrorCallback) this.onErrorCallback(trackKey);
        this.currentKey = "mute";
        if (onStateChange) onStateChange("mute", "Mudo");
      });
  }
}

export const audioPlayer = new RealAudioPlayer();
