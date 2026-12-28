import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  Square,
} from "lucide-react";

type KidsTab = "play" | "alphabet" | "songs" | "stories" | "zambia" | "discover";
type KidsSong = { id: string; title: string; emoji: string; description: string; lyrics: string[]; notes: number[]; activeLine?: number };

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const LETTER_WORDS = [
  ["A", "Apple", "🍎"], ["B", "Ball", "⚽"], ["C", "Cat", "🐱"],
  ["D", "Drum", "🥁"], ["E", "Elephant", "🐘"], ["F", "Fish", "🐟"],
  ["G", "Goat", "🐐"], ["H", "House", "🏠"], ["I", "Ice", "🧊"],
  ["J", "Juice", "🧃"], ["K", "Kite", "🪁"], ["L", "Lion", "🦁"],
  ["M", "Mango", "🥭"], ["N", "Nest", "🪺"], ["O", "Orange", "🍊"],
  ["P", "Pencil", "✏️"], ["Q", "Queen", "👑"], ["R", "Rabbit", "🐇"],
  ["S", "Sun", "☀️"], ["T", "Tree", "🌳"], ["U", "Umbrella", "☂️"],
  ["V", "Van", "🚐"], ["W", "Water", "💧"], ["X", "Xylophone", "🎼"],
  ["Y", "Yo-yo", "🪀"], ["Z", "Zebra", "🦓"],
];

const KIDS_SONGS: KidsSong[] = [
  {
    id: "count",
    title: "Let's Count Together",
    emoji: "🔢",
    description: "Count from one to ten with a happy beat.",
    lyrics: ["One… two… three…", "Four… five… six…", "Seven… eight… nine…", "Ten! Let’s count again!"],
    notes: [523.25, 587.33, 659.25, 698.46, 783.99, 698.46, 659.25, 587.33, 523.25, 659.25, 783.99, 1046.5],
  },
  {
    id: "wash",
    title: "Wash, Wash, Wash Your Hands",
    emoji: "🫧",
    description: "A cheerful song about clean hands.",
    lyrics: ["Wash, wash, wash your hands,", "Make them nice and clean.", "Front and back and in between,", "The cleanest hands you've seen!"],
    notes: [392, 440, 523.25, 587.33, 523.25, 440, 392, 523.25, 587.33, 659.25, 587.33, 523.25],
  },
  {
    id: "colours",
    title: "Colours All Around",
    emoji: "🌈",
    description: "Find colours in the world around you.",
    lyrics: ["Red like a flower, yellow like the sun,", "Blue like the sky, learning is fun!", "Green like the grass where butterflies play,", "Colours are all around us every day!"],
    notes: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 523.25, 587.33, 659.25, 523.25],
  },
  {
    id: "days",
    title: "Seven Days of the Week",
    emoji: "📅",
    description: "Remember all seven days in order.",
    lyrics: ["Monday, Tuesday, Wednesday too,", "Thursday, Friday, here comes the weekend!", "Saturday, Sunday, time to play,", "Seven days make every week!"],
    notes: [392, 440, 493.88, 523.25, 587.33, 659.25, 698.46, 659.25, 587.33, 523.25, 440, 392],
  },
  {
    id: "road",
    title: "Stop, Look and Listen",
    emoji: "🚦",
    description: "A road-safety song for walking with a trusted grown-up.",
    lyrics: ["Stop at the roadside, hold a grown-up's hand,", "Look both ways carefully, now we understand.", "Listen for the traffic, wait until it's clear,", "Cross with care together, safety is dear!"],
    notes: [392, 440, 523.25, 587.33, 659.25, 587.33, 523.25, 440, 392, 523.25, 587.33, 659.25],
  },
  {
    id: "teeth",
    title: "Brush, Brush, Bright Smile",
    emoji: "🪥",
    description: "A morning and bedtime tooth-brushing reminder.",
    lyrics: ["Brush in the morning, brush at night,", "Keep every little tooth so bright.", "Top and bottom, front and back,", "A healthy smile is what we like!"],
    notes: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 698.46, 783.99, 880],
  },
  {
    id: "kindness",
    title: "Kind Words, Kind Hearts",
    emoji: "💛",
    description: "Practise please, thank you, sharing and kindness.",
    lyrics: ["Please and thank you, words we say,", "Kindness makes a brighter day.", "Share a smile and help a friend,", "Kindness is a gift we send!"],
    notes: [392, 493.88, 587.33, 659.25, 587.33, 493.88, 392, 440, 523.25, 587.33, 659.25, 783.99],
  },
  {
    id: "zambia",
    title: "Beautiful Zambia",
    emoji: "🇿🇲",
    description: "An original little song celebrating home.",
    lyrics: ["Zambia, our home, so lovely and bright,", "Rivers and forests, sunshine and light.", "We learn and we help, together we grow,", "One Zambia, one nation, wherever we go!"],
    notes: [523.25, 587.33, 659.25, 783.99, 698.46, 659.25, 587.33, 523.25, 587.33, 659.25, 698.46, 783.99],
  },
];

