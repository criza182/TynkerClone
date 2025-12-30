"use client";

class SoundManager {
    private audioCtx: AudioContext | null = null;

    private init() {
        if (!this.audioCtx) {
            this.audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
    }

    private playTone(freq: number, type: OscillatorType, duration: number, volume: number = 0.1) {
        this.init();
        if (!this.audioCtx) return;

        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

        gain.gain.setValueAtTime(volume, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start();
        osc.stop(this.audioCtx.currentTime + duration);
    }

    playMove() {
        this.playTone(440, 'triangle', 0.1);
    }

    playTurn() {
        this.playTone(330, 'triangle', 0.1);
    }

    playWin() {
        this.playTone(523.25, 'square', 0.1);
        setTimeout(() => this.playTone(659.25, 'square', 0.1), 100);
        setTimeout(() => this.playTone(783.99, 'square', 0.3), 200);
    }

    playError() {
        this.playTone(110, 'sawtooth', 0.3, 0.05);
    }

    playClick() {
        this.playTone(880, 'sine', 0.05, 0.05);
    }
}

export const sounds = typeof window !== 'undefined' ? new SoundManager() : null;
