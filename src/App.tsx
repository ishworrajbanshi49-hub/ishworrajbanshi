import {RotateCcw, Volume2, VolumeX} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {
  CelebrationCanvas,
  type CelebrationStage,
} from './components/CelebrationCanvas';
import {
  CinematicPages,
  TOTAL_CINEMATIC_PAGES,
} from './components/CinematicPages';
import {
  CongratulationLetter,
  LETTER_SPEECH_PHRASES,
} from './components/CongratulationLetter';
import {GiftBox} from './components/GiftBox';
import {
  type SpeechWordSyncState,
  playBeatHit,
  playBombExplosion,
  playSlideChime,
  setMusicMuted,
  setMusicTheme,
  speakNarrator,
  startHindiCelebrationMusic,
  stopHindiCelebrationMusic,
  stopSpeech,
  unlockSpeechOnClick,
} from './utils/soundEffects';

export default function App() {
  const [stage, setStage] = useState<CelebrationStage>('idle');
  const [burstKey, setBurstKey] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [muted, setMuted] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [letterSync, setLetterSync] = useState<SpeechWordSyncState>({
    phraseIndex: 0,
    wordIndex: -1,
    completed: false,
  });
  const timersRef = useRef<number[]>([]);
  const lastCornerTapRef = useRef(0);
  const hideControlsTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
      if (hideControlsTimerRef.current !== null) {
        window.clearTimeout(hideControlsTimerRef.current);
      }
      stopHindiCelebrationMusic();
      stopSpeech();
    };
  }, []);

  const scheduleControlsAutoHide = useCallback(() => {
    if (hideControlsTimerRef.current !== null) {
      window.clearTimeout(hideControlsTimerRef.current);
    }
    hideControlsTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
      hideControlsTimerRef.current = null;
    }, 7000);
  }, []);

  const handleControlsCornerTap = () => {
    const now = performance.now();
    if (now - lastCornerTapRef.current <= 420) {
      lastCornerTapRef.current = 0;
      setControlsVisible((prev) => {
        const next = !prev;
        if (next) {
          scheduleControlsAutoHide();
        } else if (hideControlsTimerRef.current !== null) {
          window.clearTimeout(hideControlsTimerRef.current);
          hideControlsTimerRef.current = null;
        }
        return next;
      });
    } else {
      lastCornerTapRef.current = now;
    }
  };

  // Switch music theme per page & speak letter finale
  useEffect(() => {
    if (stage === 'photos') {
      const themeMap = [0, 0, 1, 1, 2, 2, 3, 3, 4];
      setMusicTheme(themeMap[pageIndex] ?? 0);
    } else if (stage === 'letter') {
      setMusicTheme(4);
      setLetterSync({phraseIndex: 0, wordIndex: -1, completed: muted});
      speakNarrator(LETTER_SPEECH_PHRASES, muted, undefined, (syncState) => {
        setLetterSync(syncState);
      });
    }
  }, [stage, pageIndex, muted]);

  const handleToggleMute = () => {
    scheduleControlsAutoHide();
    setMuted((prev) => {
      const next = !prev;
      setMusicMuted(next);
      return next;
    });
  };

  const handleBeat = useCallback(
    (pitch?: number) => {
      playBeatHit(muted, pitch);
    },
    [muted],
  );

  const handleOpenGift = () => {
    if (stage !== 'idle') return;
    clearTimers();
    unlockSpeechOnClick();
    setBurstKey((prev) => prev + 1);
    setPageIndex(0);
    setStage('exploding');
    setShaking(true);

    playBombExplosion(muted);

    const musicTimer = window.setTimeout(() => {
      startHindiCelebrationMusic(muted, 0);
    }, 340);

    const shakeTimer = window.setTimeout(() => {
      setShaking(false);
    }, 440);

    const showTimer = window.setTimeout(() => {
      playSlideChime(muted);
      setStage('photos');
    }, 760);

    timersRef.current.push(musicTimer, shakeTimer, showTimer);
  };

  const handleNextPage = useCallback(() => {
    setPageIndex((prev) => {
      if (prev + 1 < TOTAL_CINEMATIC_PAGES) {
        playSlideChime(muted);
        return prev + 1;
      }
      playSlideChime(muted);
      setStage('letter');
      return prev;
    });
  }, [muted]);

  const handleReplay = () => {
    clearTimers();
    stopHindiCelebrationMusic();
    stopSpeech();
    setShaking(false);
    setPageIndex(0);
    setStage('idle');
  };

  const handleViewJourneyAgain = () => {
    setPageIndex(0);
    playSlideChime(muted);
    setStage('photos');
  };

  return (
    <div
      className={`relative min-h-[100dvh] w-full overflow-x-hidden bg-[#050D24] text-[#F8F5EE] ${
        shaking ? 'animate-screen-shake' : ''
      }`}
    >
      <CelebrationCanvas
        stage={stage}
        pageIndex={pageIndex}
        burstKey={burstKey}
        muted={muted}
      />

      {/* Hidden Replay & Audio controls — revealed only on double-tap/double-click in top-right corner */}
      <div
        onClick={handleControlsCornerTap}
        className="fixed top-4 right-4 z-30 flex min-h-[54px] min-w-[200px] flex-wrap items-center justify-end gap-2 select-none"
      >
        {(stage === 'photos' || stage === 'letter') && (
          <button
            type="button"
            tabIndex={controlsVisible ? 0 : -1}
            aria-hidden={!controlsVisible}
            onClick={(e) => {
              e.stopPropagation();
              setControlsVisible(false);
              handleReplay();
            }}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#FACC15]/30 bg-[#071535]/85 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#F8F5EE] backdrop-blur-md transition-all duration-200 hover:bg-[#102966] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] whitespace-nowrap shrink-0 cursor-pointer ${
              controlsVisible
                ? 'opacity-100 scale-100 pointer-events-auto'
                : 'opacity-0 scale-95 pointer-events-none'
            }`}
          >
            <RotateCcw className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
            <span>Replay</span>
          </button>
        )}

        <button
          type="button"
          tabIndex={controlsVisible ? 0 : -1}
          aria-hidden={!controlsVisible}
          onClick={(e) => {
            e.stopPropagation();
            handleToggleMute();
          }}
          aria-label={muted ? 'Unmute audio and voice' : 'Mute audio and voice'}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-[#071535]/80 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#E5E0D5] backdrop-blur-md transition-all duration-200 hover:bg-[#102966] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] whitespace-nowrap shrink-0 cursor-pointer ${
            controlsVisible
              ? 'opacity-100 scale-100 pointer-events-auto'
              : 'opacity-0 scale-95 pointer-events-none'
          }`}
        >
          {muted ? (
            <VolumeX className="h-4 w-4 text-white/70" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
          )}
          <span>{muted ? 'Muted' : 'Audio'}</span>
        </button>
      </div>

      {/* Main Centered Stage */}
      <main className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-3 sm:px-6 pt-16 pb-10">
        {(stage === 'idle' || stage === 'exploding') && (
          <div className="flex flex-col items-center">
            <GiftBox
              onOpen={handleOpenGift}
              isExploding={stage === 'exploding'}
            />
          </div>
        )}

        {stage === 'photos' && (
          <CinematicPages
            pageIndex={pageIndex}
            muted={muted}
            onNext={handleNextPage}
            onBeat={handleBeat}
          />
        )}

        {stage === 'letter' && (
          <CongratulationLetter
            onViewJourney={handleViewJourneyAgain}
            speechSync={letterSync}
          />
        )}
      </main>
    </div>
  );
}
