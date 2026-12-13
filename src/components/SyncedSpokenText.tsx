import type {SpeechWordSyncState} from '../utils/soundEffects';

interface SyncedSpokenTextProps {
  phrases: string[];
  sync: SpeechWordSyncState;
  align?: 'center' | 'left';
  className?: string;
}

export function SyncedSpokenText({
  phrases,
  sync,
  align = 'center',
  className = '',
}: SyncedSpokenTextProps) {
  return (
    <div
      aria-live="polite"
      className={`${align === 'center' ? 'text-center' : 'text-left'} leading-relaxed ${className}`}
    >
      {phrases.map((phrase, pIdx) => {
        const words = phrase.trim().split(/\s+/).filter(Boolean);
        return (
          <span key={`p-${pIdx}-${phrase.slice(0, 12)}`}>
            {words.map((word, wIdx) => {
              const isRevealed =
                sync.completed ||
                pIdx < sync.phraseIndex ||
                (pIdx === sync.phraseIndex && wIdx <= sync.wordIndex);
              const isActive =
                !sync.completed &&
                pIdx === sync.phraseIndex &&
                wIdx === sync.wordIndex;

              return (
                <span key={`w-${pIdx}-${wIdx}`}>
                  <span
                    className={
                      isRevealed
                        ? `animate-word-pop transition-colors duration-200 ${
                            isActive
                              ? 'text-[#FEF08A] font-semibold drop-shadow-[0_0_14px_rgba(250,204,21,0.75)]'
                              : 'text-[#EFF6FF]'
                          }`
                        : 'inline-block opacity-0 translate-y-2 scale-90'
                    }
                  >
                    {word}
                  </span>
                  {wIdx < words.length - 1 ? ' ' : ''}
                </span>
              );
            })}
            {pIdx < phrases.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </div>
  );
}
