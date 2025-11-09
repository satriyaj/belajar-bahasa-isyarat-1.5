// File ini berisi URL video YouTube untuk demonstrasi bahasa isyarat
// Untuk menambahkan video:
// 1. Upload video ke YouTube atau gunakan video yang sudah ada
// 2. Copy ID video dari URL (contoh: https://www.youtube.com/watch?v=VIDEO_ID)
// 3. Paste VIDEO_ID di bawah ini

export const learningVideos: Record<string, Record<string, string>> = {
  // Video untuk Huruf A-Z
  // Format: 'HURUF': 'YOUTUBE_VIDEO_ID'
  huruf: {
    // Contoh URL YouTube: https://www.youtube.com/watch?v=dQw4w9WgXcQ
    // Maka isi dengan: 'A': 'dQw4w9WgXcQ',
    // CONTOH VIDEO UNTUK TESTING (ganti dengan video bahasa isyarat yang sebenarnya)
    A: "jNQXAC9IVRw", // Video untuk testing - Me at the zoo
    B: "kJQP7kiw5Fk", // Video untuk testing - Despacito
    C: "TlKQArRSVes?si=ACLrxC8uM1EcBuAY",
    D: "TlKQArRSVes?si=ACLrxC8uM1EcBuAY",
    E: "",
    F: "",
    G: "",
    H: "",
    I: "",
    J: "",
    K: "",
    L: "",
    M: "",
    N: "",
    O: "",
    P: "",
    Q: "",
    R: "",
    S: "",
    T: "",
    U: "",
    V: "",
    W: "",
    X: "",
    Y: "",
    Z: "",
  },

  // Video untuk Angka 1-10
  angka: {
    "1": "",
    "2": "",
    "3": "",
    "4": "",
    "5": "",
    "6": "",
    "7": "",
    "8": "",
    "9": "",
    "10": "",
  },

  // Video untuk Sapaan
  sapaan: {
    halo: "",
    "selamat-pagi": "",
    "terima-kasih": "",
    permisi: "",
    "sampai-jumpa": "",
  },

  // Video untuk Kata Sehari-hari
  "kata-sehari": {
    makan: "",
    minum: "",
    rumah: "",
    sekolah: "",
    teman: "",
    keluarga: "",
    belajar: "",
    bermain: "",
    tidur: "",
    bangun: "",
  },
};

// Fungsi helper untuk mendapatkan video ID
export function getVideoForItem(
  moduleId: string,
  itemId: string
): string | null {
  const videoId = learningVideos[moduleId]?.[itemId];
  return videoId || null;
}

// Fungsi untuk mendapatkan embed URL YouTube
export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1`;
}

// Fungsi untuk mendapatkan thumbnail YouTube
export function getYouTubeThumbnail(
  videoId: string,
  quality: "default" | "hq" | "mq" | "sd" | "maxres" = "hq"
): string {
  const qualityMap = {
    default: "default",
    mq: "mqdefault",
    hq: "hqdefault",
    sd: "sddefault",
    maxres: "maxresdefault",
  };
  return `https://img.youtube.com/vi/${videoId}/${qualityMap[quality]}.jpg`;
}
