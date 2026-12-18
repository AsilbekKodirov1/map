// Official IELTS Academic 40-question raw score -> Band Score conversion
export function rawListeningToBand(correct: number): number {
  if (correct >= 39) return 9.0;
  if (correct >= 37) return 8.5;
  if (correct >= 35) return 8.0;
  if (correct >= 32) return 7.5;
  if (correct >= 30) return 7.0;
  if (correct >= 26) return 6.5;
  if (correct >= 23) return 6.0;
  if (correct >= 18) return 5.5;
  if (correct >= 16) return 5.0;
  if (correct >= 13) return 4.5;
  if (correct >= 10) return 4.0;
  if (correct >= 8) return 3.5;
  if (correct >= 6) return 3.0;
  if (correct >= 4) return 2.5;
  return correct > 0 ? 2.0 : 0.0;
}

export function rawReadingToBand(correct: number): number {
  if (correct >= 39) return 9.0;
  if (correct >= 37) return 8.5;
  if (correct >= 35) return 8.0;
  if (correct >= 33) return 7.5;
  if (correct >= 30) return 7.0;
  if (correct >= 27) return 6.5;
  if (correct >= 23) return 6.0;
  if (correct >= 19) return 5.5;
  if (correct >= 15) return 5.0;
  if (correct >= 13) return 4.5;
  if (correct >= 10) return 4.0;
  if (correct >= 8) return 3.5;
  if (correct >= 6) return 3.0;
  if (correct >= 4) return 2.5;
  return correct > 0 ? 2.0 : 0.0;
}

export function estimateWritingBand(task1Words: number, task2Words: number): number {
  if (task1Words === 0 && task2Words === 0) return 0.0;
  let score = 4.5;
  if (task1Words >= 150) score += 1.0;
  else if (task1Words >= 90) score += 0.5;

  if (task2Words >= 250) score += 1.5;
  else if (task2Words >= 160) score += 0.75;

  if (task1Words >= 170 && task2Words >= 270) score += 0.5;
  return Math.min(8.5, Math.round(score * 2) / 2);
}

export function estimateSpeakingBand(recordedParts: number, totalSeconds: number): number {
  if (recordedParts === 0 || totalSeconds < 5) return 0.0;
  let score = 5.0;
  if (recordedParts >= 2) score += 1.0;
  if (recordedParts >= 3) score += 0.5;
  if (totalSeconds >= 60) score += 0.5;
  if (totalSeconds >= 120) score += 0.5;
  return Math.min(8.5, Math.round(score * 2) / 2);
}

export function calculateOverallBand(l: number, r: number, w: number, s: number): number {
  const avg = (l + r + w + s) / 4;
  return Math.round(avg * 2) / 2;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}
