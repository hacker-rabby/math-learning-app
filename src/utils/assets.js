// assets.js
// No image or audio files needed — numbers are rendered with emoji
// and spoken aloud using the browser's built-in Speech Synthesis API.

export const CATEGORY_ICONS = {
  NUMBER: '🍎',
  SHAPE: '🔵',
  STAR: '⭐',
}

export function speakNumber(number, lang = 'en-US') {
  if (!('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported in this browser.')
    return
  }
  const utterance = new SpeechSynthesisUtterance(String(number))
  utterance.rate = 0.8
  utterance.lang = lang
  window.speechSynthesis.cancel() // stop any overlapping speech
  window.speechSynthesis.speak(utterance)
}