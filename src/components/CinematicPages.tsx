import {useEffect, useRef, useState} from 'react';
import {
  type SpeechWordSyncState,
  speakNarrator,
  stopSpeech,
} from '../utils/soundEffects';
import {SyncedSpokenText} from './SyncedSpokenText';

export interface PhotoSlideData {
  src: string;
  alt: string;
  objectPosition: string;
  direction: 'left' | 'right';
  chapterBadge: string;
  chapterTitle: string;
  story: string;
  detail: string;
  speechPhrases: string[];
}

export const PHOTO_SLIDES: PhotoSlideData[] = [
  {
    src: './assets/aistudio/149C2570-EA46-4413-8EEB-A02B5D1F0B67_f47b20cb.PNG',
    alt: 'Ishwor Rajbanshi in executive suit — Age 18, CEO of Athlete Marketing',
    objectPosition: '50% 18%',
    direction: 'left',
    chapterBadge: 'अध्याय ०१ · बचपन से आत्मनिर्भर',
    chapterTitle: 'परिवार से कभी मोबाइल नहीं माँगा — बचपन से जोड़ा हर रुपया',
    story:
      'बचपन से ही ईश्वर राजबंशी ने कभी अपने परिवार से एक मोबाइल तक नहीं माँगा। जब दूसरे बच्चे ज़िद करते थे, तब ईश्वर चुपचाप थोड़ा-थोड़ा पैसा बचाकर रखते थे। मन में बस एक ही बात थी—माँ-बाप पर बोझ नहीं बनना है, जो भी लेना है, अपनी खुद की मेहनत से लेना है।',
    detail:
      'बचपन की यही खुद्दारी और सब्र उनके पूरे सफर की सबसे मज़बूत नींव बनी।',
    speechPhrases: [
      'बचपन से ही ईश्वर ने कभी अपने परिवार से मोबाइल नहीं माँगा।',
      'वह हमेशा थोड़े-थोड़े पैसे जोड़ते रहे, ताकि अपनी मेहनत से खुद का फोन खरीद सकें।',
    ],
  },
  {
    src: './assets/aistudio/957928202_1191149593387187_6584609705725227360_n_fe725847.jpeg',
    alt: 'Ishwor Rajbanshi smiling — Age 18, Content Creator & Affiliate Marketer',
    objectPosition: '54% 26%',
    direction: 'right',
    chapterBadge: 'अध्याय ०४ · Content Creator की शुरुआत',
    chapterTitle: 'उसी ₹15,000 के मोबाइल से वीडियो बनाए और Content Creator बने',
    story:
      'उसी 15 हज़ार के मोबाइल से उन्होंने वीडियो बनाना शुरू किया। बिना किसी बड़े कैमरे के, सिर्फ अपनी हिम्मत और मेहनत से वह एक कंटेंट क्रिएटर बन गए।',
    detail:
      'कम साधनों ने कभी बड़े सपनों को नहीं रोका; वही छोटा फोन दुनिया तक पहुँचने की आवाज़ बन गया।',
    speechPhrases: [
      'उसी 15 हज़ार के मोबाइल से उन्होंने वीडियो बनाना शुरू किया।',
      'बिना किसी बड़े कैमरे के, सिर्फ अपनी हिम्मत और मेहनत से वह एक कंटेंट क्रिएटर बन गए।',
    ],
  },
  {
    src: './assets/aistudio/IMG_0061_87e8c8ee.jpeg',
    alt: 'Ishwor Rajbanshi with achievement badge — CEO of Athlete Marketing',
    objectPosition: '52% 20%',
    direction: 'left',
    chapterBadge: 'अध्याय ०६ · भगवान की कृपा',
    chapterTitle: 'आज लाखों के मोबाइल, लाखों के गैजेट्स और शानदार मुकाम',
    story:
      'आज भगवान की कृपा और उनकी मेहनत से हालात पूरी तरह बदल चुके हैं। जिनके पास कभी 15 हज़ार का फोन था, आज उनके पास लाखों के मोबाइल और लाखों के गैजेट्स हैं।',
    detail:
      'जब मेहनत सच्ची हो और भगवान पर विश्वास अटूट हो, तो हर संघर्ष खुशियों में बदल जाता है।',
    speechPhrases: [
      'आज भगवान की कृपा और उनकी मेहनत से हालात पूरी तरह बदल चुके हैं।',
      'जिनके पास कभी 15 हज़ार का फोन था, आज उनके पास लाखों के मोबाइल और लाखों के गैजेट्स हैं।',
    ],
  },
];

