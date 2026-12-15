import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';
import './AccidentalsStyles.css';

type Accidental = '##' | '#' | 'natural' | 'b';

const NATURAL_NOTES = [
  { pitchName: 'C', solfege: 'Do', midi: 60 },
  { pitchName: 'D', solfege: 'Re', midi: 62 },
  { pitchName: 'E', solfege: 'Mi', midi: 64 },
  { pitchName: 'F', solfege: 'Fa', midi: 65 },
  { pitchName: 'G', solfege: 'Sol', midi: 67 },
  { pitchName: 'A', solfege: 'La', midi: 69 },
  { pitchName: 'B', solfege: 'Si', midi: 71 },
] as const;

const ACCIDENTALS: Record<Accidental, { symbol: string; semitones: number }> = {
  '##': { symbol: '𝄪', semitones: 2 },
  '#': { symbol: '♯', semitones: 1 },
  natural: { symbol: '♮', semitones: 0 },
  b: { symbol: '♭', semitones: -1 },
};

const Page1 = () => {
  const [activeAcc, setActiveAcc] = useState<Accidental | null>(null);
  const [selectedPitchName, setSelectedPitchName] = useState('C');

  const [isLoaded, setIsLoaded] = useState(false);
  const samplerRef = useRef<Tone.Sampler | null>(null);

  const selectedNote = NATURAL_NOTES.find(note => note.pitchName === selectedPitchName) ?? NATURAL_NOTES[0];
  const displayNote = `${selectedNote.pitchName}${activeAcc ? ACCIDENTALS[activeAcc].symbol : ''}`;

  useEffect(() => {
    samplerRef.current = new Tone.Sampler({
      urls: {
        A3: "A3.mp3", 
        C4: "C4.mp3",
        "D#4": "Ds4.mp3",
      },
      release: 1,
      baseUrl: "https://tonejs.github.io/audio/salamander/"
    }).toDestination();

    Tone.loaded().then(() => {
      setIsLoaded(true);
      console.log('鋼琴音源載入完成');
    });

    return () => {
      samplerRef.current?.dispose();
    };
  }, []);

  const playMidi = (midi: number) => {
    const pitch = Tone.Frequency(midi, 'midi').toNote();
    samplerRef.current?.triggerAttackRelease(pitch, '2n');
  };

  const handleBaseNoteClick = async (note: typeof NATURAL_NOTES[number]) => {
    await Tone.start();
    if (!isLoaded || !samplerRef.current) return;
    setSelectedPitchName(note.pitchName);
    setActiveAcc(null);
    playMidi(note.midi);
  };

  const handleAccidentalClick = async (accidental: Accidental) => {
    await Tone.start();
    if (!isLoaded || !samplerRef.current) return;
    setActiveAcc(accidental);
    playMidi(selectedNote.midi + ACCIDENTALS[accidental].semitones);
  };

  return (
    <div className="page-content">
      <p>升/降記號是音樂中用來「調整音高」的變音記號。𝄪 是重升記號、♯ 是升記號、♮ 是還原記號，♭ 是降記號。</p>
      
      <div className="accidental-showcase">
        <div className="base-note-selector" aria-label="選擇唱名">
          {NATURAL_NOTES.map(note => (
            <button
              type="button"
              key={note.pitchName}
              className={`solfege-btn ${selectedPitchName === note.pitchName ? 'active' : ''}`}
              onClick={() => handleBaseNoteClick(note)}
              disabled={!isLoaded}
              aria-label={`${note.solfege}，音名 ${note.pitchName}`}
            >
              <span>{note.solfege}</span>
              <small>{note.pitchName}</small>
            </button>
          ))}
        </div>

        <div className="base-note-box">
          {displayNote}
        </div>
        
        <div className="accidental-buttons">
          <button
            className={`acc-btn ${activeAcc === '##' ? 'active' : ''}`}
            onClick={() => handleAccidentalClick('##')}
            disabled={!isLoaded}
          >𝄪</button>
          <button
            className={`acc-btn ${activeAcc === '#' ? 'active' : ''}`}
            onClick={() => handleAccidentalClick('#')}
            disabled={!isLoaded}
          >♯</button>
          <button
            className={`acc-btn ${activeAcc === 'natural' ? 'active' : ''}`}
            onClick={() => handleAccidentalClick('natural')}
            disabled={!isLoaded}
          >♮</button>
          <button
            className={`acc-btn ${activeAcc === 'b' ? 'active' : ''}`}
            onClick={() => handleAccidentalClick('b')}
            disabled={!isLoaded}
          >♭</button>
        </div>
      </div>

      <p className="instruction-text">先選擇 Do、Re、Mi、Fa、Sol、La、Si，再點擊升降記號聆聽變化</p>
    </div>
  );
};

export default Page1;
