let audioCtx: AudioContext | null = null;
let musicMasterGain: GainNode | null = null;
let musicTimerId: number | null = null;
let musicRunning = false;
let currentStep = 0;
let currentThemeIndex = 0;
let isSpeaking = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as {webkitAudioContext?: typeof AudioContext})
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function createNoiseBuffer(ctx: AudioContext, duration: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

export function playBombExplosion(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const subGain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(24, now + 0.72);

  subGain.gain.setValueAtTime(0.78, now);
  subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.88);

  osc.connect(subGain);
  subGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.9);

  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, 1.2);
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2500, now);
  filter.frequency.exponentialRampToValueAtTime(130, now + 1.05);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.65, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.12);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 1.15);
}

export function playBeatHit(muted: boolean, pitch = 210): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(pitch, now);
  osc.frequency.exponentialRampToValueAtTime(68, now + 0.09);

  g.gain.setValueAtTime(0.16, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

export function playNarratorBassImpact(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(78, now);
  osc.frequency.exponentialRampToValueAtTime(32, now + 0.36);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.32, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.44);
}

export function playSlideChime(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const freqs = [587.33, 783.99, 1046.5];
  freqs.forEach((f, idx) => {
    const start = now + idx * 0.05;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, start);
    g.gain.setValueAtTime(0.001, start);
    g.gain.linearRampToValueAtTime(0.055, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, start + 0.38);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.4);
  });
}

export function playRocketLaunch(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(280, now);
  osc.frequency.exponentialRampToValueAtTime(920, now + 0.36);

  oscGain.gain.setValueAtTime(0.001, now);
  oscGain.gain.linearRampToValueAtTime(0.04, now + 0.05);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.4);
}

export function playFireworkBurst(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, 0.34);
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1900, now);
  filter.frequency.exponentialRampToValueAtTime(220, now + 0.3);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.34);
}

interface MelodyNote {
  freq: number;
  dur: number;
  sitar?: boolean;
  tabla: 'dha' | 'dhin' | 'na' | 'ta';
}