export const TOTAL_CINEMATIC_PAGES = 9;

const PAGE_DURATIONS_MS = [4000, 4000, 4000, 4000, 4000, 4000, 4000, 4000, 4000];

export const PAGE_SPEECH_SCRIPTS: string[][] = [
  // Page 0: Hindi female Congratulations opening
  [
    'कंग्रैचुलेशन्स ईश्वर राजबंशी!',
    'अब मैं आपको इनकी सच्ची कहानी सुनाती हूँ।',
  ],
  // Page 1: Second Page speaks "Congratulations the CEO!"
  [
    'कंग्रैचुलेशन्स द सीईओ!',
    'यह 15 हज़ार के संघर्ष की कहानी है, जहाँ बचपन की बचत और रात-दिन की मेहनत ने ईश्वर राजबंशी को एथलीट मार्केटिंग का सीईओ बना दिया।',
  ],
  // Page 2: Photo 1 - Childhood savings, never asked family
  PHOTO_SLIDES[0].speechPhrases,
  // Page 3: Paddy farming & day-night work
  [
    'धान की खेती में कड़ी मेहनत की, और रात-दिन लगातार काम किया।',
    'बचपन से की गई बचत और दिन-रात की मेहनत से एक-एक रुपया जोड़ा।',
  ],
  // Page 4: Buying the Rs 15,000 mobile
  [
    'बचपन की बचत, धान की खेती और रात-दिन की मेहनत के बाद जब ठीक 15 हज़ार रुपये पूरे हुए,',
    'तब उन्होंने अपने दम पर अपना पहला मोबाइल खरीदा।',
  ],
  // Page 5: Photo 2 - Content Creator
  PHOTO_SLIDES[1].speechPhrases,
  // Page 6: Joining Affiliate Marketing
  [
    'वीडियो बनाते-बनाते उन्होंने एफिलिएट मार्केटिंग में कदम रखा।',
    'शुरुआत में मुश्किलें बहुत आईं, लेकिन रात-दिन की मेहनत ने उन्हें कभी रुकने नहीं दिया।',
  ],
  // Page 7: Photo 3 - God's grace, lakhs of gadgets
  PHOTO_SLIDES[2].speechPhrases,
  // Page 8: CEO Summary
  [
    'भगवान के आशीर्वाद और अपनी मेहनत से आज 18 साल की उम्र में ईश्वर राजबंशी एथलीट मार्केटिंग के सीईओ हैं।',
    'उनकी यह कहानी हर उस युवा को हिम्मत देती है जो शून्य से शुरुआत करता है।',
  ],
];

interface CinematicPagesProps {
  pageIndex: number;
  muted: boolean;
  onNext: () => void;
  onBeat: (pitch?: number) => void;
}

const CONGRATS_LETTERS = 'Congratulations'.split('');
const CEO_LETTERS = ['C', 'E', 'O'];

