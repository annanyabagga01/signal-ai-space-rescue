import { useState } from 'react';
import { BookOpen, CheckCircle2, Languages, RotateCcw } from 'lucide-react';
import type { GameSettings } from '../../types/game';
import { soundFx } from '../../utils/soundFx';

interface World07Props {
  settings: GameSettings;
  onComplete: (score: number) => void;
}

interface LanguageRealm {
  id: string;
  region: string;
  pairs: Array<{ word: string; pronunciation: string; meaning: string }>;
}

const REALMS: LanguageRealm[] = [
  {
    id: 'hindi',
    region: 'Hindi Sanctuary',
    pairs: [
      { word: 'नमस्ते', pronunciation: 'Namaste', meaning: 'Warm Greeting' },
      { word: 'मित्र', pronunciation: 'Mitra', meaning: 'Friend' },
      { word: 'यात्रा', pronunciation: 'Yatra', meaning: 'Journey' },
    ],
  },
  {
    id: 'japanese',
    region: 'Kyoto Scroll Wing',
    pairs: [
      { word: 'ありがとう', pronunciation: 'Arigatō', meaning: 'Thank You' },
      { word: '星', pronunciation: 'Hoshi', meaning: 'Star' },
      { word: '世界', pronunciation: 'Sekai', meaning: 'World' },
    ],
  },
  {
    id: 'spanish',
    region: 'Andalusian Library',
    pairs: [
      { word: 'Aventura', pronunciation: 'Ah-ven-too-rah', meaning: 'Adventure' },
      { word: 'Puente', pronunciation: 'Pwen-teh', meaning: 'Bridge' },
      { word: 'Luz', pronunciation: 'Looz', meaning: 'Light' },
    ],
  },
];

export function World07TranslatorBuddy({ settings, onComplete }: World07Props) {
  const [realmIdx, setRealmIdx] = useState(0);
  const [unlockedRealms, setUnlockedRealms] = useState<string[]>([]);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [matchedWords, setMatchedWords] = useState<string[]>([]);
  const [feedback, setFeedback] = useState(
    'Tap a floating scroll word on the left, then tap its matching meaning on the right!'
  );

  const realm = REALMS[realmIdx];
  // Deterministic shuffled meanings per realm
  const meanings = [
    realm.pairs[2].meaning,
    realm.pairs[0].meaning,
    realm.pairs[1].meaning,
  ];

  const handleMeaningClick = (meaning: string) => {
    if (!selectedWord) {
      setFeedback('First select a floating scroll word on the left!');
      return;
    }

    const target = realm.pairs.find((p) => p.word === selectedWord);
    if (target && target.meaning === meaning) {
      soundFx.pickup(settings.soundEnabled);
      const nextMatched = [...matchedWords, selectedWord];
      setMatchedWords(nextMatched);
      setSelectedWord(null);
      setFeedback(`Matched "${target.word}" (${target.pronunciation}) = ${target.meaning}!`);

      if (nextMatched.length === realm.pairs.length) {
        const nextRealms = unlockedRealms.includes(realm.id)
          ? unlockedRealms
          : [...unlockedRealms, realm.id];
        setUnlockedRealms(nextRealms);

        if (nextRealms.length === REALMS.length) {
          onComplete(100);
        } else {
          window.setTimeout(() => {
            const nextOpenIdx = REALMS.findIndex((r) => !nextRealms.includes(r.id));
            if (nextOpenIdx !== -1) {
              setRealmIdx(nextOpenIdx);
              setMatchedWords([]);
              setSelectedWord(null);
              setFeedback(`Portal unlocked! Entering ${REALMS[nextOpenIdx].region}...`);
            }
          }, 650);
        }
      }
    } else {
      soundFx.error(settings.soundEnabled);
      setFeedback('Not a match — check the pronunciation clue and try again!');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378]">
          <Languages className="h-4 w-4" />
          REGIONS UNLOCKED {unlockedRealms.length}/{REALMS.length}
        </span>
        <button
          type="button"
          onClick={() => {
            setRealmIdx(0);
            setUnlockedRealms([]);
            setMatchedWords([]);
            setSelectedWord(null);
            setFeedback('Library scrolls reshuffled! Unlock all 3 language realms.');
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] px-2.5 py-1 text-xs text-[#66584D] dark:text-[#C8BCB0]"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* 3 Language Portal Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {REALMS.map((r, idx) => {
          const done = unlockedRealms.includes(r.id);
          const active = idx === realmIdx;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                soundFx.click(settings.soundEnabled);
                setRealmIdx(idx);
                setMatchedWords(done ? r.pairs.map((p) => p.word) : []);
                setSelectedWord(null);
              }}
              className={`flex flex-col items-center gap-1 rounded-xl border-2 px-2 py-2.5 text-center transition-all ${
                active
                  ? 'border-[#B86F52] bg-[#E5D6C3] dark:border-[#C98264] dark:bg-[#3A2C23]'
                  : 'border-[#CBBBA8] bg-[#F3EBDD] dark:border-[#4A3B31] dark:bg-[#292019]'
              }`}
            >
              <div className="flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5 text-[#B86F52] dark:text-[#C98264]" />
                {done && <CheckCircle2 className="h-3.5 w-3.5 text-[#747A52] dark:text-[#9BA378]" />}
              </div>
              <span className="font-display text-xs font-bold text-[#352820] dark:text-[#F3EBDD]">
                {r.region}
              </span>
            </button>
          );
        })}
      </div>

      {/* Matching Scroll Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3]/65 dark:bg-[#292019] p-4">
        <div className="space-y-2.5">
          <p className="font-pixel text-[9px] text-[#B86F52] dark:text-[#C98264]">
            FLOATING SCROLLS
          </p>
          {realm.pairs.map((p) => {
            const matched = matchedWords.includes(p.word);
            const selected = selectedWord === p.word;
            return (
              <button
                key={p.word}
                type="button"
                disabled={matched}
                onClick={() => {
                  soundFx.click(settings.soundEnabled);
                  setSelectedWord(p.word);
                }}
                className={`flex w-full min-h-[52px] items-center justify-between rounded-xl border-2 px-4 py-2.5 text-left transition-all ${
                  matched
                    ? 'border-[#747A52] bg-[#747A52]/20 text-[#747A52] dark:text-[#9BA378]'
                    : selected
                    ? 'border-[#B86F52] bg-[#B86F52] text-[#FAF6EF] dark:bg-[#C98264] dark:text-[#211A16]'
                    : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52]'
                }`}
              >
                <span className="font-display text-base font-bold">{p.word}</span>
                <span className="text-xs opacity-80">{p.pronunciation}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          <p className="font-pixel text-[9px] text-[#747A52] dark:text-[#9BA378]">
            MEANINGS
          </p>
          {meanings.map((m) => {
            const matchedPair = realm.pairs.find(
              (p) => p.meaning === m && matchedWords.includes(p.word)
            );
            return (
              <button
                key={m}
                type="button"
                disabled={Boolean(matchedPair)}
                onClick={() => handleMeaningClick(m)}
                className={`flex w-full min-h-[52px] items-center justify-between rounded-xl border-2 px-4 py-2.5 text-left text-sm font-semibold transition-all ${
                  matchedPair
                    ? 'border-[#747A52] bg-[#747A52] text-[#FAF6EF] dark:bg-[#9BA378] dark:text-[#211A16]'
                    : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD] hover:border-[#747A52]'
                }`}
              >
                <span>{m}</span>
                {matchedPair && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      <p className="rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3.5 py-2 text-xs text-[#4F3F34] dark:text-[#DDD1C4]">
        {feedback}
      </p>
    </div>
  );
}