// 5 Distinct Hindi/Bollywood-inspired musical movements that switch per photo/page!
const HINDI_THEMES: Array<{
  notes: MelodyNote[];
  chords: number[][];
  wave: OscillatorType;
}> = [
  // Theme 0: Upbeat Raag Bhupali Opening Fanfare
  {
    wave: 'triangle',
    chords: [
      [261.63, 329.63, 392.0],
      [196.0, 246.94, 293.66],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
    ],
    notes: [
      {freq: 523.25, dur: 0.24, tabla: 'dha'},
      {freq: 587.33, dur: 0.24, tabla: 'na'},
      {freq: 659.25, dur: 0.28, sitar: true, tabla: 'dhin'},
      {freq: 783.99, dur: 0.36, sitar: true, tabla: 'dhin'},
      {freq: 880.0, dur: 0.24, tabla: 'dha'},
      {freq: 783.99, dur: 0.24, tabla: 'na'},
      {freq: 659.25, dur: 0.38, sitar: true, tabla: 'dhin'},
      {freq: 587.33, dur: 0.22, tabla: 'ta'},
    ],
  },
  // Theme 1: Emotional Struggle Bansuri Theme (Photo 1)
  {
    wave: 'sine',
    chords: [
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66],
      [220.0, 261.63, 329.63],
    ],
    notes: [
      {freq: 659.25, dur: 0.32, tabla: 'dha'},
      {freq: 587.33, dur: 0.28, tabla: 'na'},
      {freq: 523.25, dur: 0.36, sitar: true, tabla: 'dhin'},
      {freq: 493.88, dur: 0.28, tabla: 'ta'},
      {freq: 440.0, dur: 0.42, sitar: true, tabla: 'dha'},
      {freq: 523.25, dur: 0.26, tabla: 'na'},
      {freq: 587.33, dur: 0.34, tabla: 'dhin'},
      {freq: 659.25, dur: 0.42, sitar: true, tabla: 'dhin'},
    ],
  },
  // Theme 2: Rising Hope Santoor & Tabla Groove (Photo 2)
  {
    wave: 'triangle',
    chords: [
      [293.66, 369.99, 440.0],
      [246.94, 293.66, 369.99],
      [196.0, 246.94, 293.66],
      [220.0, 277.18, 329.63],
    ],
    notes: [
      {freq: 587.33, dur: 0.22, sitar: true, tabla: 'dha'},
      {freq: 659.25, dur: 0.22, tabla: 'na'},
      {freq: 739.99, dur: 0.28, sitar: true, tabla: 'dhin'},
      {freq: 880.0, dur: 0.36, sitar: true, tabla: 'dha'},
      {freq: 987.77, dur: 0.24, tabla: 'na'},
      {freq: 880.0, dur: 0.24, tabla: 'dhin'},
      {freq: 739.99, dur: 0.32, sitar: true, tabla: 'ta'},
      {freq: 587.33, dur: 0.34, tabla: 'dha'},
    ],
  },
  // Theme 3: Triumphant CEO Victory Anthem (Photo 3)
  {
    wave: 'triangle',
    chords: [
      [261.63, 329.63, 392.0],
      [293.66, 349.23, 440.0],
      [196.0, 246.94, 293.66],
      [261.63, 329.63, 392.0],
    ],
    notes: [
      {freq: 783.99, dur: 0.24, sitar: true, tabla: 'dha'},
      {freq: 880.0, dur: 0.24, tabla: 'na'},
      {freq: 1046.5, dur: 0.38, sitar: true, tabla: 'dhin'},
      {freq: 987.77, dur: 0.24, tabla: 'ta'},
      {freq: 880.0, dur: 0.26, tabla: 'dha'},
      {freq: 783.99, dur: 0.28, sitar: true, tabla: 'na'},
      {freq: 659.25, dur: 0.3, tabla: 'dhin'},
      {freq: 783.99, dur: 0.42, sitar: true, tabla: 'dha'},
    ],
  },
  // Theme 4: Grand Congratulation Finale Celebration
  {
    wave: 'triangle',
    chords: [
      [261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66],
      [261.63, 329.63, 392.0],
    ],
    notes: [
      {freq: 523.25, dur: 0.2, sitar: true, tabla: 'dha'},
      {freq: 659.25, dur: 0.2, tabla: 'na'},
      {freq: 783.99, dur: 0.24, sitar: true, tabla: 'dhin'},
      {freq: 1046.5, dur: 0.38, sitar: true, tabla: 'dha'},
      {freq: 880.0, dur: 0.22, tabla: 'na'},
      {freq: 1046.5, dur: 0.26, sitar: true, tabla: 'dhin'},
      {freq: 987.77, dur: 0.24, tabla: 'ta'},
      {freq: 1046.5, dur: 0.46, sitar: true, tabla: 'dha'},
    ],
  },
];

function triggerDholakTabla(
  ctx: AudioContext,
  dest: AudioNode,
  time: number,
  stroke: 'dha' | 'dhin' | 'na' | 'ta',
): void {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();

  if (stroke === 'dha' || stroke === 'dhin') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(stroke === 'dha' ? 148 : 128, time);
    osc.frequency.exponentialRampToValueAtTime(56, time + 0.16);
    g.gain.setValueAtTime(stroke === 'dha' ? 0.22 : 0.17, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.19);
  } else {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(stroke === 'na' ? 320 : 410, time);
    osc.frequency.exponentialRampToValueAtTime(190, time + 0.08);
    g.gain.setValueAtTime(0.09, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
  }

  osc.connect(g);
  g.connect(dest);
  osc.start(time);
  osc.stop(time + 0.21);
}

function triggerHindiLead(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  time: number,
  dur: number,
  wave: OscillatorType,
  sitar?: boolean,
): void {
  if (freq <= 0) return;

  const osc = ctx.createOscillator();
  const vib = ctx.createOscillator();
  const vibGain = ctx.createGain();
  const gain = ctx.createGain();

  osc.type = wave;
  osc.frequency.setValueAtTime(freq, time);

  vib.frequency.setValueAtTime(5.2, time);
  vibGain.gain.setValueAtTime(3.6, time);
  vib.connect(vibGain);
  vibGain.connect(osc.frequency);

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(0.13, time + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, time + dur + 0.18);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2200, time);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(dest);

  osc.start(time);
  vib.start(time);
  osc.stop(time + dur + 0.22);
  vib.stop(time + dur + 0.22);

  if (sitar) {
    const sOsc = ctx.createOscillator();
    const sGain = ctx.createGain();
    sOsc.type = 'sawtooth';
    sOsc.frequency.setValueAtTime(freq * 2, time);

    const sFilter = ctx.createBiquadFilter();
    sFilter.type = 'bandpass';
    sFilter.frequency.setValueAtTime(freq * 2.2, time);
    sFilter.Q.value = 3.2;

    sGain.gain.setValueAtTime(0.06, time);
    sGain.gain.exponentialRampToValueAtTime(0.0008, time + 0.34);

    sOsc.connect(sFilter);
    sFilter.connect(sGain);
    sGain.connect(dest);
    sOsc.start(time);
    sOsc.stop(time + 0.36);
  }
}