export function CinematicPages({
  pageIndex,
  muted,
  onNext,
  onBeat,
}: CinematicPagesProps) {
  const [progress, setProgress] = useState(0);
  const [wordSync, setWordSync] = useState<SpeechWordSyncState>({
    phraseIndex: 0,
    wordIndex: -1,
    completed: false,
  });
  const durationMs = PAGE_DURATIONS_MS[pageIndex] ?? 4000;
  const minTimeDoneRef = useRef(false);
  const speechDoneRef = useRef(false);
  const advancedRef = useRef(false);
  const onNextRef = useRef(onNext);
  onNextRef.current = onNext;

  useEffect(() => {
    const timers: number[] = [];
    if (pageIndex === 0) {
      CONGRATS_LETTERS.forEach((_, idx) => {
        if (idx % 2 === 0) {
          timers.push(
            window.setTimeout(() => onBeat(260 + (idx % 5) * 30), 100 + idx * 70),
          );
        }
      });
    } else if (pageIndex === 1) {
      CEO_LETTERS.forEach((_, idx) => {
        timers.push(
          window.setTimeout(() => onBeat(220 + idx * 55), 140 + idx * 250),
        );
      });
    }
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [pageIndex, onBeat]);

  useEffect(() => {
    setProgress(0);
    setWordSync({
      phraseIndex: 0,
      wordIndex: -1,
      completed: muted,
    });
    minTimeDoneRef.current = false;
    speechDoneRef.current = false;
    advancedRef.current = false;

    const tryAdvance = () => {
      if (
        !advancedRef.current &&
        minTimeDoneRef.current &&
        speechDoneRef.current
      ) {
        advancedRef.current = true;
        onNextRef.current();
      }
    };

    const script = PAGE_SPEECH_SCRIPTS[pageIndex] ?? [];
    speakNarrator(
      script,
      muted,
      () => {
        speechDoneRef.current = true;
        tryAdvance();
      },
      (syncState) => {
        setWordSync(syncState);
      },
    );

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const rawPct = Math.min(100, (elapsed / durationMs) * 100);
      if (rawPct >= 100) {
        minTimeDoneRef.current = true;
        setProgress(speechDoneRef.current ? 100 : 96);
        tryAdvance();
        if (!advancedRef.current) {
          rafId = requestAnimationFrame(tick);
        }
        return;
      }
      setProgress(rawPct);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      stopSpeech();
    };
  }, [pageIndex, muted, durationMs]);

  const isGoldTheme = pageIndex % 2 === 1;
  const cardSurface = isGoldTheme
    ? 'border-[#FACC15]/45 bg-[#1B1405]/86'
    : 'border-[#60A5FA]/40 bg-[#071535]/88';

  const renderPhotoCard = (slideIdx: number) => {
    const slide = PHOTO_SLIDES[slideIdx];
    const slideAnim =
      slide.direction === 'left' ? 'animate-slide-left' : 'animate-slide-right';

    return (
      <div
        key={`photo-${slideIdx}`}
        className={`${slideAnim} grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden rounded-2xl border ${cardSurface} shadow-[0_24px_70px_rgba(0,0,0,0.74)] backdrop-blur-md`}
      >
        <div className="relative lg:col-span-6 h-[330px] sm:h-[420px] lg:h-[500px] overflow-hidden bg-[#040B1E]">
          <img
            src={slide.src}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            style={{objectPosition: slide.objectPosition}}
            className="animate-photo-cinematic h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#38BDF8]/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050D24]/85 via-transparent to-black/10 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#050D24]/65"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-center p-6 sm:p-8 lg:p-10 text-left">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#FACC15]">
            <span>{slide.chapterBadge}</span>
            <span aria-hidden="true">·</span>
            <span>१५ हज़ार का संघर्ष</span>
          </div>

          <h1 className="font-display mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-wide text-[#FFFBEB] text-balance">
            Ishwor Rajbanshi
          </h1>

          <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#38BDF8]">
            Chief Executive Officer · Athlete Marketing (उम्र १८ वर्ष)
          </p>

          <div className="my-5 h-px w-full bg-[#FACC15]/20" />

          <h2 className="text-base sm:text-lg font-bold text-[#FEF08A]">
            {slide.chapterTitle}
          </h2>

          <SyncedSpokenText
            phrases={slide.speechPhrases}
            sync={wordSync}
            align="left"
            className="mt-3 text-sm sm:text-base leading-relaxed"
          />

          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
            {slide.detail}
          </p>
        </div>
      </div>
    );
  };

  const renderPageContent = () => {
    // Slide 1 (0): Single-Line Congratulations + Hindi story intro
    if (pageIndex === 0) {
      return (
        <div
          key="page-congrats-open"
          className={`animate-slide-left flex flex-col items-center justify-center rounded-2xl border ${cardSurface} px-4 py-12 sm:px-10 sm:py-16 text-center shadow-[0_24px_70px_rgba(0,0,0,0.74)] backdrop-blur-md`}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#38BDF8]">
            संघर्ष और सफलता की एक सच्ची कहानी
          </p>

          <h1
            aria-label="Congratulations"
            className="font-display mt-5 flex flex-nowrap items-center justify-center whitespace-nowrap gap-x-[1px] sm:gap-x-[3px] text-[clamp(1.65rem,6.6vw,4.3rem)] font-extrabold tracking-wide"
          >
            {CONGRATS_LETTERS.map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                style={{animationDelay: `${90 + idx * 70}ms`}}
                className="animate-letter-in bg-gradient-to-b from-[#FEF9C3] via-[#FACC15] to-[#38BDF8] bg-clip-text text-transparent drop-shadow-[0_6px_24px_rgba(250,204,21,0.45)]"
              >
                {ch}
              </span>
            ))}
          </h1>

          <div
            style={{animationDelay: '750ms'}}
            className="animate-rise-bottom mt-6 max-w-2xl"
          >
            <p className="font-display text-2xl sm:text-4xl font-extrabold tracking-wide text-[#FEF08A]">
              Ishwor Rajbanshi
            </p>
          </div>

          <div className="mt-4 max-w-2xl rounded-xl border border-[#38BDF8]/25 bg-[#040E2A]/60 px-4 py-3">
            <SyncedSpokenText
              phrases={PAGE_SPEECH_SCRIPTS[0]}
              sync={wordSync}
              align="center"
              className="text-sm sm:text-lg font-medium"
            />
          </div>
        </div>
      );
    }

    // Slide 2 (1): C E O + Athlete Marketing (Spoken: Congratulations the CEO!)
    if (pageIndex === 1) {
      return (
        <div
          key="page-ceo"
          className={`animate-slide-right flex flex-col items-center justify-center rounded-2xl border ${cardSurface} px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_70px_rgba(0,0,0,0.72)] backdrop-blur-md`}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#FACC15]">
            १५ हज़ार का संघर्ष · Congratulations the CEO
          </p>

          <div
            aria-label="C E O"
            className="mt-5 flex items-center justify-center gap-4 sm:gap-8"
          >
            {CEO_LETTERS.map((letter, idx) => (
              <span
                key={letter}
                style={{animationDelay: `${120 + idx * 250}ms`}}
                className="animate-ceo-pop font-display text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-widest bg-gradient-to-b from-[#FEF9C3] via-[#FACC15] to-[#CA8A04] bg-clip-text text-transparent drop-shadow-[0_8px_28px_rgba(250,204,21,0.45)]"
              >
                {letter}
              </span>
            ))}
          </div>

          <div
            style={{animationDelay: '750ms'}}
            className="animate-rise-bottom mt-7 flex flex-col items-center max-w-2xl"
          >
            <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.12em] text-[#EFF6FF] text-balance">
              Athlete Marketing
            </h1>
          </div>

          <div className="mt-4 max-w-2xl rounded-xl border border-[#FACC15]/25 bg-[#040E2A]/60 px-4 py-3">
            <SyncedSpokenText
              phrases={PAGE_SPEECH_SCRIPTS[1]}
              sync={wordSync}
              align="center"
              className="text-sm sm:text-lg font-medium"
            />
          </div>
        </div>
      );
    }

    // Slide 3 (2): Photo 1 - Childhood savings & never asking family
    if (pageIndex === 2) {
      return renderPhotoCard(0);
    }

    // Slide 4 (3): Paddy Farming, Day-Night Hard Work & Quiet Savings
    if (pageIndex === 3) {
      return (
        <div
          key="page-paddy-work"
          className={`animate-slide-right flex flex-col items-center justify-center rounded-2xl border ${cardSurface} px-6 py-10 sm:px-12 sm:py-14 text-center shadow-[0_24px_70px_rgba(0,0,0,0.72)] backdrop-blur-md`}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#FACC15]">
            अध्याय ०२ · पसीना, धूप और मेहनत
          </p>

          <h1 className="font-display mt-3 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide text-[#FFFBEB] text-balance">
            धान की खेती, रात-दिन की मेहनत और बचत
          </h1>

          <SyncedSpokenText
            phrases={PAGE_SPEECH_SCRIPTS[3]}
            sync={wordSync}
            align="center"
            className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed"
          />

          <div className="mt-8 grid w-full max-w-2xl grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-[#38BDF8]/30 bg-[#0A1E4A]/70 px-4 py-4">
              <div className="text-base sm:text-lg font-bold text-[#FEF08A]">
                बचपन की बचत
              </div>
              <div className="mt-1 text-xs text-[#BAE6FD]">
                एक-एक रुपया जोड़ा
              </div>
            </div>
            <div className="rounded-xl border border-[#FACC15]/35 bg-[#0A1E4A]/70 px-4 py-4">
              <div className="text-base sm:text-lg font-bold text-[#FEF08A]">
                धान की खेती
              </div>
              <div className="mt-1 text-xs text-[#BAE6FD]">
                खेतों में कड़ा परिश्रम
              </div>
            </div>
            <div className="rounded-xl border border-[#38BDF8]/30 bg-[#0A1E4A]/70 px-4 py-4">
              <div className="text-base sm:text-lg font-bold text-[#FEF08A]">
                रात-दिन की मेहनत
              </div>
              <div className="mt-1 text-xs text-[#BAE6FD]">
                कभी हार नहीं मानी
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Slide 5 (4): Buying the Rs 15,000 Mobile
    if (pageIndex === 4) {
      return (
        <div
          key="page-15k-phone"
          className={`animate-slide-left flex flex-col items-center justify-center rounded-2xl border ${cardSurface} px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_70px_rgba(0,0,0,0.72)] backdrop-blur-md`}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#38BDF8]">
            अध्याय ०३ · सबसे यादगार दिन
          </p>

          <div className="mt-4 font-display text-5xl sm:text-7xl md:text-8xl font-extrabold bg-gradient-to-b from-[#FEF9C3] via-[#FACC15] to-[#CA8A04] bg-clip-text text-transparent">
            ₹15,000
          </div>

          <h1 className="mt-4 text-xl sm:text-3xl font-bold text-[#FFFBEB]">
            १५ हज़ार का संघर्ष — जब खरीदा अपना पहला मोबाइल
          </h1>

          <SyncedSpokenText
            phrases={PAGE_SPEECH_SCRIPTS[4]}
            sync={wordSync}
            align="center"
            className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed"
          />
        </div>
      );
    }

    // Slide 6 (5): Photo 2 - Content Creator
    if (pageIndex === 5) {
      return renderPhotoCard(1);
    }

    // Slide 7 (6): Affiliate Marketing
    if (pageIndex === 6) {
      return (
        <div
          key="page-affiliate"
          className={`animate-slide-left flex flex-col items-center justify-center rounded-2xl border ${cardSurface} px-6 py-10 sm:px-12 sm:py-14 text-center shadow-[0_24px_70px_rgba(0,0,0,0.72)] backdrop-blur-md`}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#38BDF8]">
            अध्याय ०५ · नए करियर की उड़ान
          </p>

          <h1 className="font-display mt-3 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide text-[#FFFBEB] text-balance">
            वीडियो से Affiliate Marketing तक का सफर
          </h1>

          <SyncedSpokenText
            phrases={PAGE_SPEECH_SCRIPTS[6]}
            sync={wordSync}
            align="center"
            className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed"
          />

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-semibold">
            <span className="rounded-lg border border-[#38BDF8]/35 bg-[#0A1E4A]/75 px-4 py-2 text-[#BAE6FD]">
              ₹15,000 मोबाइल से वीडियो
            </span>
            <span aria-hidden="true" className="text-[#FACC15]">
              →
            </span>
            <span className="rounded-lg border border-[#FACC15]/40 bg-[#0A1E4A]/75 px-4 py-2 text-[#FEF08A]">
              Content Creator
            </span>
            <span aria-hidden="true" className="text-[#FACC15]">
              →
            </span>
            <span className="rounded-lg border border-[#38BDF8]/35 bg-[#0A1E4A]/75 px-4 py-2 text-[#BAE6FD]">
              Affiliate Marketing
            </span>
          </div>
        </div>
      );
    }

    // Slide 8 (7): Photo 3 - God's Grace & Lakhs of Gadgets
    if (pageIndex === 7) {
      return renderPhotoCard(2);
    }

    // Slide 9 (8): Final Summary
    return (
      <div
        key="page-milestone"
        className={`animate-slide-right flex flex-col items-center justify-center rounded-2xl border ${cardSurface} px-6 py-10 sm:px-12 sm:py-14 text-center shadow-[0_24px_70px_rgba(0,0,0,0.72)] backdrop-blur-md`}
      >
        <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#FACC15]">
          अध्याय ०७ · १८ वर्ष की उम्र में गौरव
        </p>

        <h1 className="font-display mt-3 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-wide text-[#FFFBEB] text-balance">
          ₹15,000 के संघर्ष से Athlete Marketing के CEO तक
        </h1>

        <SyncedSpokenText
          phrases={PAGE_SPEECH_SCRIPTS[8]}
          sync={wordSync}
          align="center"
          className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed"
        />

        <div className="mt-8 grid w-full max-w-3xl grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-xl border border-[#38BDF8]/30 bg-[#0A1E4A]/70 px-3 py-4">
            <div className="font-display text-xl sm:text-2xl font-extrabold text-[#FEF08A]">
              बचपन से
            </div>
            <div className="mt-1 text-xs text-[#BAE6FD]">खुद की बचत</div>
          </div>
          <div className="rounded-xl border border-[#FACC15]/35 bg-[#0A1E4A]/70 px-3 py-4">
            <div className="font-display text-xl sm:text-2xl font-extrabold text-[#FEF08A]">
              ₹15,000
            </div>
            <div className="mt-1 text-xs text-[#BAE6FD]">पहला मोबाइल</div>
          </div>
          <div className="rounded-xl border border-[#38BDF8]/30 bg-[#0A1E4A]/70 px-3 py-4">
            <div className="font-display text-xl sm:text-2xl font-extrabold text-[#FEF08A]">
              लाखों+
            </div>
            <div className="mt-1 text-xs text-[#BAE6FD]">मोबाइल व गैजेट्स</div>
          </div>
          <div className="rounded-xl border border-[#FACC15]/35 bg-[#0A1E4A]/70 px-3 py-4">
            <div className="font-display text-xl sm:text-2xl font-extrabold text-[#FEF08A]">
              CEO · १८
            </div>
            <div className="mt-1 text-xs text-[#BAE6FD]">Athlete Marketing</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      aria-label="Ishwor Rajbanshi Story Presentation"
      className="w-full max-w-5xl mx-auto px-3 sm:px-6"
    >
      {renderPageContent()}

      <div className="mt-4 rounded-xl border border-[#60A5FA]/20 bg-[#06112C]/85 px-4 py-2.5 backdrop-blur-md">
        <div
          aria-hidden="true"
          className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
        >
          <div
            className="h-full bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#FACC15] transition-none"
            style={{width: `${progress}%`}}
          />
        </div>
      </div>
    </section>
  );
}
