import { useState } from 'react';
import ChordStaff from '../ChordStaff';
import './ChordSymbols.css';

const CHORD_SYMBOLS = [
  { symbol: 'C', name: '大三和弦', noteNames: 'C–E–G', notes: ['C4', 'E4', 'G4'] },
  { symbol: 'Cm', name: '小三和弦', noteNames: 'C–E♭–G', notes: ['C4', 'Eb4', 'G4'] },
  { symbol: 'Caug', name: '增三和弦', noteNames: 'C–E–G♯', notes: ['C4', 'E4', 'G#4'] },
  { symbol: 'Cdim', name: '減三和弦', noteNames: 'C–E♭–G♭', notes: ['C4', 'Eb4', 'Gb4'] },
  { symbol: 'Cmaj7', name: '大七和弦', noteNames: 'C–E–G–B', notes: ['C4', 'E4', 'G4', 'B4'] },
  { symbol: 'Cm7', name: '小七和弦', noteNames: 'C–E♭–G–B♭', notes: ['C4', 'Eb4', 'G4', 'Bb4'] },
  { symbol: 'C7', name: '屬七和弦', noteNames: 'C–E–G–B♭', notes: ['C4', 'E4', 'G4', 'Bb4'] },
];

const ChordSymbolsPage1 = () => {
  const [selectedSymbol, setSelectedSymbol] = useState('C');
  const selectedChord = CHORD_SYMBOLS.find(chord => chord.symbol === selectedSymbol) ?? CHORD_SYMBOLS[0];

  const selectByName = (name: string) => {
    const chord = CHORD_SYMBOLS.find(item => item.name === name);
    if (chord) setSelectedSymbol(chord.symbol);
  };

  const selectByNotes = (noteNames: string) => {
    const chord = CHORD_SYMBOLS.find(item => item.noteNames === noteNames);
    if (chord) setSelectedSymbol(chord.symbol);
  };

  return (
    <div className="chord-symbols-container">
      <p className="page-content">
        和弦記號是用來表示和弦根音、性質及其他組成音的符號，通常由音名、性質標記與數字組成，下方以Ｃ為根音舉例：
      </p>

      <div className="chord-symbol-selectors">
        <label>
          <span>和弦記號</span>
          <select value={selectedChord.symbol} onChange={(event) => setSelectedSymbol(event.target.value)}>
            {CHORD_SYMBOLS.map(chord => (
              <option key={chord.symbol} value={chord.symbol}>{chord.symbol}</option>
            ))}
          </select>
        </label>

        <label>
          <span>名稱</span>
          <select value={selectedChord.name} onChange={(event) => selectByName(event.target.value)}>
            {CHORD_SYMBOLS.map(chord => (
              <option key={chord.symbol} value={chord.name}>{chord.name}</option>
            ))}
          </select>
        </label>

        <label>
          <span>組成音</span>
          <select value={selectedChord.noteNames} onChange={(event) => selectByNotes(event.target.value)}>
            {CHORD_SYMBOLS.map(chord => (
              <option key={chord.symbol} value={chord.noteNames}>{chord.noteNames}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="chord-symbol-staff">
        <ChordStaff notes={selectedChord.notes} />
      </div>

      <p className="instruction-text">切換任一選單查看和弦組成，點擊五線譜聆聽和弦聲音</p>
    </div>
  );
};

export default ChordSymbolsPage1;
