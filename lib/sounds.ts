let audioCtx: AudioContext | null = null

function getCtx(): AudioContext | null {
    if (typeof window === "undefined") return null
    if (!audioCtx) {
        audioCtx = new AudioContext()
    }
    return audioCtx
}

function playTone(freq: number, duration: number, volume = 0.03, type: OscillatorType = "sine") {
    const ctx = getCtx()
    if (!ctx) return

    // Respect user preference
    if (localStorage.getItem("sounds") === "off") return

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, ctx.currentTime)
    gain.gain.setValueAtTime(volume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + duration)
}

export const sounds = {
    /** Soft click — buttons, toggles */
    click: () => playTone(800, 0.08, 0.025),

    /** Success — save, publish, completion */
    success: () => {
        playTone(523, 0.1, 0.02)
        setTimeout(() => playTone(659, 0.1, 0.02), 80)
        setTimeout(() => playTone(784, 0.15, 0.025), 160)
    },

    /** Error — validation fail */
    error: () => playTone(220, 0.15, 0.02, "triangle"),

    /** Navigation — page switch */
    navigate: () => playTone(600, 0.06, 0.015),
}