const KIDS_STORIES = [
  {
    id: "sharing",
    title: "Chipo Shares Her Mango",
    emoji: "🥭",
    lesson: "Sharing and kindness",
    pages: [
      "Chipo had one ripe mango in her school bag. At break time, her friend Bwalya looked hungry.",
      "Chipo washed the mango, cut it into two pieces with help from her teacher, and shared one piece with Bwalya.",
      "Bwalya smiled and said, “Thank you!” They enjoyed their snack and played together. Chipo felt happy because kindness made the day brighter."
    ],
    question: "What did Chipo do when she noticed her friend was hungry?",
    answers: ["She hid the mango.", "She shared the mango.", "She threw the mango away."],
    correct: 1,
    explanation: "Chipo shared her mango. Sharing what we can helps us show kindness to others."
  },
  {
    id: "water",
    title: "The Little Water Saver",
    emoji: "💧",
    lesson: "Taking care of water",
    pages: [
      "Kunda was brushing his teeth. He left the tap running while he brushed.",
      "His sister reminded him, “We should close the tap while brushing. Water is precious!”",
      "Kunda closed the tap, finished brushing and rinsed with a little water. He learnt that small actions can save water."
    ],
    question: "What should Kunda do while brushing his teeth?",
    answers: ["Leave the tap running.", "Close the tap.", "Play with the water."],
    correct: 1,
    explanation: "Closing the tap while brushing helps save clean water."
  },
  {
    id: "road",
    title: "Tandi Crosses Safely",
    emoji: "🚦",
    lesson: "Road safety",
    pages: [
      "Tandi was walking with her aunt. They reached a busy road near the shops.",
      "Tandi stopped at the edge and held her aunt's hand. They looked both ways and listened carefully.",
      "They waited until it was safe, then crossed together at a safe crossing place. Tandi remembered never to run into the road."
    ],
    question: "Who should a young child cross a busy road with?",
    answers: ["A trusted grown-up.", "Alone while running.", "While looking at a phone."],
    correct: 0,
    explanation: "A young child should cross with a trusted grown-up at a safe place."
  }
];

const ANTHEM_AUDIO = "https://www.cabinet.gov.zm/newsite/wp-content/uploads/2024/01/Zambian-Anthem-Vocal.mp3";
const ANTHEM_VERSES = [
  ["Stand and sing of Zambia, proud and free,", "Land of work and joy in unity,", "Victors in the struggle for the right,", "We've won freedom's fight.", "All one, strong and free."],
  ["Africa is our own motherland,", "Fashion'd with and blessed by God's good hand,", "Let us all her people join as one,", "Brothers under the sun.", "All one, strong and free."],
  ["One land and one nation is our cry,", "Dignity and peace 'neath Zambia's sky,", "Like our noble eagle in its flight,", "Zambia-praise to thee.", "All one, strong and free."],
  ["Praise be to God,", "Praise be, praise be, praise be,", "Bless our great nation,", "Zambia, Zambia, Zambia,", "Free men we stand", "Under the flag of our land,", "Zambia-praise to thee.", "All one, strong and free."],
];

