import { useState, useRef, useMemo } from 'react';
import * as Tone from 'tone';
import PianoKeyboard from '../PianoKeyboard';
import { frequencyToNearestNote, noteToFrequency } from './pitchFrequency';

const RATIOS = [
  { label: '2', val: 2.0 },
  { label: '3/2', val: 1.5 },
  { label: '4/3', val: 4 / 3 },
  { label: '5/4', val: 1.25 },
  { label: '6/5', val: 1.2 },
  { label: '1/2', val: 0.5 }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const PitchClassSetPage4 = () => {
  const [baseNote, setBaseNote] = useState('A3');
  const [ratio, setRatio] = useState(2.0);
  const [statusText, setStatusText] = useState('');
  const [isLocked, setIsLocked] = useState(false); 
  const isLockedRef = useRef(false);
  
  const sampler = useRef(new Tone.Sampler({
    urls: { A3: "A3.mp3", C4: "C4.mp3", A4: "A4.mp3" },
    baseUrl: "https://tonejs.github.io/audio/salamander/"
  }).toDestination());

  // 計算目標資訊
  const info = useMemo(() => {
    const baseFreq = noteToFrequency(baseNote);
    const targetFreq = baseFreq * ratio;
    // 找到最接近的琴鍵音名
    const targetNote = frequencyToNearestNote(targetFreq);
    return { baseFreq, targetFreq, targetNote };
  }, [baseNote, ratio]);

  const playSequence = async (newBase?: string) => {
    if (isLockedRef.current) return;
    const currentBase = newBase || baseNote;
    const currentBaseFreq = noteToFrequency(currentBase);
    const currentTargetFreq = currentBaseFreq * ratio;

    isLockedRef.current = true;
    setIsLocked(true);
    await Tone.start();
    
    // 播放序列邏輯
    const now = Tone.now();
    
    setStatusText('▶ 播放原音...');
    sampler.current.triggerAttackRelease(currentBaseFreq, "2n", now);
    await delay(1500);
    
    setStatusText('▶ 播放計算後的音...');
    sampler.current.triggerAttackRelease(currentTargetFreq, "2n", now + 1.5);

    await delay(1500);
    
    setStatusText('♫ 播放合聲!');
    sampler.current.triggerAttackRelease([currentBaseFreq, currentTargetFreq], "1n", now + 3);

    setTimeout(() => {
      setStatusText('');
      setIsLocked(false);
      isLockedRef.current = false;
    }, 2000);
  };

  return (
    <div className="pitch-set-container">
      <p className="page-content" style={{marginTop:'5%'}}>
        在十二頻率中的每個音都可以近似找到，能與它和諧混雜的音，頻率有「倍數」或是「小整數比」的音混雜在一起聽起來會比較和諧。
      </p>
      <div className="harmonic-comparison-area">
        <div className="note-info-card">
          <span className="card-title">{baseNote}</span>
          <span className="card-freq">{info.baseFreq.toFixed(2)} Hz</span>
        </div>

        <div className="math-operator">×</div>

        <div className="ratio-selector-container">
          <select 
            className="ratio-dropdown" 
            value={ratio} 
            onChange={(e) => setRatio(Number(e.target.value))}
          >
            {RATIOS.map(r => <option key={r.label} value={r.val}>{r.label}</option>)}
          </select>
        </div>

        <div className="math-operator">≈</div>

        <div className="note-info-card">
          <span className="card-title" style={{color: '#DA8F86'}}>{info.targetNote}</span>
          <span className="card-freq">{info.targetFreq.toFixed(2)} Hz</span>
        </div>
      </div>

      <div className="play-sequence-indicator">{statusText}</div>
      <div className={isLocked ? "keyboard-locked" : ""}>
        <PianoKeyboard 
            startNote="C3" endNote="B4" 
            onKeyClick={(note) => {
              setBaseNote(note);
              void playSequence(note);
            }} 
            playSound={false}
            showWhiteKeyPitchNames
            showBlackKeyPitchNames 
        />
      </div>
      
      <p className="instruction-text">可透過下拉選單改變倍數，點擊琴鍵聆聽和聲</p>
    </div>
  );
};
export default PitchClassSetPage4;
