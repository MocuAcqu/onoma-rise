import { useState } from 'react';
import * as Tone from 'tone';
import ChordStaff from '../ChordStaff';
import PianoKeyboard from '../PianoKeyboard';
import { getNoteY, generateChordNotes } from '../Triads/ChordUtils';
import '../Triads/Triads.css';

type TriadQuality = '大三和弦' | '小三和弦' | '減三和弦' | '增三和弦';
type SeventhInterval = '大七度' | '小七度' | '減七度';

const SEVENTH_CHORD_TYPES = [
  { id: 'Major 7th', label: '大七和弦', triadQuality: '大三和弦', seventhInterval: '大七度', notes: generateChordNotes('C', 'Major 7th', true) },
  { id: 'Minor 7th', label: '小七和弦', triadQuality: '小三和弦', seventhInterval: '小七度', notes: generateChordNotes('C', 'Minor 7th', true) },
  { id: 'Dominant 7th', label: '屬七和弦', triadQuality: '大三和弦', seventhInterval: '小七度', notes: generateChordNotes('C', 'Dominant 7th', true) },
  { id: 'Minor Major 7th', label: '小大七和弦', triadQuality: '小三和弦', seventhInterval: '大七度', notes: generateChordNotes('C', 'Minor Major 7th', true) },
  { id: 'Half Diminished 7th', label: '半減七和弦', triadQuality: '減三和弦', seventhInterval: '小七度', notes: generateChordNotes('C', 'Half Diminished 7th', true) },
  { id: 'Diminished 7th', label: '減七和弦', triadQuality: '減三和弦', seventhInterval: '減七度', notes: generateChordNotes('C', 'Diminished 7th', true) },
  { id: 'Augmented 7th', label: '增七和弦', triadQuality: '增三和弦', seventhInterval: '小七度', notes: generateChordNotes('C', 'Augmented 7th', true) },
  { id: 'Augmented Major 7th', label: '增大七和弦', triadQuality: '增三和弦', seventhInterval: '大七度', notes: generateChordNotes('C', 'Augmented Major 7th', true) },
] satisfies ReadonlyArray<{
  id: string;
  label: string;
  triadQuality: TriadQuality;
  seventhInterval: SeventhInterval;
  notes: string[];
}>;

const TRIAD_QUALITIES: TriadQuality[] = ['大三和弦', '小三和弦', '減三和弦', '增三和弦'];
const SEVENTH_INTERVALS: SeventhInterval[] = ['大七度', '小七度', '減七度'];

const getIntervalLabels = (notes: string[]) => {
    const diff1 = Tone.Frequency(notes[1]).toMidi() - Tone.Frequency(notes[0]).toMidi();
    const diff2 = Tone.Frequency(notes[2]).toMidi() - Tone.Frequency(notes[1]).toMidi();
    const diff3 = Tone.Frequency(notes[3]).toMidi() - Tone.Frequency(notes[2]).toMidi();
    
    const intervalToText = (d: number) => d === 4 ? '大三度' : d === 3 ? '小三度' : d === 2 ? '大二度' : '未知';
    
    return [intervalToText(diff1), intervalToText(diff2), intervalToText(diff3)];
}

const SeventhChordsPage2 = () => {
  const [selectedId, setSelectedId] = useState('Major 7th');
  const chord = SEVENTH_CHORD_TYPES.find(c => c.id === selectedId)!;
  const intervals = getIntervalLabels(chord.notes);

  const selectByTriadQuality = (triadQuality: TriadQuality) => {
    const nextChord = SEVENTH_CHORD_TYPES.find(type => (
      type.triadQuality === triadQuality && type.seventhInterval === chord.seventhInterval
    )) ?? SEVENTH_CHORD_TYPES.find(type => type.triadQuality === triadQuality);
    if (nextChord) setSelectedId(nextChord.id);
  };

  const selectBySeventhInterval = (seventhInterval: SeventhInterval) => {
    const nextChord = SEVENTH_CHORD_TYPES.find(type => (
      type.triadQuality === chord.triadQuality && type.seventhInterval === seventhInterval
    )) ?? SEVENTH_CHORD_TYPES.find(type => type.seventhInterval === seventhInterval);
    if (nextChord) setSelectedId(nextChord.id);
  };
  
  // 計算三個標籤的位置
  const y1 = (getNoteY(chord.notes[0]) + getNoteY(chord.notes[1])) / 2;
  const y2 = (getNoteY(chord.notes[1]) + getNoteY(chord.notes[2])) / 2;
  const y3 = (getNoteY(chord.notes[2]) + getNoteY(chord.notes[3])) / 2;

  const getTagColorClass = (text: string) => text === '小三度' ? 'pink-tag' : 'blue-tag';

  return (
    <div className="chord-container">
      <div className="seventh-chord-heading">
        <h3>七和弦的種類與組成</h3>
        <p>以 C 為根音為例</p>
      </div>
      <div className="seventh-chord-selectors">
        <label>
          <span>七和弦類型</span>
          <select className="key-selector" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
            {SEVENTH_CHORD_TYPES.map(type => (
              <option key={type.id} value={type.id}>{type.label}</option>
            ))}
          </select>
        </label>

        <label>
          <span>三和弦性質</span>
          <select
            className="key-selector"
            value={chord.triadQuality}
            onChange={(e) => selectByTriadQuality(e.target.value as TriadQuality)}
          >
            {TRIAD_QUALITIES.map(quality => <option key={quality} value={quality}>{quality}</option>)}
          </select>
        </label>

        <label>
          <span>根音到七音</span>
          <select
            className="key-selector"
            value={chord.seventhInterval}
            onChange={(e) => selectBySeventhInterval(e.target.value as SeventhInterval)}
          >
            {SEVENTH_INTERVALS.map(interval => <option key={interval} value={interval}>{interval}</option>)}
          </select>
        </label>
      </div>

      <div className="chord-comparison-layout">
        <div className="staff-with-labels">
          <ChordStaff notes={chord.notes} />
          
          <div className="dynamic-interval-labels">
            <div className={`interval-tag ${getTagColorClass(intervals[2])}`} style={{ bottom: `${y3 + 40}px` }}>{intervals[2]}</div>
            <div className={`interval-tag ${getTagColorClass(intervals[1])}`} style={{ bottom: `${y2 + 40}px` }}>{intervals[1]}</div>
            <div className={`interval-tag ${getTagColorClass(intervals[0])}`} style={{ bottom: `${y1 + 40}px` }}>{intervals[0]}</div>
          </div>
        </div>

        <PianoKeyboard startNote="C4" endNote="B4" highlightNotes={chord.notes} showWhiteKeyPitchNames showBlackKeyPitchNames />
      </div>
      <p className="instruction-text">點擊下選單查看不同和弦範例，點擊五線譜聆聽和弦聲音</p>
    </div>
  );
};

export default SeventhChordsPage2;
