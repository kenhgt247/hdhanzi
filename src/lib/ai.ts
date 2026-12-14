import { GoogleGenAI } from '@google/genai';

// Các tính năng AI tạm tắt: khóa AI không được để trong mã chạy trên trình duyệt,
// vì ai mở web cũng đọc được. Khi làm phần AI, gọi AI qua máy chủ (Cloudflare Worker)
// rồi mở lại ở đây.
export const AI_ENABLED = false;

export const AI_OFF_MESSAGE =
  'Tính năng AI đang tạm tắt và sẽ sớm mở lại. Bạn vẫn học các phần khác bình thường nhé.';

export class AiOffError extends Error {
  constructor() {
    super(AI_OFF_MESSAGE);
    this.name = 'AiOffError';
  }
}

export function getGemini(): GoogleGenAI {
  if (!AI_ENABLED) throw new AiOffError();
  // Chỗ này sẽ đổi sang gọi qua máy chủ khi mở lại AI.
  throw new AiOffError();
}

export function isAiOff(err: unknown) {
  return err instanceof AiOffError || (err as any)?.name === 'AiOffError';
}

/** Thông báo cho người học: nếu AI đang tắt thì nói rõ, còn lại dùng câu báo lỗi sẵn có. */
export function aiErrorMessage(err: unknown, fallback: string) {
  return isAiOff(err) ? AI_OFF_MESSAGE : fallback;
}
