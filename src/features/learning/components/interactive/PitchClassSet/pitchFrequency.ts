export const A4_REFERENCE_HZ = 440;

const A4_MIDI = 69;
const PITCH_CLASSES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
const PITCH_CLASS_TO_INDEX: Readonly<Record<string, number>> = {
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
};

export const midiToFrequency = (midi: number): number =>
  A4_REFERENCE_HZ * 2 ** ((midi - A4_MIDI) / 12);

export const midiToNote = (midi: number): string => {
  const roundedMidi = Math.round(midi);
  const pitchClass = PITCH_CLASSES[((roundedMidi % 12) + 12) % 12];
  const octave = Math.floor(roundedMidi / 12) - 1;
  return `${pitchClass}${octave}`;
};

export const noteToMidi = (note: string): number => {
  const match = /^([A-Ga-g])([#b]?)(-?\d+)$/.exec(note.trim());
  if (!match) throw new Error(`無效的音名：${note}`);

  const pitchClass = `${match[1].toUpperCase()}${match[2]}`;
  const pitchClassIndex = PITCH_CLASS_TO_INDEX[pitchClass];
  if (pitchClassIndex === undefined) throw new Error(`無效的音名：${note}`);

  return (Number(match[3]) + 1) * 12 + pitchClassIndex;
};

export const noteToFrequency = (note: string): number =>
  midiToFrequency(noteToMidi(note));

export const frequencyToNearestNote = (frequencyHz: number): string => {
  if (!Number.isFinite(frequencyHz) || frequencyHz <= 0) {
    throw new Error(`無效的頻率：${frequencyHz}`);
  }

  const midi = A4_MIDI + 12 * Math.log2(frequencyHz / A4_REFERENCE_HZ);
  return midiToNote(midi);
};

// 標準 88 鍵鋼琴（A0–C8）的 A4=440 Hz 對照表。
export const PIANO_FREQUENCIES: Readonly<Record<string, number>> = Object.freeze(
  Object.fromEntries(
    Array.from({ length: 88 }, (_, index) => {
      const midi = 21 + index;
      return [midiToNote(midi), midiToFrequency(midi)];
    }),
  ),
);