function triggerHarmoniumPad(
  ctx: AudioContext,
  dest: AudioNode,
  freqs: number[],
  time: number,
  dur: number,
): void {
  freqs.forEach((f) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, time);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.032, time + 0.12);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(time);
    osc.stop(time + dur + 0.05);
  });
}

function updateMusicDucking(muted: boolean): void {
  if (!audioCtx || !musicMasterGain) return;
  const target = muted ? 0 : isSpeaking ? 0.22 : 0.72;
  musicMasterGain.gain.setTargetAtTime(target, audioCtx.currentTime, 0.08);
}

export function setMusicTheme(themeIndex: number): void {
  currentThemeIndex = Math.abs(themeIndex) % HINDI_THEMES.length;
  currentStep = 0;
}

export function startHindiCelebrationMusic(
  muted: boolean,
  themeIndex = 0,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  stopHindiCelebrationMusic();
  currentThemeIndex = Math.abs(themeIndex) % HINDI_THEMES.length;

  musicMasterGain = ctx.createGain();
  musicMasterGain.gain.setValueAtTime(
    muted ? 0 : isSpeaking ? 0.22 : 0.72,
    ctx.currentTime,
  );
  musicMasterGain.connect(ctx.destination);

  musicRunning = true;
  currentStep = 0;

  const scheduleNext = () => {
    if (!musicRunning || !audioCtx || !musicMasterGain) return;
    const theme = HINDI_THEMES[currentThemeIndex % HINDI_THEMES.length];
    const step = theme.notes[currentStep % theme.notes.length];
    const now = audioCtx.currentTime + 0.03;

    triggerHindiLead(
      audioCtx,
      musicMasterGain,
      step.freq,
      now,
      step.dur,
      theme.wave,
      step.sitar,
    );
    triggerDholakTabla(audioCtx, musicMasterGain, now, step.tabla);

    if (currentStep % 4 === 0) {
      const chord =
        theme.chords[Math.floor(currentStep / 4) % theme.chords.length];
      triggerHarmoniumPad(audioCtx, musicMasterGain, chord, now, 1.0);
    }

    currentStep++;
    musicTimerId = window.setTimeout(scheduleNext, step.dur * 1000);
  };

  scheduleNext();
}

export function setMusicMuted(muted: boolean): void {
  if (muted) {
    stopSpeech();
  }
  updateMusicDucking(muted);
}

export function stopHindiCelebrationMusic(): void {
  musicRunning = false;
  if (musicTimerId !== null) {
    window.clearTimeout(musicTimerId);
    musicTimerId = null;
  }
  if (musicMasterGain) {
    try {
      musicMasterGain.disconnect();
    } catch {
      // ignore disconnect errors
    }
    musicMasterGain = null;
  }
}

let cachedVoices: SpeechSynthesisVoice[] = [];

function loadAvailableVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) {
    cachedVoices = list;
  }
  return cachedVoices.length > 0 ? cachedVoices : list;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadAvailableVoices();
  try {
    window.speechSynthesis.addEventListener('voiceschanged', loadAvailableVoices);
  } catch {
    window.speechSynthesis.onvoiceschanged = loadAvailableVoices;
  }
}

const FEMALE_HINDI_RE =
  /(?:google\s*हिन्दी|google\s*hindi|-hia-|-hie-|swara|neerja|lekha|kalpana|heera|kiyara|shruti|aditi|raveena|priya|ananya|\bfemale\b|\bwoman\b)/i;
const MALE_HINDI_RE =
  /(?:-hid-|-hif-|hemant|madhur|prabhat|rishi|\bmale\b|\bman\b)/i;

