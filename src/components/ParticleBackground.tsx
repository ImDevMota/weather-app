import { WeatherCondition } from '../types/weather';

interface ParticleBackgroundProps {
  condition: WeatherCondition;
}

const ParticleBackground = ({ condition }: ParticleBackgroundProps) => {
  const getParticles = () => {
    const particleCount = 50;
    const particles = [];
    
    for (let i = 0; i < particleCount; i++) {
      const size = Math.random() * 4 + 1;
      const duration = Math.random() * 10 + 15;
      const delay = Math.random() * 5;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      
      let particleColor = 'hsla(220, 80%, 60%, 0.3)';
      let animationType = 'float';
      
      switch (condition) {
        case 'sunny':
          particleColor = 'hsla(50, 100%, 60%, 0.4)';
          animationType = 'sparkle';
          break;
        case 'rainy':
          particleColor = 'hsla(200, 80%, 60%, 0.5)';
          animationType = 'rain';
          break;
        case 'stormy':
          particleColor = 'hsla(280, 80%, 65%, 0.6)';
          animationType = 'lightning';
          break;
        case 'snowy':
          particleColor = 'hsla(200, 50%, 80%, 0.7)';
          animationType = 'snow';
          break;
      }
      
      particles.push(
        <div
          key={i}
          className={`absolute rounded-full animate-${animationType}`}
          style={{
            width: `${size}px`,
            height: `${size}px`,
            left: `${x}%`,
            top: `${y}%`,
            backgroundColor: particleColor,
            boxShadow: `0 0 ${size * 2}px ${particleColor}`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        />
      );
    }
    
    return particles;
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {getParticles()}
      
      {/* Additional animated elements based on weather */}
      {condition === 'stormy' && (
        <div className="absolute inset-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={`lightning-${i}`}
              className="absolute w-px h-screen bg-gradient-to-b from-transparent via-purple-400 to-transparent opacity-0 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 2}s`,
                animationDuration: '0.1s',
              }}
            />
          ))}
        </div>
      )}
      
      {condition === 'rainy' && (
        <div className="absolute inset-0">
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={`rain-${i}`}
              className="absolute w-px h-4 bg-gradient-to-b from-blue-400 to-transparent opacity-60 animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: '0.5s',
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ParticleBackground;