function speakKidsWords(text: string) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-GB";
  utterance.rate = 0.78;
  utterance.pitch = 1.16;
  utterance.volume = 1;
  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find((voice) => /^en(-GB|-US)?/i.test(voice.lang) && /female|samantha|serena|libby|aria/i.test(voice.name))
    ?? voices.find((voice) => /^en(-GB|-US)?/i.test(voice.lang));
  if (preferredVoice) utterance.voice = preferredVoice;
  window.speechSynthesis.speak(utterance);
}

function useKidsMelody() {
  const contextRef = useRef<AudioContext | null>(null);
  const timersRef = useRef<number[]>([]);
  const [playing, setPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const stop = () => {
    timersRef.current.forEach(window.clearTimeout);
    timersRef.current = [];
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setPlaying(false);
    setActiveIndex(-1);
    if (contextRef.current && contextRef.current.state === "running") {
      void contextRef.current.suspend();
    }
  };

  const play = async (notes: number[], onIndex?: (index: number) => void, stepSeconds = 0.9) => {
    stop();
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return;
    const context = contextRef.current ?? new AudioContextClass();
    contextRef.current = context;
    if (context.state === "suspended") await context.resume();
    const startAt = context.currentTime + 0.08;
    const step = stepSeconds;
    notes.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, startAt + index * step);
      gain.gain.exponentialRampToValueAtTime(0.11, startAt + index * step + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + index * step + 0.29);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(startAt + index * step);
      oscillator.stop(startAt + index * step + 0.3);
      const timer = window.setTimeout(() => {
        setActiveIndex(index);
        onIndex?.(index);
      }, index * step * 1000);
      timersRef.current.push(timer);
    });
    const endTimer = window.setTimeout(() => {
      setPlaying(false);
      setActiveIndex(-1);
      timersRef.current = [];
      void context.suspend();
    }, notes.length * step * 1000 + 100);
    timersRef.current.push(endTimer);
    setPlaying(true);
  };

  useEffect(() => () => {
    timersRef.current.forEach(window.clearTimeout);
    if (contextRef.current) void contextRef.current.close();
  }, []);

  return { play, stop, playing, activeIndex };
}