function pickHindiFemaleVoice(
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const hindiVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith('hi'),
  );
  if (hindiVoices.length) {
    const naturalFemale = hindiVoices.find(
      (v) =>
        /google\s*हिन्दी|google\s*hindi|swara|neerja|natural|online|-hia-|-hie-/i.test(
          v.name,
        ) && !MALE_HINDI_RE.test(v.name),
    );
    if (naturalFemale) return naturalFemale;

    const femaleHindi = hindiVoices.find(
      (v) => FEMALE_HINDI_RE.test(v.name) && !MALE_HINDI_RE.test(v.name),
    );
    if (femaleHindi) return femaleHindi;

    const nonMaleHindi = hindiVoices.find((v) => !MALE_HINDI_RE.test(v.name));
    return nonMaleHindi ?? hindiVoices[0];
  }
  return (
    voices.find((v) =>
      /female|woman|zira|samantha|victoria|karen|veena/i.test(v.name),
    ) ??
    voices.find((v) => v.lang.startsWith('en')) ??
    voices[0]
  );
}

export function unlockSpeechOnClick(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    loadAvailableVoices();
  } catch {
    // ignore speech init issues
  }
}

export interface SpeechWordSyncState {
  phraseIndex: number;
  wordIndex: number;
  completed: boolean;
}

let speechWatchdogId: number | null = null;
let speechWordTimerId: number | null = null;
let speechPauseTimerId: number | null = null;
let activeSpeechSession = 0;

function clearSpeechTimers(): void {
  if (speechWatchdogId !== null) {
    window.clearInterval(speechWatchdogId);
    speechWatchdogId = null;
  }
  if (speechWordTimerId !== null) {
    window.clearInterval(speechWordTimerId);
    speechWordTimerId = null;
  }
  if (speechPauseTimerId !== null) {
    window.clearTimeout(speechPauseTimerId);
    speechPauseTimerId = null;
  }
}

interface WordSpanInfo {
  startChar: number;
  endChar: number;
  cumEndRatio: number;
}

