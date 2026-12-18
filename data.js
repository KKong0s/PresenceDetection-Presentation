// Concise verified dataset for 7-slide zero-scroll Apple Glass presentation (D4 Floor 1: E6-E8)

window.DECK_DATA = {
  slides: [
    { short: "ภาพรวม", title: "ความคืบหน้า: นับคนบันไดกล้องจริง D4 ชั้น 1" },
    { short: "E6 ตั้งต้น", title: "E6: ทดสอบระบบเดิมบนคลิปจริง (Dev 08:08)" },
    { short: "E7 คลิป+252แบบ", title: "E7: ลอง 252 แบบ + ตัวจับหัว (คลิป T1–T4)" },
    { short: "E8 Before/After", title: "E8: ต้นตอปัญหา & คลิปเทียบ Before / After" },
    { short: "หลักวางเส้น+ยืนยัน", title: "หลักวางเส้น 72 ตำแหน่ง & ยืนยัน T5–T8" },
    { short: "คลิป E8 & 10 จุดผิด", title: "คลิปวิธีที่ชนะ (T5–T8) & 10 เคสที่เหลือ" },
    { short: "สถานะ & แผนต่อ", title: "สรุปผล · ตอนนี้อยู่ยังไง · ทำอะไรต่อ" }
  ],

  e7Videos: {
    T1: { overlay: "real_d4/overlay_T1.mp4", review: "real_d4/review_T1.mp4", stat: "T1 เที่ยง · 0.727 → 0.882 (TP 56 · FP 2 · FN 13)" },
    T2: { overlay: "real_d4/overlay_T2.mp4", review: "real_d4/review_T2.mp4", stat: "T2 บ่าย · 0.791 → 0.857 (TP 45 · FP 6 · FN 9)" },
    T3: { overlay: "real_d4/overlay_T3.mp4", review: "real_d4/review_T3.mp4", stat: "T3 เช้า · 0.826 → 0.887 (TP 43 · FP 2 · FN 9)" },
    T4: { overlay: "real_d4/overlay_T4.mp4", review: "real_d4/review_T4.mp4", stat: "T4 เย็นมืด · 0.437 → 0.529 (TP 27 · FP 8 · FN 40)" }
  },

  compareVideos: {
    T5: {
      src: "media/compare_before_after_T5.mp4",
      stat: "T5 คนแน่น: เส้นเก่า F1 0.788 (พลาด 24) → เส้นเฉียง F1 0.957 (พลาด 6) · โมเดลเดิม 55 fps"
    },
    T4: {
      src: "media/compare_before_after_T4_dark.mp4",
      stat: "T4 เย็นมืด: เส้นเก่า F1 0.437 → เส้นเฉียง F1 0.954 (ขึ้น 32/34, ลง 31/33) · ไม่ปรับแสง ไม่ใช้ตัวจับหัว"
    }
  },

  placementSweep: [
    { pos: 0.0, label: "0.0 ตีนบันได", fn: 119, fp: 7 },
    { pos: 0.4, label: "0.4", fn: 70, fp: 2 },
    { pos: 0.8, label: "0.8", fn: 22, fp: 8 },
    { pos: 1.0, label: "1.0 เส้นเจ้าของ", fn: 21, fp: 16, sweet: true },
    { pos: 1.2, label: "1.2", fn: 26, fp: 20 },
    { pos: 1.6, label: "1.6 โถง", fn: 36, fp: 44 }
  ],

  confirmCI: [
    { code: "A", f1: 0.788, lo: 0.720, hi: 0.852, color: "#c82829" },
    { code: "C", f1: 0.882, lo: 0.833, hi: 0.929, color: "#b45309" },
    { code: "B", f1: 0.957, lo: 0.921, hi: 0.986, color: "#15803d", hiRow: true },
    { code: "D", f1: 0.966, lo: 0.936, hi: 0.991, color: "#0071e3" }
  ],

  e8Videos: {
    T5: { overlay: "media/overlay_E8_T5.mp4", review: "real_d4/review_T5.mp4", stat: "T5 (11:53) · ขึ้น 11/15 ลง 41/42 · TP 51 · FP 1 · FN 6 · F1 0.936" },
    T6: { overlay: "media/overlay_E8_T6.mp4", review: "real_d4/review_T6.mp4", stat: "T6 (17:23) · ลง 31/32 · TP 31 · FP 0 · FN 1 · F1 0.984" },
    T7: { overlay: "media/overlay_E8_T7.mp4", review: "real_d4/review_T7.mp4", stat: "T7 (18:09 มืด) · ลง 2/4 · ประตูม้วนปิดครึ่ง · TP 2 · FP 0 · FN 2" },
    T8: { overlay: "media/overlay_E8_T8.mp4", review: "real_d4/review_T8.mp4", stat: "T8 (07:52 เช้า) · ขึ้น 27/27 · TP 27 · FP 0 · FN 0 · F1 1.000 (100%)" }
  }
};
