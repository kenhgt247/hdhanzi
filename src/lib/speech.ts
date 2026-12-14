// Đọc tiếng Trung bằng giọng có sẵn của trình duyệt (Web Speech API).
// Dùng chung cho mọi nút loa để cách đọc giống nhau ở mọi trang.

type SpeakOptions = {
  rate?: number;
  onEnd?: () => void;
};

let cachedVoice: SpeechSynthesisVoice | null | undefined;
let warnedNoVoice = false;

function isSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

// Giọng Quảng Đông (zh-HK, yue) đọc sai âm phổ thông nên không dùng.
function isCantonese(v: SpeechSynthesisVoice) {
  const lang = v.lang.toLowerCase().replace('_', '-');
  const name = v.name.toLowerCase();
  return lang.startsWith('zh-hk') || lang.startsWith('yue') || name.includes('cantonese') || name.includes('粵') || name.includes('粤');
}

function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const zh = voices.filter((v) => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    return (lang.startsWith('zh') || lang.startsWith('cmn')) && !isCantonese(v);
  });
  if (zh.length === 0) return null;
  const score = (v: SpeechSynthesisVoice) => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    let s = 0;
    if (lang.includes('tw') || lang.includes('hant')) s += 10; // giọng Đài Loan trước
    if (v.localService) s += 1; // giọng trong máy chạy ổn định hơn
    if (/google|natural|online/i.test(v.name)) s += 2;
    return s;
  };
  return zh.sort((a, b) => score(b) - score(a))[0];
}

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    const now = synth.getVoices();
    if (now.length > 0) return resolve(now);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      synth.removeEventListener?.('voiceschanged', finish);
      resolve(synth.getVoices());
    };
    synth.addEventListener?.('voiceschanged', finish);
    setTimeout(finish, 1200);
  });
}

function getVoiceNow(): SpeechSynthesisVoice | null | undefined {
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return undefined; // chưa nạp xong
  cachedVoice = pickVoice(voices);
  return cachedVoice;
}

const LABEL = /([ABCDMF]|男|女|甲|乙)\s*[:：]/g;

function isBoundary(text: string, index: number) {
  if (index === 0) return true;
  return /[\s。！？!?，,；;]/.test(text[index - 1]);
}

type Part = { who: string | null; text: string };

// Tách đoạn hội thoại theo nhãn người nói như "A:", "B：", "男：", "女:", "M:", "F:".
function splitBySpeaker(text: string): Part[] {
  const parts: Part[] = [];
  let lastIndex = 0;
  let who: string | null = null;
  LABEL.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = LABEL.exec(text)) !== null) {
    if (!isBoundary(text, m.index)) continue;
    parts.push({ who, text: text.slice(lastIndex, m.index) });
    who = m[1];
    lastIndex = m.index + m[0].length;
  }
  parts.push({ who, text: text.slice(lastIndex) });
  return parts.filter((p) => p.text.trim());
}

// Bỏ nhãn người nói để máy không đọc ra thành chữ.
export function stripSpeakers(text: string) {
  return splitBySpeaker(text).map((p) => p.text.trim()).join('\n');
}

type Segment = { text: string; pitch: number };

// Tách thành từng câu ngắn: tránh lỗi Chrome tự dừng khi đọc câu dài,
// và đổi cao độ giọng theo người nói cho dễ phân biệt.
function toSegments(text: string): Segment[] {
  const speakerPitch: Record<string, number> = {};
  const pitches = [1, 1.25];
  const segments: Segment[] = [];
  for (const part of splitBySpeaker(text)) {
    let pitch = 1;
    const who = part.who;
    if (who === '女' || who === 'F') pitch = 1.2;
    else if (who === '男' || who === 'M') pitch = 0.9;
    else if (who) {
      if (!(who in speakerPitch)) speakerPitch[who] = pitches[Object.keys(speakerPitch).length % 2];
      pitch = speakerPitch[who];
    }
    const sentences = part.text.match(/[^。！？!?\n]+[。！？!?]*/g) || [];
    for (const s of sentences) {
      const t = s.trim();
      if (t) segments.push({ text: t, pitch });
    }
  }
  return segments;
}

let speakToken = 0;

export function stopSpeaking() {
  if (!isSupported()) return;
  speakToken++;
  window.speechSynthesis.cancel();
}

export function hasSpeech() {
  return isSupported();
}

/**
 * Đọc một từ, một câu hoặc cả đoạn hội thoại tiếng Trung.
 * Trả về false nếu trình duyệt không đọc được.
 */
export async function speakChinese(text: string, options: SpeakOptions = {}): Promise<boolean> {
  if (!text || !text.trim()) return false;
  if (!isSupported()) {
    alert('Trình duyệt này chưa hỗ trợ đọc tiếng Trung. Bạn hãy thử Chrome, Edge hoặc Safari bản mới nhé.');
    return false;
  }
  const synth = window.speechSynthesis;
  const token = ++speakToken;
  synth.cancel();

  // Gọi đọc ngay trong lúc bấm (Safari trên iPhone chặn nếu phải chờ).
  // Chỉ chờ khi trình duyệt chưa nạp xong danh sách giọng.
  let voice = getVoiceNow();
  if (voice === undefined) {
    cachedVoice = pickVoice(await loadVoices());
    voice = cachedVoice;
    if (token !== speakToken) return false;
  }
  if (!voice && !warnedNoVoice) {
    warnedNoVoice = true;
    console.warn('Không tìm thấy giọng đọc tiếng Trung trên máy này.');
  }

  const segments = toSegments(text);
  const rate = options.rate ?? 0.85;

  segments.forEach((seg, i) => {
    const u = new SpeechSynthesisUtterance(seg.text);
    u.lang = voice?.lang || 'zh-TW';
    if (voice) u.voice = voice;
    u.rate = rate;
    u.pitch = seg.pitch;
    if (i === segments.length - 1 && options.onEnd) {
      u.onend = () => token === speakToken && options.onEnd?.();
    }
    synth.speak(u);
  });

  // Một số bản Chrome/Safari bị kẹt ở trạng thái tạm dừng
  if (synth.paused) synth.resume();
  return true;
}

// Nạp sẵn danh sách giọng khi trang mở để lần bấm đầu tiên đọc ngay
if (isSupported()) {
  try {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', () => {
      cachedVoice = undefined;
    });
  } catch {
    /* bỏ qua */
  }
}
