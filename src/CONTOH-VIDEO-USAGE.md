# 🎬 Contoh Implementasi Video YouTube

## Cara Menggunakan Komponen yang Sudah Dibuat

### 1. Update Halaman Belajar

Pada file `/components/pages/belajar.tsx`, tambahkan di bagian learning mode (sekitar line 269-362):

```typescript
// Di bagian Learning Mode
{(() => {
  const currentItem = selectedModuleData.items[currentLearningIndex];
  const imagePath = getImageForItem(selectedModule!, currentItem.id);
  const videoId = getVideoForItem(selectedModule!, currentItem.id); // TAMBAHKAN INI
  
  return (
    <>
      {/* TAMBAHKAN VIDEO SECTION */}
      {videoId && (
        <div className="mb-6 w-full">
          <YouTubePlayer
            videoId={videoId}
            title={currentItem.name}
          />
        </div>
      )}

      {/* Placeholder jika video belum ada */}
      {!videoId && (
        <div className="mb-6 w-full">
          <VideoPlaceholder itemName={currentItem.name} />
        </div>
      )}

      {/* Gambar section (tetap ada sebagai referensi) */}
      <div className="flex flex-col items-center justify-center mb-6">
        {imagePath ? (
          // ... kode gambar yang sudah ada
        ) : (
          // ... fallback gambar
        )}
      </div>
      
      {/* ... sisa kode */}
    </>
  );
})()}
```

### 2. Contoh Pengisian Data Video

Edit file `/data/learning-videos.ts`:

#### Contoh Real - Huruf A-Z
```typescript
export const learningVideos = {
  huruf: {
    // Contoh menggunakan video dari channel "Bahasa Isyarat Indonesia"
    'A': 'dQw4w9WgXcQ', // Ganti dengan ID video sebenarnya
    'B': 'xyz123abc45',
    'C': 'abc789def12',
    // ... isi untuk semua huruf
  },
  
  // ... untuk modul lain
};
```

#### Contoh Test dengan Video Public
```typescript
export const learningVideos = {
  huruf: {
    // Untuk testing, bisa pakai video public dulu
    'A': 'jNQXAC9IVRw', // Video "Me at the zoo" (video YouTube pertama)
    'B': 'kJQP7kiw5Fk', // Video "Luis Fonsi - Despacito"
    // Nanti diganti dengan video bahasa isyarat yang sebenarnya
  },
};
```

### 3. Implementasi Manual di Halaman Belajar

Jika ingin langsung edit file belajar.tsx, copy paste code ini menggantikan bagian line 274-362:

```typescript
{(() => {
  const currentItem = selectedModuleData.items[currentLearningIndex];
  const imagePath = getImageForItem(selectedModule!, currentItem.id);
  const videoId = getVideoForItem(selectedModule!, currentItem.id);
  
  return (
    <>
      {/* VIDEO PLAYER SECTION */}
      {videoId ? (
        <div className="mb-6 w-full">
          <YouTubePlayer
            videoId={videoId}
            title={currentItem.name}
          />
        </div>
      ) : (
        <div className="mb-6 w-full">
          <VideoPlaceholder itemName={currentItem.name} />
        </div>
      )}

      {/* IMAGE REFERENCE SECTION */}
      <div className="flex flex-col items-center justify-center mb-6">
        {imagePath ? (
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="mb-4"
          >
            <div className="relative p-4 bg-white rounded-2xl shadow-2xl border-4 border-white">
              <ImageWithFallback
                src={imagePath}
                alt={`Bahasa isyarat untuk ${currentItem.name}`}
                className="w-64 h-64 sm:w-80 sm:h-80 object-contain rounded-xl"
              />
              <div className={`absolute -top-3 -right-3 px-4 py-2 rounded-full bg-gradient-to-r ${selectedModuleData.color} text-white shadow-lg`}>
                <span className="text-xl">
                  {'letter' in currentItem && currentItem.letter}
                  {'number' in currentItem && currentItem.number}
                  {'word' in currentItem && '✋'}
                </span>
              </div>
            </div>
          </motion.div>
        ) : !videoId && (
          <div className="mb-4">
            {'letter' in currentItem && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="relative"
              >
                <div className={`bg-gradient-to-br ${selectedModuleData.color} bg-clip-text text-transparent text-[160px] leading-none`}>
                  {currentItem.letter}
                </div>
                <div className="mt-4 p-3 bg-yellow-50 border-2 border-yellow-200 rounded-lg flex items-center gap-2 justify-center">
                  <ImageIcon className="w-4 h-4 text-yellow-600" />
                  <p className="text-sm text-yellow-700">Gambar belum tersedia</p>
                </div>
              </motion.div>
            )}
            {'number' in currentItem && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="relative"
              >
                <div className={`bg-gradient-to-br ${selectedModuleData.color} bg-clip-text text-transparent text-[160px] leading-none`}>
                  {currentItem.number}
                </div>
                <div className="mt-4 p-3 bg-yellow-50 border-2 border-yellow-200 rounded-lg flex items-center gap-2 justify-center">
                  <ImageIcon className="w-4 h-4 text-yellow-600" />
                  <p className="text-sm text-yellow-700">Gambar belum tersedia</p>
                </div>
              </motion.div>
            )}
            {'word' in currentItem && (
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                <HandHeart className="w-32 h-32 mx-auto text-purple-600" aria-hidden="true" />
                <div className="mt-4 p-3 bg-yellow-50 border-2 border-yellow-200 rounded-lg flex items-center gap-2 justify-center">
                  <ImageIcon className="w-4 h-4 text-yellow-600" />
                  <p className="text-sm text-yellow-700">Gambar belum tersedia</p>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* TITLE & DESCRIPTION */}
      <h2 className="text-gray-800 mb-2">
        ⭐ {currentItem.name} ⭐
      </h2>
      <p className="text-gray-700">
        Pelajari gerakan isyarat untuk{' '}
        {'letter' in currentItem && 'huruf'}
        {'number' in currentItem && 'angka'}
        {'word' in currentItem && 'kata'}{' '}
        ini dengan baik ya! 🎉
      </p>
    </>
  );
})()}
```

