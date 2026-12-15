import { useState, useMemo } from 'react';
import ChordStaff from '../ChordStaff';
import { calculateInterval } from '../Interval/IntervalUtils';
import { generateScale } from '../ScaleTypes/ScaleUtils';
import { SCALE_FORMULAS } from '../ScaleTypes/ScaleUtils';
import './Triads.css';
// 音程推導的方框與箭頭樣式（.interval-result 等）定義在音程章節，直接進入本頁時也要載入
import '../Interval/IntervalDefinition.css';

const MAJOR_KEYS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

const TriadsPage1 = () => {
  const [selectedKey, setSelectedKey] = useState('C');

  const chordNotes = useMemo(() => {
    const scale = generateScale(selectedKey, SCALE_FORMULAS.major);
    if (scale.length < 5) return ['C4', 'E4', 'G4'];
    
    return [scale[0].fullPitch, scale[2].fullPitch, scale[4].fullPitch];
  }, [selectedKey]);

  const intervalToThird = calculateInterval(chordNotes[0], chordNotes[1]);
  const intervalToFifth = calculateInterval(chordNotes[0], chordNotes[2]);

  return (
    <div className="chord-container">
      <section className="triad-intro" aria-label="和弦與三和弦介紹">
        <section className="triad-intro-section">
          <h3>什麼是和弦？</h3>
          <p>
            和弦是由多個音依照特定音程關係組合而成的聲音結構，通常由三個或以上的不同音級構成。
          </p>
        </section>

        <section className="triad-intro-section">
          <h3>什麼是三和弦？</h3>
          <p>
            三和弦（Triad）是最基本的和弦類型之一，由三個音依照三度音程堆疊而成。
          </p>

          <dl className="triad-note-roles">
            <div>
              <dt>根音</dt>
              <dd>Root</dd>
            </div>
            <div>
              <dt>三音</dt>
              <dd>Third</dd>
            </div>
            <div>
              <dt>五音</dt>
              <dd>Fifth</dd>
            </div>
          </dl>

          <p className="triad-example"><strong>例如：</strong>C 大三和弦由 C、E、G 三個音構成。</p>
        </section>
      </section>
      
      <select className="key-selector" value={selectedKey} onChange={e => setSelectedKey(e.target.value)}>
        {MAJOR_KEYS.map(key => (
          <option key={key} value={key}>{key} 大調</option>
        ))}
      </select>

      <div className="staff-chord-layout">
        <ChordStaff notes={chordNotes} />
        
        <div className="interval-derivation">
          <div className="interval-result">
            <div className="result-note-box">{chordNotes[0].replace(/[0-9]/g,'')}</div>
            <div className="result-arrow">
              <span className="result-text">差 {intervalToThird.degree} 度</span>
              <div className="arrow-line"></div>
            </div>
            <div className="result-note-box">{chordNotes[1].replace(/[0-9]/g,'')}</div>
          </div>
          <div className="interval-result">
            <div className="result-note-box">{chordNotes[0].replace(/[0-9]/g,'')}</div>
            <div className="result-arrow">
              <span className="result-text">差 {intervalToFifth.degree} 度</span>
              <div className="arrow-line"></div>
            </div>
            <div className="result-note-box">{chordNotes[2].replace(/[0-9]/g,'')}</div>
          </div>
        </div>
      </div>
      <p className="instruction-text">點擊下選單查看不同和弦範例，點擊五線譜聆聽和弦聲音</p>
    </div>
  );
};

export default TriadsPage1;
