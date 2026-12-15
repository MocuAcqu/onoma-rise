import { useState } from 'react';
import ChordStaff from '../ChordStaff';
import './ChordSymbols.css';

const ROOT_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;
const NOTE_LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;
const LETTER_SEMITONES: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const NOTE_ROLES = ['根音', '三度音', '五度音', '七度音', '九度音', '十一度音', '十三度音'];

const EXTENDED_CHORDS = [
  { extension: '7', intervals: [0, 4, 7, 10] },
  { extension: '9', intervals: [0, 4, 7, 10, 14] },
  { extension: '11', intervals: [0, 4, 7, 10, 14, 17] },
  { extension: '13', intervals: [0, 4, 7, 10, 14, 17, 21] },
];

const accidentalForDifference = (difference: number) => {
  if (difference === 2) return '##';
  if (difference === 1) return '#';
  if (difference === -1) return 'b';
  if (difference === -2) return 'bb';
  return '';
};

const generateExtendedChordNotes = (root: typeof ROOT_NOTES[number], intervals: number[]) => {
  const rootLetterIndex = NOTE_LETTERS.indexOf(root);
  const rootMidi = 60 + LETTER_SEMITONES[root];

  return intervals.map((interval, index) => {
    const targetMidi = rootMidi + interval;
    const targetLetter = NOTE_LETTERS[(rootLetterIndex + index * 2) % NOTE_LETTERS.length];
    const approximateOctave = Math.floor(targetMidi / 12) - 1;
    const octave = [approximateOctave - 1, approximateOctave, approximateOctave + 1]
      .reduce((closest, candidate) => {
        const candidateMidi = (candidate + 1) * 12 + LETTER_SEMITONES[targetLetter];
        const closestMidi = (closest + 1) * 12 + LETTER_SEMITONES[targetLetter];
        return Math.abs(targetMidi - candidateMidi) < Math.abs(targetMidi - closestMidi) ? candidate : closest;
      }, approximateOctave);
    const naturalMidi = (octave + 1) * 12 + LETTER_SEMITONES[targetLetter];
    const accidental = accidentalForDifference(targetMidi - naturalMidi);
    return `${targetLetter}${accidental}${octave}`;
  });
};

const formatDisplayNote = (note: string) => note
  .replace(/-?\d+$/, '')
  .replace('##', '𝄪')
  .replace('bb', '𝄫')
  .replace('#', '♯')
  .replace('b', '♭');

const ChordSymbolsPage2 = () => {
  const [selectedRoot, setSelectedRoot] = useState<typeof ROOT_NOTES[number]>('C');
  const [selectedExtension, setSelectedExtension] = useState('7');
  const selectedChord = EXTENDED_CHORDS.find(chord => chord.extension === selectedExtension) ?? EXTENDED_CHORDS[0];
  const chordNotes = generateExtendedChordNotes(selectedRoot, selectedChord.intervals);
  const extensionNotes = chordNotes.slice(4);
  const chordSymbol = `${selectedRoot}${selectedChord.extension}`;

  return (
    <div className="chord-symbols-container">
      <div className="extended-chord-intro">
        <h3>什麼是延伸和弦（Extended Chords）？</h3>
        <p>
          延伸和弦是在七和弦的基礎上，繼續以三度音程向上堆疊，形成包含九度、十一度或十三度音的和弦。
        </p>
      </div>

      <div className="extended-chord-interaction">
        <div className="extended-chord-pickers">
          <label className="extended-chord-picker">
            <span>選擇根音</span>
            <select
              value={selectedRoot}
              onChange={(event) => setSelectedRoot(event.target.value as typeof ROOT_NOTES[number])}
            >
              {ROOT_NOTES.map(root => <option key={root} value={root}>{root}</option>)}
            </select>
          </label>

          <label className="extended-chord-picker">
            <span>選擇和弦</span>
            <select value={selectedExtension} onChange={(event) => setSelectedExtension(event.target.value)}>
              {EXTENDED_CHORDS.map(chord => (
                <option key={chord.extension} value={chord.extension}>
                  {selectedRoot}{chord.extension}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="extended-chord-display">
          <ChordStaff notes={chordNotes} highlightNotes={extensionNotes} />

          <dl className="extended-chord-notes" aria-label={`${chordSymbol} 組成音`}>
            {chordNotes.map((note, index) => {
              const isExtension = index >= 4;
              return (
                <div key={`${chordSymbol}-${note}`} className={isExtension ? 'extension' : ''}>
                  <dt>{formatDisplayNote(note)}</dt>
                  <dd>{NOTE_ROLES[index]}</dd>
                </div>
              );
            })}
          </dl>
        </div>

        <p className="extended-chord-legend">
          <span aria-hidden="true"></span>
          藍色代表九度以上的延伸音
        </p>
      </div>

      <p className="instruction-text">先選擇根音與和弦，觀察延伸音；點擊五線譜可聆聽聲音</p>
    </div>
  );
};

export default ChordSymbolsPage2;
