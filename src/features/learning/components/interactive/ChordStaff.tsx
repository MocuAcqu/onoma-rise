import React, { useState, useCallback } from 'react';
import * as Tone from 'tone';
import './ChordStaff.css';
import { getNoteY, getAccidental } from './Triads/ChordUtils';

type ChordStaffProps = {
  notes: string[];
  highlightNotes?: string[];
};

const NOTE_LETTER_INDEX: Record<string, number> = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };

const getLedgerOffsets = (note: string) => {
  const letter = note.charAt(0).toUpperCase();
  const octave = Number(note.match(/-?\d+/)?.[0] ?? 4);
  const noteIndex = octave * 7 + NOTE_LETTER_INDEX[letter];
  const ledgerIndexes: number[] = [];

  if (noteIndex <= 28) {
    for (let index = 28; index >= noteIndex; index -= 2) ledgerIndexes.push(index);
  } else if (noteIndex >= 40) {
    for (let index = 40; index <= noteIndex; index += 2) ledgerIndexes.push(index);
  }

  return ledgerIndexes.map(index => -(index - noteIndex) * 8);
};

const pianoSampler = new Tone.Sampler({
  urls: { C4: "C4.mp3", A4: "A4.mp3", "D#4": "Ds4.mp3" },
  baseUrl: "https://tonejs.github.io/audio/salamander/"
}).toDestination();

const ChordStaff: React.FC<ChordStaffProps> = ({ notes, highlightNotes = [] }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const playChord = useCallback(async () => {
    if (isPlaying) return;
    await Tone.start();
    setIsPlaying(true);
    pianoSampler.triggerAttackRelease(notes, "1n", Tone.now(), 0.8);
    setTimeout(() => setIsPlaying(false), 1000);
  }, [isPlaying, notes]);

  return (
    <div className={`chord-staff-container ${isPlaying ? 'playing' : ''}`} onClick={playChord}>
      <div className="clef-overlay">𝄞</div>
      <div className="staff-lines-group">
        {[0, 16, 32, 48, 64].map(bottom => (
          <div key={bottom} className="staff-line" style={{ bottom: `${bottom}px` }}></div>
        ))}
      </div>
      
      <div className="chord-notes-stack">
        {notes.map(note => {
          const y = getNoteY(note);
          const accidental = getAccidental(note);
          const ledgerOffsets = getLedgerOffsets(note);
          const isHighlighted = highlightNotes.includes(note);
          
          return (
            <div
              key={note}
              className={`chord-note-item ${isHighlighted ? 'extension-note' : ''}`}
              style={{ bottom: `${y}px` }}
            >
              {ledgerOffsets.map(offset => (
                <div
                  key={offset}
                  className="chord-ledger-line"
                  style={{ transform: `translateY(${offset}px)` }}
                ></div>
              ))}
              {accidental && <span className="accidental-mark-staff">{accidental}</span>}
              <div className="chord-note-head"></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChordStaff;