export function PrimaryKidsWorld({
  learnerName,
  grade,
  onBackHome,
  onOpenClassroom,
}: {
  learnerName: string;
  grade: string;
  onBackHome: () => void;
  onOpenClassroom: () => void;
}) {
  const [tab, setTab] = useState<KidsTab>("play");
  const [selectedSong, setSelectedSong] = useState<KidsSong>(KIDS_SONGS[0]);
  const [anthemError, setAnthemError] = useState(false);
  const [storyIndex, setStoryIndex] = useState(0);
  const [storyPage, setStoryPage] = useState(0);
  const [storyAnswer, setStoryAnswer] = useState<number | null>(null);
  const [storySpeaking, setStorySpeaking] = useState(false);
  const [storyPaused, setStoryPaused] = useState(false);
  const storyUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [letterIndex, setLetterIndex] = useState(-1);

  const stopStoryNarration = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    storyUtteranceRef.current = null;
    setStorySpeaking(false);
    setStoryPaused(false);
  };

  const readStoryPage = () => {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return;
    stopStoryNarration();
    const utterance = new SpeechSynthesisUtterance(KIDS_STORIES[storyIndex].pages[storyPage]);
    utterance.lang = "en-GB";
    utterance.rate = 0.88;
    utterance.pitch = 1.08;
    utterance.onstart = () => { setStorySpeaking(true); setStoryPaused(false); };
    utterance.onend = () => { setStorySpeaking(false); setStoryPaused(false); storyUtteranceRef.current = null; };
    utterance.onerror = () => { setStorySpeaking(false); setStoryPaused(false); storyUtteranceRef.current = null; };
    storyUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    stopStoryNarration();
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [storyIndex, storyPage]);
  const melody = useKidsMelody();

  const playAlphabet = () => {
    setLetterIndex(-1);
    // A simple public-domain Twinkle-style melody, paced for children to sing each letter.
    const notes = [261.63, 261.63, 392, 392, 440, 440, 392, 349.23, 349.23, 329.63, 329.63, 293.66, 293.66, 261.63, 392, 392, 349.23, 349.23, 329.63, 329.63, 293.66, 392, 392, 349.23, 349.23, 329.63];
    void melody.play(notes, (index) => { setLetterIndex(index); speakKidsWords(LETTERS[index]); }, 0.82);
  };

  const playSong = (song: KidsSong) => {
    setSelectedSong({ ...song, activeLine: 0 });
    void melody.play(song.notes, (index) => {
      const lineIndex = Math.min(song.lyrics.length - 1, Math.floor(index / 3));
      setSelectedSong((current) => current.id === song.id ? { ...current, activeLine: lineIndex } : current);
      if (index % 3 === 0) speakKidsWords(song.lyrics[lineIndex]);
    }, 0.9);
  };

  return (
    <div className="min-h-[75vh] space-y-5 pb-8">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FFCE59] via-[#FF9F54] to-[#F47C7C] p-5 sm:p-8 text-[#4B351C] shadow-xl">
        <div aria-hidden="true" className="absolute -right-8 -top-10 h-44 w-44 rounded-full bg-white/25 blur-sm" />
        <div aria-hidden="true" className="absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-[#FFF1A8]/50 blur-2xl" />
        <div className="relative flex items-center justify-between gap-3">
          <button type="button" onClick={onBackHome} className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-2 text-sm font-extrabold text-[#71451D] shadow-sm">
            <ArrowLeft className="h-4 w-4" /> Home
          </button>
          <span className="rounded-full bg-white/70 px-3 py-1.5 text-xs font-black text-[#71451D]">{grade}</span>
        </div>
        <div className="relative mt-5 grid items-center gap-5 md:grid-cols-[1.3fr_.7fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#87511D]">Kasukulu Kids World</p>
            <h1 className="mt-2 text-4xl font-black leading-tight sm:text-6xl">Hello, {learnerName || "little star"}! 🌟</h1>
            <p className="mt-3 max-w-xl text-base font-bold leading-relaxed text-[#65421F]">Let's sing, play, discover and learn together. Every little step makes you shine!</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={() => setTab("alphabet")} className="rounded-2xl bg-white px-4 py-3 text-sm font-black text-[#A14D20] shadow-md transition-transform hover:-translate-y-0.5">🔤 Sing ABC to Z</button>
              <button type="button" onClick={() => setTab("songs")} className="rounded-2xl bg-[#286B42] px-4 py-3 text-sm font-black text-white shadow-md transition-transform hover:-translate-y-0.5">🎵 Children's songs</button>
            </div>
          </div>
          <div className="relative mx-auto flex h-48 w-full max-w-xs items-center justify-center">
            <div className="absolute h-40 w-40 animate-pulse rounded-full bg-white/45" />
            <div className="relative grid h-36 w-36 place-items-center rounded-[2.5rem] border-4 border-white/80 bg-gradient-to-br from-[#6FD5E8] to-[#438FDC] text-7xl shadow-2xl">🦁</div>
            <span className="absolute right-4 top-1 text-4xl animate-bounce">⭐</span>
            <span className="absolute bottom-2 left-2 text-4xl animate-bounce [animation-delay:300ms]">🎈</span>
            <span className="absolute bottom-0 right-2 text-3xl">🌈</span>
          </div>
        </div>
      </section>

      <nav aria-label="Kids World sections" className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {([
          ["play", "Play", "🧩"],
          ["alphabet", "ABC to Z", "🔤"],
          ["songs", "Music", "🎵"],
          ["stories", "Story Time", "📖"],
          ["zambia", "Zambia", "🇿🇲"],
          ["discover", "Discover", "🌟"],
        ] as const).map(([id, label, emoji]) => (
          <button key={id} type="button" onClick={() => { melody.stop(); setTab(id); }} className={`rounded-2xl border-2 px-2 py-3 text-center text-xs sm:text-sm font-black shadow-sm transition-all ${tab === id ? "border-[#F59B36] bg-[#FFF0C6] text-[#78451D]" : "border-white bg-white text-slate-700 hover:border-[#F7C76C]"}`}>
            <span className="block text-2xl">{emoji}</span><span>{label}</span>
          </button>
        ))}
      </nav>

      {tab === "discover" && (
        <section className="rounded-3xl border border-white bg-white p-4 shadow-sm sm:p-6">
          <h2 className="text-2xl font-black text-slate-900">Little things that help us grow 🌱</h2>
          <p className="mt-1 text-sm text-slate-600">Tap a picture to learn a useful everyday lesson.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["🚦", "Road safety", "Stop at the edge. Hold a trusted grown-up's hand. Look both ways and listen. Cross at a safe place when the road is clear."],
              ["🫧", "Keeping clean", "Wash hands with soap after using the toilet, before eating and after playing. Brush teeth in the morning and before bed."],
              ["💛", "Good manners", "Say please, thank you and excuse me. Listen when others speak. Share, take turns and ask a trusted adult for help."],
              ["🧍", "My body", "Learn the names of body parts. Your body belongs to you. No one should ask you to keep unsafe touching a secret. Tell a trusted adult if something feels wrong."],
              ["🌳", "Care for nature", "Put rubbish in a bin, save water, care for plants and never play with fire or dangerous objects."],
              ["🔢", "Numbers and shapes", "Count everyday objects. Find circles, squares, triangles and rectangles around your home and school."],
            ].map(([emoji, title, description]) => (
              <article key={title} className="rounded-2xl bg-[#F4FAF6] p-4">
                <span className="text-4xl">{emoji}</span><h3 className="mt-2 font-black text-slate-900">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === "play" && (
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["🔤", "Letters and sounds", "Meet every letter from A to Z.", () => setTab("alphabet")],
            ["🎵", "Sing and dance", "Original songs made for little learners.", () => setTab("songs")],
            ["📖", "Story time", "Enjoy short Zambian stories and answer a question.", () => { setStoryPage(0); setStoryAnswer(null); setTab("stories"); }],
            ["🇿🇲", "Our Zambia", "Learn about our anthem and national pride.", () => setTab("zambia")],
            ["🌟", "Little life lessons", "Safety, kindness, hygiene and caring for nature.", () => setTab("discover")],
            ["🔢", "Numbers", "Count, clap and recognise numbers.", () => { setSelectedSong(KIDS_SONGS[0]); setTab("songs"); }],
            ["🫧", "Healthy habits", "Learn to wash hands and stay clean.", () => { setSelectedSong(KIDS_SONGS[1]); setTab("songs"); }],
            ["🌈", "Colours and days", "Notice colours and remember the days.", () => { setSelectedSong(KIDS_SONGS[2]); setTab("songs"); }],
          ].map(([emoji, title, description, action]) => (
            <button key={String(title)} type="button" onClick={action as () => void} className="rounded-3xl border border-white bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <span className="text-4xl">{emoji as string}</span>
              <h2 className="mt-3 text-lg font-black text-slate-900">{title as string}</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{description as string}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-black text-[#287345]">Let's go <ChevronRight className="h-4 w-4" /></span>
            </button>
          ))}
          <button type="button" onClick={onOpenClassroom} className="rounded-3xl border border-[#B9E7C8] bg-[#E8F8ED] p-5 text-left shadow-sm">
            <BookOpen className="h-9 w-9 text-[#287345]" />
            <h2 className="mt-3 text-lg font-black text-slate-900">My Classroom</h2>
            <p className="mt-1 text-sm text-slate-600">Open your normal school lessons and exercises.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-black text-[#287345]">Learn more <ChevronRight className="h-4 w-4" /></span>
          </button>
        </section>
      )}

      {tab === "alphabet" && (
        <section className="rounded-3xl border border-white bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><h2 className="text-2xl font-black text-slate-900">The Alphabet Song 🎶</h2><p className="text-sm text-slate-600">Follow the letters and sing along from A to Z.</p></div>
            <button type="button" onClick={playAlphabet} className="inline-flex items-center gap-2 rounded-2xl bg-[#F49A36] px-4 py-3 font-black text-white shadow-sm"><Play className="h-5 w-5" /> Play ABC song</button>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
            {LETTER_WORDS.map(([letter, word, emoji], index) => (
              <div key={letter} className={`rounded-2xl border-2 p-2 text-center transition-all ${letterIndex === index ? "scale-105 border-[#F29A36] bg-[#FFF0C6] shadow-md" : "border-slate-100 bg-[#F8FBFF]"}`}>
                <div className="text-2xl font-black text-[#277144] sm:text-3xl">{letter}</div>
                <div className="text-2xl">{emoji}</div>
                <div className="text-[10px] font-bold text-slate-600 sm:text-xs">{word}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#F2F8FF] p-3">
            <p className="text-sm font-bold text-slate-700">{letterIndex >= 0 ? `Now singing: ${LETTERS[letterIndex]}` : "Ready? Tap play and sing each letter aloud!"}</p>
            {melody.playing && <button type="button" onClick={melody.stop} className="rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-700"><Pause className="mr-1 inline h-4 w-4" /> Stop</button>}
          </div>
        </section>
      )}

      {tab === "songs" && (
        <section className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-2">
            <h2 className="px-1 text-xl font-black text-slate-900">Little Learners Music 🎧</h2>
            <p className="px-1 text-sm text-slate-600">Slow, gentle songs with a clear voice so little learners can listen and sing along.</p>
            {KIDS_SONGS.map((song) => (
              <button key={song.id} type="button" onClick={() => playSong(song)} className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all ${selectedSong.id === song.id ? "border-[#F2B64C] bg-[#FFF5D9]" : "border-white bg-white"}`}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#EAF7EF] text-2xl">{song.emoji}</span>
                <span className="min-w-0 flex-1"><span className="block font-black text-slate-900">{song.title}</span><span className="block text-xs text-slate-600">{song.description}</span></span>
                <Play className="h-5 w-5 shrink-0 text-[#287345]" />
              </button>
            ))}
          </div>
          <div className="rounded-3xl border border-white bg-gradient-to-br from-[#E7F8F0] to-[#FFF3D8] p-5 shadow-sm sm:p-7">
            <div className="flex items-center justify-between gap-3"><span className="text-4xl">{selectedSong.emoji}</span><span className="rounded-full bg-white/80 px-3 py-1 text-xs font-black text-[#287345]">Kasukulu original</span></div>
            <h3 className="mt-3 text-2xl font-black text-slate-900">{selectedSong.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{selectedSong.description}</p>
            <div className="mt-5 space-y-3">
              {selectedSong.lyrics.map((line, index) => (
                <p key={line} className={`rounded-xl px-3 py-2 text-base font-extrabold transition-all ${selectedSong.activeLine === index ? "bg-[#FFE09B] text-[#6B3D17] scale-[1.02]" : "bg-white/75 text-slate-700"}`}>{line}</p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={() => playSong(selectedSong)} className="inline-flex items-center gap-2 rounded-2xl bg-[#287345] px-4 py-3 font-black text-white"><Play className="h-4 w-4" /> Sing with music</button>
              {melody.playing && <button type="button" onClick={melody.stop} className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 font-black text-slate-700"><Pause className="h-4 w-4" /> Stop</button>}
              <button type="button" onClick={() => setSelectedSong(KIDS_SONGS[0])} className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 font-black text-slate-700"><RotateCcw className="h-4 w-4" /> Reset</button>
            </div>
          </div>
        </section>
      )}

      {tab === "stories" && (
        <section className="rounded-3xl border border-white bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="text-xs font-black uppercase tracking-widest text-[#287345]">Read • Think • Answer</p><h2 className="text-2xl font-black text-slate-900">Little Story Corner 📖</h2><p className="text-sm text-slate-600">Short stories with lessons children can use at home and school.</p></div>
            <span className="rounded-full bg-[#E8F8ED] px-3 py-2 text-xs font-black text-[#287345]">3 stories</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {KIDS_STORIES.map((story, index) => <button key={story.id} type="button" onClick={() => { setStoryIndex(index); setStoryPage(0); setStoryAnswer(null); }} className={`rounded-2xl px-3 py-2 text-sm font-bold ${storyIndex === index ? "bg-[#287345] text-white" : "bg-[#F2F8F4] text-slate-700"}`}>{story.emoji} {story.title}</button>)}
          </div>
          <article className="mt-4 rounded-3xl bg-gradient-to-br from-[#FFF4D7] to-[#F0FAF3] p-5 sm:p-7">
            <div className="text-5xl">{KIDS_STORIES[storyIndex].emoji}</div>
            <h3 className="mt-3 text-xl font-black text-slate-900">{KIDS_STORIES[storyIndex].title}</h3>
            <p className="mt-1 text-xs font-black uppercase tracking-wide text-[#287345]">Today we learn: {KIDS_STORIES[storyIndex].lesson}</p>
            <p className="mt-5 min-h-28 text-lg font-semibold leading-relaxed text-slate-800">{KIDS_STORIES[storyIndex].pages[storyPage]}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={readStoryPage} className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-black text-[#287345] shadow-sm"><Volume2 className="h-4 w-4" /> Read aloud</button>
              {storySpeaking && <button type="button" onClick={() => { window.speechSynthesis.pause(); setStoryPaused(true); }} disabled={storyPaused} className="rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-700 disabled:opacity-50">Pause</button>}
              {storySpeaking && storyPaused && <button type="button" onClick={() => { window.speechSynthesis.resume(); setStoryPaused(false); }} className="rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-700">Resume</button>}
              {storySpeaking && <button type="button" onClick={stopStoryNarration} className="inline-flex items-center gap-1 rounded-xl bg-[#FCE8E5] px-3 py-2 text-sm font-bold text-[#9A3428]"><Square className="h-3 w-3" /> Stop</button>}
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-500">Part {storyPage + 1} of {KIDS_STORIES[storyIndex].pages.length}</span>
              <div className="flex gap-2">
                {storyPage > 0 && <button type="button" onClick={() => setStoryPage((p) => p - 1)} className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-700">Back</button>}
                {storyPage < KIDS_STORIES[storyIndex].pages.length - 1 ? <button type="button" onClick={() => setStoryPage((p) => p + 1)} className="rounded-xl bg-[#287345] px-4 py-2 text-sm font-black text-white">Next part <ChevronRight className="ml-1 inline h-4 w-4" /></button> : <button type="button" onClick={() => { setStoryPage(0); setStoryAnswer(null); }} className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-700"><RotateCcw className="mr-1 inline h-4 w-4" /> Read again</button>}
              </div>
            </div>
          </article>
          {storyPage === KIDS_STORIES[storyIndex].pages.length - 1 && (
            <div className="mt-4 rounded-2xl border border-[#CDEBD5] bg-[#F5FBF6] p-4">
              <h4 className="font-black text-slate-900">Let's see what you remember!</h4>
              <p className="mt-2 font-bold text-slate-700">{KIDS_STORIES[storyIndex].question}</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {KIDS_STORIES[storyIndex].answers.map((answer, index) => <button key={answer} type="button" onClick={() => setStoryAnswer(index)} className={`rounded-xl border px-3 py-3 text-left text-sm font-bold ${storyAnswer === index ? "border-[#287345] bg-[#E5F6EA] text-[#205C36]" : "border-white bg-white text-slate-700"}`}>{answer}</button>)}
              </div>
              {storyAnswer !== null && <p className={`mt-3 rounded-xl p-3 text-sm font-semibold ${storyAnswer === KIDS_STORIES[storyIndex].correct ? "bg-[#DDF5E4] text-[#205C36]" : "bg-[#FFF0D8] text-[#805018]"}`}>{storyAnswer === KIDS_STORIES[storyIndex].correct ? "Wonderful! That's correct. ⭐ " : "Good try! Let's remember the story. "} {KIDS_STORIES[storyIndex].explanation}</p>}
            </div>
          )}
        </section>
      )}

      {tab === "zambia" && (
        <section className="space-y-4">
          <div className="rounded-3xl border border-[#E9D7A4] bg-gradient-to-br from-[#FFF8DF] to-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center gap-3"><span className="text-4xl">🇿🇲</span><div><p className="text-xs font-black uppercase tracking-widest text-[#8A6420]">Our country, our pride</p><h2 className="text-2xl font-black text-slate-900">Zambia's National Anthem</h2></div></div>
            <p className="mt-2 text-sm text-slate-600">Listen respectfully, follow the words and learn what unity means.</p>
            <audio controls preload="none" className="mt-4 w-full" onError={() => setAnthemError(true)}>
              <source src={ANTHEM_AUDIO} type="audio/mpeg" />
            </audio>
            {anthemError && <p className="mt-2 text-xs text-amber-800">The official audio could not load. You can still read and practise the words below.</p>}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {ANTHEM_VERSES.map((verse, index) => (
                <article key={index} className="rounded-2xl bg-white/90 p-4">
                  <h3 className="mb-2 font-black text-[#287345]">{index === 3 ? "Chorus" : `Verse ${index + 1}`}</h3>
                  {verse.map((line) => <p key={line} className="text-sm font-semibold leading-relaxed text-slate-700">{line}</p>)}
                </article>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">Official lyrics and vocal recording: Office of the Cabinet, Government of Zambia.</p>
            <a href="https://www.cabinet.gov.zm/newsite/?page_id=809" target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#287345] underline">Check the official national anthem page <ChevronRight className="h-4 w-4" /></a>
          </div>
          <div className="rounded-3xl border border-white bg-white p-5 shadow-sm">
            <h3 className="text-xl font-black text-slate-900">A few things to learn about Zambia</h3>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["🦅", "National bird", "African fish eagle"],
                ["🌳", "National tree", "Zambezi teak"],
                ["💧", "Famous waterfall", "Victoria Falls"],
                ["🤝", "National motto", "One Zambia, One Nation"],
              ].map(([emoji, label, value]) => <div key={label} className="rounded-2xl bg-[#F5FAF6] p-3 text-center"><div className="text-3xl">{emoji}</div><p className="mt-1 text-xs font-bold text-slate-500">{label}</p><p className="text-sm font-black text-slate-800">{value}</p></div>)}
            </div>
          </div>
        </section>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#286B42] p-4 text-white">
        <div><p className="font-black">Keep learning, little star! ⭐</p><p className="text-xs text-white/85">You can visit My Classroom whenever you're ready.</p></div>
        <button type="button" onClick={onOpenClassroom} className="rounded-xl bg-white px-4 py-2.5 text-sm font-black text-[#286B42]">My Classroom <ChevronRight className="ml-1 inline h-4 w-4" /></button>
      </footer>
    </div>
  );
}
