import { motion } from 'motion/react';
import { Play, Video, X, Maximize2, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface YouTubePlayerProps {
  videoId: string;
  title: string;
  autoplay?: boolean;
  showControls?: boolean;
}

export function YouTubePlayer({ 
  videoId, 
  title,
  autoplay = false,
  showControls = true 
}: YouTubePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const embedUrl = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1${
    autoplay ? '&autoplay=1' : ''
  }${isMuted ? '&mute=1' : ''}`;

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`relative ${isFullscreen ? 'fixed inset-0 z-50 bg-black' : ''}`}
    >
      <Card className={`overflow-hidden shadow-2xl border-4 border-white ${isFullscreen ? 'm-4' : ''}`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Video className="w-6 h-6 text-white" />
            </motion.div>
            <h3 className="text-white font-bold">📹 Video Demonstrasi: {title}</h3>
          </div>
          
          <div className="flex items-center gap-2">
            {showControls && (
              <>
                <Button
                  onClick={() => setIsMuted(!isMuted)}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                  aria-label={isMuted ? 'Nyalakan suara' : 'Matikan suara'}
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </Button>
                <Button
                  onClick={handleFullscreen}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                  aria-label="Toggle fullscreen"
                >
                  {isFullscreen ? <X className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Video Container */}
        <div className="relative bg-black" style={{ paddingBottom: '56.25%' /* 16:9 aspect ratio */ }}>
          {!isPlaying ? (
            // Thumbnail with Play Button
            <div className="absolute inset-0">
              <img 
                src={thumbnailUrl} 
                alt={`Thumbnail video ${title}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handlePlay}
                  className="relative"
                  aria-label={`Play video ${title}`}
                >
                  {/* Pulsing ring */}
                  <motion.div
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.7, 0, 0.7]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity
                    }}
                    className="absolute inset-0 bg-white rounded-full"
                  />
                  
                  {/* Play button */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl">
                    <Play className="w-10 h-10 sm:w-12 sm:h-12 text-white ml-1" fill="white" />
                  </div>
                </motion.button>
              </div>
              
              {/* Visual indicator untuk anak tuna rungu */}
              <div className="absolute top-4 right-4 flex gap-2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full flex items-center gap-2 shadow-lg"
                >
                  <Video className="w-4 h-4" />
                  <span className="text-sm font-bold">Video Tutorial</span>
                </motion.div>
              </div>
            </div>
          ) : (
            // YouTube iframe
            <iframe
              className="absolute inset-0 w-full h-full"
              src={embedUrl}
              title={title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              aria-label={`Video demonstrasi ${title}`}
            />
          )}
        </div>

        {/* Tips untuk anak tuna rungu */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 border-t-4 border-purple-200"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-white text-lg">👁️</span>
            </div>
            <div className="flex-grow">
              <p className="text-sm text-gray-700 mb-2">
                <strong className="text-purple-700">💡 Tips Belajar:</strong>
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 flex-shrink-0">▸</span>
                  <span>Perhatikan gerakan tangan dengan seksama 👐</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-500 flex-shrink-0">▸</span>
                  <span>Ulangi video beberapa kali untuk belajar 🔄</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 flex-shrink-0">▸</span>
                  <span>Praktikkan gerakan di depan cermin 🪞</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Replay Button */}
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="p-4 bg-white border-t"
          >
            <Button
              onClick={() => setIsPlaying(false)}
              variant="outline"
              className="w-full border-2 border-purple-300 hover:bg-purple-50"
            >
              <Play className="w-4 h-4 mr-2" />
              Putar Ulang Video
            </Button>
          </motion.div>
        )}
      </Card>

      {/* Visual indicators saat fullscreen */}
      {isFullscreen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm"
        >
          Tekan ESC atau tombol ✕ untuk keluar fullscreen
        </motion.div>
      )}
    </motion.div>
  );
}

// Komponen placeholder saat video tidak tersedia
export function VideoPlaceholder({ itemName }: { itemName: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full"
    >
      <Card className="p-8 bg-gradient-to-br from-yellow-50 to-orange-50 border-4 border-yellow-200">
        <div className="text-center">
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-4"
          >
            <Video className="w-16 h-16 text-yellow-500 mx-auto" />
          </motion.div>
          
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            📹 Video Belum Tersedia
          </h3>
          
          <p className="text-gray-600 mb-4">
            Video demonstrasi untuk <strong>{itemName}</strong> sedang dalam proses pembuatan.
          </p>
          
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
            <span className="text-xl">👁️</span>
            <span>Gunakan gambar di atas sebagai panduan sementara</span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

// Komponen untuk menampilkan multiple video (playlist)
export function VideoPlaylist({ 
  videos 
}: { 
  videos: Array<{ id: string; title: string; videoId: string }> 
}) {
  const [selectedVideo, setSelectedVideo] = useState(videos[0]);

  return (
    <div className="space-y-4">
      {/* Main video player */}
      <YouTubePlayer 
        videoId={selectedVideo.videoId} 
        title={selectedVideo.title}
      />

      {/* Playlist */}
      {videos.length > 1 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {videos.map((video) => (
            <motion.button
              key={video.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedVideo(video)}
              className={`relative rounded-lg overflow-hidden border-2 transition-all ${
                selectedVideo.id === video.id
                  ? 'border-purple-500 ring-4 ring-purple-200'
                  : 'border-gray-200 hover:border-purple-300'
              }`}
            >
              <img
                src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
                alt={video.title}
                className="w-full aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2">
                <p className="text-white text-xs font-bold line-clamp-2">
                  {video.title}
                </p>
              </div>
              {selectedVideo.id === video.id && (
                <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-1 rounded text-xs font-bold">
                  ▶ Playing
                </div>
              )}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
