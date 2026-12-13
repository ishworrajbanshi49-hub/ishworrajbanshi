import {Award, Images} from 'lucide-react';
import type {SpeechWordSyncState} from '../utils/soundEffects';
import {SyncedSpokenText} from './SyncedSpokenText';

export const LETTER_SPEECH_PHRASES = [
  'कंग्रैचुलेशन्स ईश्वर राजबंशी!',
  'आपकी बचपन की बचत, धान की खेती और रात-दिन की मेहनत ने आज आपको एथलीट मार्केटिंग का सीईओ बना दिया है। भगवान की कृपा आप पर हमेशा बनी रहे!',
];

interface CongratulationLetterProps {
  onViewJourney: () => void;
  speechSync: SpeechWordSyncState;
}

export function CongratulationLetter({
  onViewJourney,
  speechSync,
}: CongratulationLetterProps) {
  return (
    <section
      aria-label="Official Congratulation Letter"
      className="animate-slide-left w-full max-w-3xl mx-auto px-3 sm:px-6 my-4"
    >
      <div className="relative overflow-hidden rounded-2xl border border-[#FACC15]/45 bg-gradient-to-b from-[#0C2052]/95 via-[#08163B]/95 to-[#050E26]/95 p-6 sm:p-10 lg:p-12 text-left shadow-[0_30px_80px_rgba(0,0,0,0.82)] backdrop-blur-md">
        {/* Subtle Inner Gold Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-[#38BDF8]/20"
        />

        {/* Letterhead */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#FFE29A]/20 pb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#F5C451] uppercase">
              Athlete Marketing · Office of the CEO
            </p>
            <h1 className="font-display mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-wide text-[#FFF7E2]">
              Congratulations Letter
            </h1>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto rounded-xl border border-[#FFE29A]/35 bg-[#1B2239]/80 px-4 py-2.5">
            <Award className="h-6 w-6 text-[#F5C451] shrink-0" aria-hidden="true" />
            <div className="text-xs leading-tight">
              <div className="font-bold text-[#FFE29A]">CEO Appointment</div>
              <div className="text-[#C7CEDF]">Age 18 · Milestone</div>
            </div>
          </div>
        </div>

        {/* Live Voice-Synced Animated Narration Strip */}
        <div className="relative z-10 mt-5 rounded-xl border border-[#38BDF8]/30 bg-[#040E2A]/70 px-4 py-3">
          <SyncedSpokenText
            phrases={LETTER_SPEECH_PHRASES}
            sync={speechSync}
            align="left"
            className="text-sm sm:text-base font-medium"
          />
        </div>

        {/* Salutation & Emotional Hindi Story Letter Body */}
        <div className="relative z-10 mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#E9E2D4]">
          <p className="font-semibold text-[#FEF08A] text-base sm:text-lg">
            नमस्ते Ishwor Rajbanshi,
          </p>

          <p>
            यह कहते हुए बहुत खुशी हो रही है कि आपने{' '}
            <strong className="text-[#38BDF8]">
              Athlete Marketing के CEO
            </strong>{' '}
            के रूप में नई भूमिका संभाली है। यह सम्मान आपकी{' '}
            <strong className="text-[#FACC15]">कड़ी मेहनत और समर्पण</strong>{' '}
            का जीता-जागता प्रमाण है।
          </p>

          <p>
            आपका यह सफर —{' '}
            <strong className="text-[#FACC15]">१५ हज़ार का संघर्ष</strong> —
            बचपन से की गई बचत, धान की खेती और रात-दिन के परिश्रम से शुरू हुआ
            था, जहाँ आपने कभी परिवार से मोबाइल नहीं माँगा और अपने दम पर ₹15,000
            का पहला फोन खरीदा। उसी फोन से{' '}
            <strong className="text-[#38BDF8]">Content Creator</strong> बनकर{' '}
            <strong className="text-[#38BDF8]">Affiliate Marketing</strong> में
            कदम रखा, और आज भगवान की कृपा से लाखों के मोबाइल व गैजेट्स के साथ{' '}
            <strong className="text-[#FACC15]">१८ वर्ष की उम्र में</strong> एक
            शानदार मुकाम हासिल किया है।
          </p>

          <p>
            हमें पूरा विश्वास है कि आप इस नई भूमिका में उत्कृष्ट प्रदर्शन
            करेंगे और कंपनी को नई ऊँचाइयों पर ले जाएँगे। आपके नेतृत्व में{' '}
            <strong className="text-[#38BDF8]">Athlete Marketing</strong> और
            भी बड़ी सफलता हासिल करेगा। आपके उज्ज्वल भविष्य के लिए बहुत-बहुत
            शुभकामनाएँ।
          </p>

          <p className="pt-1 text-sm font-semibold text-[#FEF08A]">
            शुभकामनाएँ,
            <span className="block text-xs font-medium text-[#BAE6FD]">
              Athlete Marketing Family
            </span>
          </p>
        </div>

        {/* Signature & Official Seal Row */}
        <div className="relative z-10 mt-8 pt-6 border-t border-[#FFE29A]/20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-wider text-[#B6BDD1]">
              Original Signature
            </p>

            <div className="mt-1 flex flex-col items-start">
              <svg
                viewBox="0 0 320 82"
                className="h-16 w-56 sm:h-20 sm:w-64 overflow-visible"
                role="img"
                aria-label="Original signature of Ishwor Rajbanshi"
              >
                <path
                  d="M14 58 C 22 22, 34 14, 30 56 C 28 66, 40 38, 48 42 C 52 44, 46 58, 56 54 C 66 50, 74 20, 76 16 C 74 36, 70 58, 76 54 C 82 50, 88 38, 94 42 C 98 46, 94 56, 102 52 C 110 48, 114 38, 120 44 C 124 48, 122 56, 130 52 C 142 46, 148 24, 152 16 C 146 42, 142 58, 152 48 C 160 40, 172 38, 176 46 C 180 54, 166 58, 178 52 C 194 44, 206 24, 212 18 C 204 42, 198 58, 208 50 C 216 44, 224 40, 232 48 C 238 54, 246 44, 256 46 C 272 48, 288 42, 304 38"
                  fill="none"
                  stroke="#FFE29A"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-signature-draw"
                />
                <path
                  d="M20 69 C 95 62, 205 60, 298 64"
                  fill="none"
                  stroke="#F5C451"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.7"
                  className="animate-signature-draw"
                />
              </svg>
              <span className="font-signature -mt-2 text-2xl sm:text-3xl text-[#FFE29A]/90 tracking-wide">
                Ishwor Rajbanshi
              </span>
              <span className="mt-0.5 text-xs font-semibold text-[#E9E2D4]">
                Ishwor Rajbanshi · CEO, Athlete Marketing (Age 18)
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-[#F5C451]/70 bg-[#1B160B]/70 text-center shadow-[0_0_24px_rgba(245,196,81,0.2)]">
              <div className="leading-tight">
                <div className="text-[9px] font-bold tracking-widest text-[#F5C451]">
                  OFFICIAL
                </div>
                <div className="font-display text-xs font-extrabold text-[#FFF4CE]">
                  CEO
                </div>
                <div className="text-[9px] font-semibold text-[#F5C451]">
                  AGE 18
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onViewJourney}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#FFE29A]/30 bg-white/5 px-4 py-2 text-xs sm:text-sm font-medium text-[#FFE29A] transition-colors hover:bg-white/15 cursor-pointer whitespace-nowrap"
            >
              <Images className="h-4 w-4" aria-hidden="true" />
              <span>View Journey Again</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