function buildWordTimeline(phrase: string): {
  words: WordSpanInfo[];
  estDurationMs: number;
} {
  const words: WordSpanInfo[] = [];
  const rawWeights: number[] = [];
  const regex = /\S+/g;
  let match: RegExpExecArray | null = null;

  while ((match = regex.exec(phrase)) !== null) {
    const token = match[0];
    const startChar = match.index;
    const endChar = startChar + token.length;
    const cleanLen = token.replace(/[।,!?.—\-:'"()]/g, '').length;
    let weight = Math.max(2.2, cleanLen * 1.05);
    if (/[।!?]/.test(token)) weight += 5.0;
    else if (/[,;—]/.test(token)) weight += 2.6;
    rawWeights.push(weight);
    words.push({startChar, endChar, cumEndRatio: 1});
  }

  const totalWeight = rawWeights.reduce((acc, w) => acc + w, 0) || 1;
  let running = 0;
  for (let i = 0; i < words.length; i++) {
    running += rawWeights[i];
    words[i].cumEndRatio = running / totalWeight;
  }

  // Calibrated to Hindi TTS rate 0.89 (~78ms per weighted Devanagari unit)
  const estDurationMs = Math.max(1150, totalWeight * 78);
  return {words, estDurationMs};
}

export function speakNarrator(
  input: string | string[],
  muted: boolean,
  onComplete?: () => void,
  onWordSync?: (state: SpeechWordSyncState) => void,
): void {
  clearSpeechTimers();
  activeSpeechSession++;
  const sessionId = activeSpeechSession;

  const phrases = (Array.isArray(input) ? input : [input])
    .map((p) => p.trim())
    .filter(Boolean);

  if (
    muted ||
    phrases.length === 0 ||
    typeof window === 'undefined' ||
    !('speechSynthesis' in window)
  ) {
    onWordSync?.({
      phraseIndex: Math.max(0, phrases.length - 1),
      wordIndex: Number.MAX_SAFE_INTEGER,
      completed: true,
    });
    onComplete?.();
    return;
  }

  let finishedAll = false;
  const finishAll = () => {
    if (finishedAll || sessionId !== activeSpeechSession) return;
    finishedAll = true;
    clearSpeechTimers();
    isSpeaking = false;
    updateMusicDucking(muted);
    onWordSync?.({
      phraseIndex: Math.max(0, phrases.length - 1),
      wordIndex: Number.MAX_SAFE_INTEGER,
      completed: true,
    });
    onComplete?.();
  };

  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore cancel errors
  }

  let idx = 0;

  const speakNextPhrase = () => {
    if (finishedAll || sessionId !== activeSpeechSession) return;
    if (idx >= phrases.length) {
      finishAll();
      return;
    }

    const currentPhraseIdx = idx;
    const phrase = phrases[idx++];
    const {words, estDurationMs} = buildWordTimeline(phrase);
    let currentWordIdx = -1;
    let phraseSettled = false;

    const emitWord = (wIdx: number) => {
      if (sessionId !== activeSpeechSession || words.length === 0) return;
      const clamped = Math.max(0, Math.min(words.length - 1, wIdx));
      if (clamped > currentWordIdx) {
        currentWordIdx = clamped;
        onWordSync?.({
          phraseIndex: currentPhraseIdx,
          wordIndex: clamped,
          completed: false,
        });
      }
    };

    const onPhraseDone = () => {
      if (phraseSettled || sessionId !== activeSpeechSession) return;
      phraseSettled = true;
      emitWord(Math.max(0, words.length - 1));
      clearSpeechTimers();
      if (idx < phrases.length) {
        speechPauseTimerId = window.setTimeout(speakNextPhrase, 270);
      } else {
        finishAll();
      }
    };

    try {
      const utterance = new SpeechSynthesisUtterance(phrase);
      const voices = loadAvailableVoices();
      const voice = pickHindiFemaleVoice(voices);
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || 'hi-IN';
      utterance.pitch = 1.02;
      utterance.rate = 0.89;
      utterance.volume = 1;

      let started = false;
      let startTime = performance.now();
      let lastBoundaryClock = 0;
      let virtualOffsetMs = 0;

      utterance.onstart = () => {
        if (sessionId !== activeSpeechSession) return;
        started = true;
        startTime = performance.now();
        isSpeaking = true;
        updateMusicDucking(muted);
        emitWord(0);

        if (speechWordTimerId !== null) {
          window.clearInterval(speechWordTimerId);
        }
        speechWordTimerId = window.setInterval(() => {
          if (sessionId !== activeSpeechSession || phraseSettled) return;
          const now = performance.now();
          // Pause synthetic advance briefly if native onboundary fired within last 650ms
          if (lastBoundaryClock > 0 && now - lastBoundaryClock < 650) {
            return;
          }
          const elapsed = now - startTime + virtualOffsetMs;
          const ratio = Math.min(0.98, elapsed / estDurationMs);
          let targetIdx = 0;
          for (let i = 0; i < words.length; i++) {
            targetIdx = i;
            if (words[i].cumEndRatio >= ratio) break;
          }
          emitWord(targetIdx);
        }, 55);
      };

      utterance.onboundary = (event: SpeechSynthesisEvent) => {
        if (sessionId !== activeSpeechSession || phraseSettled) return;
        if (typeof event.charIndex === 'number' && event.charIndex >= 0) {
          let matchedIdx = currentWordIdx < 0 ? 0 : currentWordIdx;
          for (let i = 0; i < words.length; i++) {
            if (event.charIndex >= words[i].startChar) {
              matchedIdx = i;
            } else {
              break;
            }
          }
          lastBoundaryClock = performance.now();
          const prevRatio =
            matchedIdx > 0 ? words[matchedIdx - 1].cumEndRatio : 0;
          const elapsed = performance.now() - startTime;
          virtualOffsetMs = prevRatio * estDurationMs - elapsed;
          emitWord(matchedIdx);
        }
      };

      utterance.onend = onPhraseDone;
      utterance.onerror = onPhraseDone;

      window.speechSynthesis.speak(utterance);

      speechWatchdogId = window.setInterval(() => {
        if (sessionId !== activeSpeechSession) {
          clearSpeechTimers();
          return;
        }
        const elapsed = performance.now() - startTime;
        const synthSpeaking = window.speechSynthesis.speaking;
        if (started && !synthSpeaking && elapsed > 700) {
          onPhraseDone();
        } else if (!started && elapsed > 2300 && !synthSpeaking) {
          onPhraseDone();
        } else if (elapsed > 14000) {
          try {
            window.speechSynthesis.cancel();
          } catch {
            // ignore
          }
          onPhraseDone();
        }
      }, 220);
    } catch {
      onPhraseDone();
    }
  };

  speakNextPhrase();
}

export function stopSpeech(): void {
  activeSpeechSession++;
  clearSpeechTimers();
  isSpeaking = false;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore cancel errors
    }
  }
}
