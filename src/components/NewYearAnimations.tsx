'use client';

import { useEffect, useState } from 'react';
import { Box, keyframes } from '@mui/material';
import { fireworkColors } from '@/theme/theme';

// Animation: Feux d'artifice qui explosent
const fireworkBurst = keyframes`
  0% {
    transform: translateY(0) scale(0);
    opacity: 1;
  }
  50% {
    transform: translateY(-300px) scale(1);
    opacity: 1;
  }
  100% {
    transform: translateY(-400px) scale(0.5);
    opacity: 0;
  }
`;

// Animation: Étincelles qui scintillent
const sparkle = keyframes`
  0%, 100% {
    opacity: 0;
    transform: scale(0);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
`;

// Animation: Confettis qui tombent
const confettiFall = keyframes`
  0% {
    transform: translateY(-10vh) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(110vh) rotate(720deg);
    opacity: 0;
  }
`;

// Animation: Shimmer champagne (effet de brillance)
const champagneShimmer = keyframes`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
`;

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  type: 'firework' | 'sparkle' | 'confetti';
  delay: number;
  duration: number;
}

/**
 * NewYearAnimations - Composant d'animations festives Saint-Sylvestre
 *
 * Remplace Snowflakes.tsx avec des animations de Nouvel An :
 * - Feux d'artifice explosifs
 * - Étincelles scintillantes
 * - Confettis tombants
 * - Effet shimmer champagne
 *
 * Optimisé pour la performance avec CSS transforms et nombre limité de particules
 */
export function NewYearAnimations() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const colors = Object.values(fireworkColors);
    const newParticles: Particle[] = [];

    // Créer 12 feux d'artifice
    for (let i = 0; i < 12; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100, // Position horizontale aléatoire (%)
        y: 100, // Démarre du bas
        color: colors[Math.floor(Math.random() * colors.length)],
        type: 'firework',
        delay: Math.random() * 5, // Délai aléatoire jusqu'à 5s
        duration: 2 + Math.random() * 2, // Durée 2-4s
      });
    }

    // Créer 15 étincelles
    for (let i = 12; i < 27; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: fireworkColors.sparkle,
        type: 'sparkle',
        delay: Math.random() * 3,
        duration: 1 + Math.random(),
      });
    }

    // Créer 20 confettis
    for (let i = 27; i < 47; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: -10,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: 'confetti',
        delay: Math.random() * 10,
        duration: 5 + Math.random() * 3, // Durée 5-8s
      });
    }

    setParticles(newParticles);
  }, []);

  return (
    <>
      {/* Conteneur des particules */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 1,
          overflow: 'hidden',
        }}
      >
        {particles.map((particle) => (
          <Box
            key={particle.id}
            sx={{
              position: 'absolute',
              left: `${particle.x}%`,
              top: particle.type === 'firework' ? 'auto' : `${particle.y}%`,
              bottom: particle.type === 'firework' ? 0 : 'auto',
              width: particle.type === 'confetti' ? 8 : particle.type === 'sparkle' ? 4 : 6,
              height: particle.type === 'confetti' ? 8 : particle.type === 'sparkle' ? 4 : 6,
              backgroundColor: particle.color,
              borderRadius: particle.type === 'sparkle' ? '50%' : particle.type === 'confetti' ? '2px' : '50%',
              boxShadow: `0 0 ${particle.type === 'sparkle' ? 8 : 4}px ${particle.color}`,
              animation:
                particle.type === 'firework'
                  ? `${fireworkBurst} ${particle.duration}s ease-out ${particle.delay}s infinite`
                  : particle.type === 'sparkle'
                  ? `${sparkle} ${particle.duration}s ease-in-out ${particle.delay}s infinite`
                  : `${confettiFall} ${particle.duration}s linear ${particle.delay}s infinite`,
              opacity: 0.7,
            }}
          />
        ))}
      </Box>

      {/* Effet shimmer champagne sur les bords */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '4px',
          background: `linear-gradient(90deg, transparent, ${fireworkColors.sparkle}, transparent)`,
          animation: `${champagneShimmer} 3s ease-in-out infinite`,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '4px',
          background: `linear-gradient(90deg, transparent, ${fireworkColors.sparkle}, transparent)`,
          animation: `${champagneShimmer} 3s ease-in-out 1.5s infinite`,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
    </>
  );
}

/**
 * CelebrationFireworks - Composant pour feux d'artifice de célébration
 *
 * Utilisé pour les moments spéciaux (tirage au sort terminé, etc.)
 * Plus intense que l'animation de fond
 */
export function CelebrationFireworks({ duration = 5000 }: { duration?: number }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!show) return null;

  const colors = Object.values(fireworkColors);
  const burstParticles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: 30 + Math.random() * 40, // Concentré au centre
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: Math.random() * 2,
  }));

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999,
        overflow: 'hidden',
      }}
    >
      {burstParticles.map((particle) => (
        <Box
          key={particle.id}
          sx={{
            position: 'absolute',
            left: `${particle.x}%`,
            bottom: 0,
            width: 10,
            height: 10,
            backgroundColor: particle.color,
            borderRadius: '50%',
            boxShadow: `0 0 12px ${particle.color}`,
            animation: `${fireworkBurst} 2s ease-out ${particle.delay}s`,
            opacity: 0,
          }}
        />
      ))}
    </Box>
  );
}