## 4. Testing Step-by-Step

### Test 1: Dengan Video
1. Edit `/data/learning-videos.ts`
2. Tambahkan video ID untuk huruf 'A':
   ```typescript
   'A': 'jNQXAC9IVRw'
   ```
3. Buka aplikasi
4. Pilih modul "Belajar Huruf"
5. Klik huruf "A"
6. **Expected**: Video player muncul di atas gambar

### Test 2: Tanpa Video
1. Jangan isi video ID (kosongkan atau '')
2. Klik huruf yang tidak ada video
3. **Expected**: Placeholder "Video belum tersedia" muncul

### Test 3: Kontrol Video
1. Klik tombol Play
2. **Expected**: Video mulai play
3. Klik tombol Mute
4. **Expected**: Video muted
5. Klik Fullscreen
6. **Expected**: Video fullscreen

## 5. Quick Start (Copy-Paste Ready)

Untuk langsung mencoba, copy-paste ini ke `/data/learning-videos.ts`:

```typescript
export const learningVideos: Record<string, Record<string, string>> = {
  huruf: {
    // Test dengan video public (ganti nanti)
    'A': 'jNQXAC9IVRw', // Me at the zoo
    'B': '',
    'C': '',
    // ... sisanya kosong dulu
  },
  
  angka: {
    '1': 'kJQP7kiw5Fk', // Despacito (untuk test)
    '2': '',
    // ... sisanya kosong
  },
  
  sapaan: {
    'halo': '',
    'selamat-pagi': '',
    'terima-kasih': '',
    'permisi': '',
    'sampai-jumpa': '',
  },
  
  'kata-sehari': {
    'makan': '',
    'minum': '',
    'rumah': '',
    'sekolah': '',
    'teman': '',
    'keluarga': '',
    'belajar': '',
    'bermain': '',
    'tidur': '',
    'bangun': '',
  },
};

export function getVideoForItem(moduleId: string, itemId: string): string | null {
  const videoId = learningVideos[moduleId]?.[itemId];
  return videoId || null;
}
```

## 6. Struktur Lengkap Setelah Implementasi

```
Halaman Belajar (saat klik item):
┌─────────────────────────────────┐
│  📹 VIDEO DEMONSTRASI           │
│  ┌───────────────────────────┐  │
│  │                           │  │
│  │   YouTube Video Player    │  │
│  │   (Thumbnail + Play btn)  │  │
│  │                           │  │
│  └───────────────────────────┘  │
│  💡 Tips: Perhatikan gerakan... │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│  🖼️ GAMBAR REFERENSI            │
│  (Jika tersedia)                │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│  ⭐ Huruf A ⭐                   │
│  Pelajari gerakan isyarat...    │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│  [⬅️ Sebelumnya] [Selanjutnya ➡️]│
└─────────────────────────────────┘
```

## 7. Prioritas Pengisian Video

Rekomendasi urutan pengisian video:

1. **Huruf A-Z** (26 video) - PRIORITAS TINGGI
   - Paling sering digunakan
   - Dasar pembelajaran

2. **Angka 1-10** (10 video) - PRIORITAS TINGGI
   - Sering digunakan sehari-hari

3. **Sapaan** (5 video) - PRIORITAS SEDANG
   - Penting untuk komunikasi dasar

4. **Kata Sehari-hari** (10 video) - PRIORITAS SEDANG
   - Memperkaya vocabulary

**Total: 51 video**

## 8. Troubleshooting

### Video tidak muncul
```
Kemungkinan penyebab:
1. Video ID salah
2. Video di-private
3. Embed disabled oleh owner
4. Typo di file learning-videos.ts

Solusi:
- Cek video ID (11 karakter)
- Test dengan video public
- Cek console browser untuk error
```

### Thumbnail tidak loading
```
Normal behavior - kadang YouTube lambat
Refresh halaman atau tunggu beberapa detik
```

### Video play tapi error
```
Video mungkin restricted di region tertentu
atau embed disabled
Ganti dengan video lain
```

---

**Note**: Komponen sudah 100% siap digunakan. Tinggal isi Video ID di `/data/learning-videos.ts`! 🚀
