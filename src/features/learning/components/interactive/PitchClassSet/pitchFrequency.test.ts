import { describe, expect, it } from 'vitest';
import {
  A4_REFERENCE_HZ,
  frequencyToNearestNote,
  noteToFrequency,
  noteToMidi,
  PIANO_FREQUENCIES,
} from './pitchFrequency';

describe('A4 = 440 Hz pitch conversion', () => {
  it('uses 440 Hz for A4 and halves/doubles by octave', () => {
    expect(A4_REFERENCE_HZ).toBe(440);
    expect(noteToFrequency('A3')).toBeCloseTo(220, 8);
    expect(noteToFrequency('A4')).toBeCloseTo(440, 8);
    expect(noteToFrequency('A5')).toBeCloseTo(880, 8);
  });

  it('maps enharmonic note names to the same frequency', () => {
    expect(noteToMidi('C#4')).toBe(noteToMidi('Db4'));
    expect(noteToFrequency('C#4')).toBeCloseTo(noteToFrequency('Db4'), 8);
  });

  it('finds the nearest equal-tempered note using the same reference', () => {
    expect(frequencyToNearestNote(220)).toBe('A3');
    expect(frequencyToNearestNote(440)).toBe('A4');
    expect(frequencyToNearestNote(880)).toBe('A5');
  });

  it('provides an A0-C8 piano frequency lookup table', () => {
    expect(PIANO_FREQUENCIES.A0).toBeCloseTo(noteToFrequency('A0'), 8);
    expect(PIANO_FREQUENCIES.A4).toBe(440);
    expect(PIANO_FREQUENCIES.C8).toBeCloseTo(noteToFrequency('C8'), 8);
  });
});
