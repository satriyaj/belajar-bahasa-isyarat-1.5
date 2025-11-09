import { motion } from 'motion/react';
import { 
  Hand, 
  Eye, 
  Smile, 
  Heart, 
  Star, 
  Sparkles, 
  ThumbsUp, 
  Award,
  Trophy,
  Crown,
  Zap,
  Target,
  Gift,
  Rocket,
  Sun,
  Moon,
  Coffee,
  Book,
  Music,
  Camera,
  Home,
  School,
  Users,
  Baby,
  type LucideIcon
} from 'lucide-react';

// Interactive icon dengan animasi untuk anak-anak
export function AnimatedIcon({ 
  icon: Icon, 
  size = 'md',
  color = 'purple',
  animation = 'bounce'
}: {
  icon: LucideIcon;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'purple' | 'pink' | 'blue' | 'green' | 'orange' | 'yellow';
  animation?: 'bounce' | 'spin' | 'pulse' | 'shake' | 'wave';
}) {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const colors = {
    purple: 'text-purple-500',
    pink: 'text-pink-500',
    blue: 'text-blue-500',
    green: 'text-green-500',
    orange: 'text-orange-500',
    yellow: 'text-yellow-500'
  };

  const animations = {
    bounce: {
      y: [0, -10, 0],
      transition: { duration: 1, repeat: Infinity }
    },
    spin: {
      rotate: [0, 360],
      transition: { duration: 2, repeat: Infinity, ease: 'linear' }
    },
    pulse: {
      scale: [1, 1.2, 1],
      transition: { duration: 1, repeat: Infinity }
    },
    shake: {
      rotate: [0, 10, -10, 0],
      transition: { duration: 0.5, repeat: Infinity }
    },
    wave: {
      rotate: [0, 20, -20, 0],
      y: [0, -5, 0],
      transition: { duration: 2, repeat: Infinity }
    }
  };

  return (
    <motion.div
      animate={animations[animation]}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
    >
      <Icon className={`${sizes[size]} ${colors[color]}`} aria-hidden="true" />
    </motion.div>
  );
}

