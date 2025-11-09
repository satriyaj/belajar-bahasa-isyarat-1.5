import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { Sparkles, Star, Heart, Trophy, CheckCircle2, Award, Zap, Crown } from 'lucide-react';

interface Confetti {
  id: number;
  x: number;
  y: number;
  color: string;
  rotation: number;
  icon: any;
}

interface VisualFeedbackProps {
  show: boolean;
  type?: 'success' | 'celebration' | 'milestone' | 'perfect';
  message?: string;
}

export function VisualFeedback({ show, type = 'success', message }: VisualFeedbackProps) {
  const [confetti, setConfetti] = useState<Confetti[]>([]);

  useEffect(() => {
    if (show) {
      const icons = [Star, Heart, Sparkles, Trophy, CheckCircle2, Award, Zap, Crown];
      const colors = ['#FF6B9D', '#C084FC', '#60A5FA', '#34D399', '#FBBF24', '#F87171', '#A78BFA', '#FB923C'];
      
      const newConfetti: Confetti[] = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * -100,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        icon: icons[Math.floor(Math.random() * icons.length)],
      }));
      
      setConfetti(newConfetti);
      
      // Clear confetti after animation
      setTimeout(() => setConfetti([]), 3000);
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Confetti */}
          {confetti.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ x: `${item.x}vw`, y: '-10vh', rotate: item.rotation, opacity: 1 }}
                animate={{
                  y: '110vh',
                  rotate: item.rotation + 360,
                  opacity: 0,
                }}
                transition={{
                  duration: 2 + Math.random() * 1,
                  ease: 'linear',
                }}
                className="fixed z-50 pointer-events-none"
                style={{ left: 0, top: 0 }}
              >
                <Icon
                  className="w-6 h-6"
                  style={{ color: item.color }}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}

          {/* Main Feedback Modal */}
          <motion.div
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, rotate: 180, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="relative">
              {/* Pulsing rings */}
              <motion.div
                animate={{
                  scale: [1, 1.5, 1.5],
                  opacity: [0.5, 0, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className={`absolute inset-0 rounded-full ${
                  type === 'success' ? 'bg-green-400' :
                  type === 'celebration' ? 'bg-purple-400' :
                  type === 'milestone' ? 'bg-yellow-400' :
                  'bg-pink-400'
                }`}
              />

              {/* Main circle */}
              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                }}
                className={`relative w-32 h-32 rounded-full flex items-center justify-center shadow-2xl ${
                  type === 'success' ? 'bg-gradient-to-br from-green-400 to-emerald-500' :
                  type === 'celebration' ? 'bg-gradient-to-br from-purple-400 to-pink-500' :
                  type === 'milestone' ? 'bg-gradient-to-br from-yellow-400 to-orange-500' :
                  'bg-gradient-to-br from-pink-400 to-rose-500'
                }`}
              >
                {type === 'success' && <CheckCircle2 className="w-16 h-16 text-white" />}
                {type === 'celebration' && <Trophy className="w-16 h-16 text-white" />}
                {type === 'milestone' && <Crown className="w-16 h-16 text-white" />}
                {type === 'perfect' && <Award className="w-16 h-16 text-white" />}

                {/* Sparkles around */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [0, 1, 0],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                    className="absolute"
                    style={{
                      left: `${50 + 50 * Math.cos((i * 60 * Math.PI) / 180)}%`,
                      top: `${50 + 50 * Math.sin((i * 60 * Math.PI) / 180)}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                  </motion.div>
                ))}
              </motion.div>

              {/* Message */}
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
                >
                  <div className="bg-white px-6 py-3 rounded-full shadow-xl border-4 border-white">
                    <p className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {message}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// Floating particles component
export function FloatingParticles() {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    icon: [Star, Heart, Sparkles][i % 3],
    delay: i * 0.2,
    duration: 3 + (i % 3),
    x: (i * 7) % 100,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => {
        const Icon = particle.icon;
        return (
          <motion.div
            key={particle.id}
            initial={{ y: '100vh', opacity: 0 }}
            animate={{
              y: '-10vh',
              opacity: [0, 0.6, 0],
              x: [`${particle.x}vw`, `${particle.x + 10}vw`, `${particle.x}vw`],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'linear',
            }}
            className="absolute"
          >
            <Icon className="w-4 h-4 text-purple-300" aria-hidden="true" />
          </motion.div>
        );
      })}
    </div>
  );
}

// Haptic button feedback
export function HapticButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
  size = 'md',
  disabled = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    if (disabled) return;
    setClicked(true);
    setTimeout(() => setClicked(false), 300);
    onClick?.();
  };

  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600',
    success: 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600',
    warning: 'bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600',
    danger: 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600',
    purple: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      animate={clicked ? { scale: [1, 0.9, 1.1, 1] } : {}}
      className={`${variants[variant]} ${sizes[size]} text-white rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all relative overflow-hidden ${className}`}
      onClick={handleClick}
      disabled={disabled}
    >
      {clicked && (
        <motion.div
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 3, opacity: 0 }}
          className="absolute inset-0 bg-white rounded-xl"
        />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

// Visual sound wave (untuk anak tuna rungu sebagai pengganti audio feedback)
export function VisualSoundWave({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ height: 4 }}
              animate={{
                height: [4, 20, 4],
              }}
              exit={{ height: 4 }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                delay: i * 0.1,
              }}
              className="w-1 bg-gradient-to-t from-purple-500 to-pink-500 rounded-full"
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