// Ikon dengan feedback visual untuk interaksi
export function InteractiveHandSign({
  letter,
  onClick,
  isActive = false
}: {
  letter: string;
  onClick?: () => void;
  isActive?: boolean;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative p-6 rounded-2xl transition-all ${
        isActive 
          ? 'bg-gradient-to-br from-purple-500 to-pink-500 shadow-2xl' 
          : 'bg-gradient-to-br from-purple-100 to-pink-100 hover:shadow-xl'
      }`}
    >
      {/* Pulsing ring saat active */}
      {isActive && (
        <motion.div
          animate={{
            scale: [1, 1.5],
            opacity: [0.5, 0]
          }}
          transition={{
            duration: 1,
            repeat: Infinity
          }}
          className="absolute inset-0 rounded-2xl bg-purple-400"
        />
      )}

      {/* Hand icon dengan animasi */}
      <motion.div
        animate={isActive ? {
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1]
        } : {}}
        transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
        className="relative"
      >
        <Hand className={`w-12 h-12 ${isActive ? 'text-white' : 'text-purple-600'}`} />
      </motion.div>

      {/* Letter display */}
      <motion.div
        animate={isActive ? { y: [0, -5, 0] } : {}}
        transition={{ duration: 1, repeat: isActive ? Infinity : 0 }}
        className={`mt-2 text-2xl font-bold ${isActive ? 'text-white' : 'text-purple-800'}`}
      >
        {letter}
      </motion.div>

      {/* Sparkles saat hover */}
      {isActive && (
        <>
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scale: [0, 1, 0],
                rotate: [0, 180],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2
              }}
              className="absolute"
              style={{
                left: `${20 + i * 20}%`,
                top: `${10 + (i % 2) * 70}%`
              }}
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
            </motion.div>
          ))}
        </>
      )}
    </motion.button>
  );
}

// Emotion icons untuk feedback visual (menggantikan sound)
export function EmotionFeedback({ 
  emotion, 
  size = 'md' 
}: {
  emotion: 'happy' | 'excited' | 'love' | 'star' | 'trophy' | 'thumbsup' | 'gift';
  size?: 'sm' | 'md' | 'lg';
}) {
  const emotions = {
    happy: { icon: Smile, color: 'from-yellow-400 to-orange-500', emoji: '😊' },
    excited: { icon: Zap, color: 'from-purple-400 to-pink-500', emoji: '🎉' },
    love: { icon: Heart, color: 'from-pink-400 to-rose-500', emoji: '❤️' },
    star: { icon: Star, color: 'from-yellow-400 to-amber-500', emoji: '⭐' },
    trophy: { icon: Trophy, color: 'from-orange-400 to-yellow-500', emoji: '🏆' },
    thumbsup: { icon: ThumbsUp, color: 'from-blue-400 to-cyan-500', emoji: '👍' },
    gift: { icon: Gift, color: 'from-purple-500 to-pink-500', emoji: '🎁' }
  };

  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32'
  };

  const selected = emotions[emotion];
  const Icon = selected.icon;

  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ 
        scale: 1, 
        rotate: 0,
      }}
      className="relative inline-block"
    >
      {/* Pulsing background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity
        }}
        className={`absolute inset-0 bg-gradient-to-br ${selected.color} rounded-full blur-xl`}
      />

      {/* Main icon circle */}
      <motion.div
        animate={{
          rotate: [0, 5, -5, 0],
          y: [0, -5, 0]
        }}
        transition={{
          duration: 1,
          repeat: Infinity
        }}
        className={`relative ${sizes[size]} rounded-full bg-gradient-to-br ${selected.color} flex items-center justify-center shadow-2xl`}
      >
        <Icon className="w-3/5 h-3/5 text-white" />
      </motion.div>

      {/* Sparkles around */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.2
          }}
          className="absolute"
          style={{
            left: `${50 + 60 * Math.cos((i * 60 * Math.PI) / 180)}%`,
            top: `${50 + 60 * Math.sin((i * 60 * Math.PI) / 180)}%`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <Sparkles className="w-3 h-3 text-yellow-300" />
        </motion.div>
      ))}

      {/* Emoji */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 0.8,
          repeat: Infinity
        }}
        className="absolute -bottom-2 -right-2 text-2xl"
      >
        {selected.emoji}
      </motion.div>
    </motion.div>
  );
}

// Visual progress indicator dengan ikon
export function VisualProgressIcon({ 
  progress, 
  total,
  icon: Icon = Target
}: {
  progress: number;
  total: number;
  icon?: LucideIcon;
}) {
  const percentage = (progress / total) * 100;

  return (
    <div className="relative inline-block">
      {/* Circular progress background */}
      <svg className="w-24 h-24 transform -rotate-90">
        <circle
          cx="48"
          cy="48"
          r="40"
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-gray-200"
        />
        <motion.circle
          cx="48"
          cy="48"
          r="40"
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-purple-500"
          strokeDasharray={`${2 * Math.PI * 40}`}
          initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
          animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - percentage / 100) }}
          transition={{ duration: 1, ease: 'easeOut' }}
          strokeLinecap="round"
        />
      </svg>

      {/* Icon in center */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          rotate: percentage === 100 ? [0, 360] : 0
        }}
        transition={{
          scale: { duration: 2, repeat: Infinity },
          rotate: { duration: 1 }
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <Icon className={`w-10 h-10 ${percentage === 100 ? 'text-green-500' : 'text-purple-500'}`} />
      </motion.div>

      {/* Progress text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-sm font-bold text-purple-600"
      >
        {progress}/{total}
      </motion.div>

      {/* Celebration when complete */}
      {percentage === 100 && (
        <>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, x: 0, y: 0 }}
              animate={{
                scale: [0, 1, 0],
                x: Math.cos((i * 45 * Math.PI) / 180) * 40,
                y: Math.sin((i * 45 * Math.PI) / 180) * 40
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.1
              }}
              className="absolute top-1/2 left-1/2"
            >
              <Star className="w-3 h-3 text-yellow-400" />
            </motion.div>
          ))}
        </>
      )}
    </div>
  );
}

// Category icons dengan visual yang menarik
export const categoryIcons = {
  huruf: { icon: Hand, color: 'from-pink-400 to-rose-500', bgColor: 'from-pink-100 to-rose-100' },
  angka: { icon: Target, color: 'from-blue-400 to-cyan-500', bgColor: 'from-blue-100 to-cyan-100' },
  sapaan: { icon: Smile, color: 'from-purple-400 to-indigo-500', bgColor: 'from-purple-100 to-indigo-100' },
  'kata-sehari': { icon: Sun, color: 'from-orange-400 to-yellow-500', bgColor: 'from-orange-100 to-yellow-100' },
  keluarga: { icon: Users, color: 'from-green-400 to-emerald-500', bgColor: 'from-green-100 to-emerald-100' },
  aktivitas: { icon: Rocket, color: 'from-purple-500 to-pink-500', bgColor: 'from-purple-100 to-pink-100' }
};

// Word category icon representations (visual symbols)
export const wordIcons: Record<string, LucideIcon> = {
  makan: Coffee,
  minum: Coffee,
  rumah: Home,
  sekolah: School,
  teman: Users,
  keluarga: Users,
  belajar: Book,
  bermain: Gift,
  tidur: Moon,
  bangun: Sun,
  musik: Music,
  foto: Camera,
  bayi: Baby
};
