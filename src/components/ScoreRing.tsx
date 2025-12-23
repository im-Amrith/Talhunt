import React, { useEffect, useState } from 'react';

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

export function ScoreRing({ score, size = 64, strokeWidth = 4 }: ScoreRingProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);
  
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (animatedScore * circumference);
  
  // Animate score on mount
  useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = score / steps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easedProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
      
      setAnimatedScore(score * easedProgress);
      setDisplayScore(Math.round(score * 100 * easedProgress));
      
      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedScore(score);
        setDisplayScore(Math.round(score * 100));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [score]);

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'hsl(var(--success))';
    if (score >= 0.6) return 'hsl(var(--secondary))';
    if (score >= 0.4) return 'hsl(var(--warning))';
    return 'hsl(var(--destructive))';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 0.8) return 'hsl(var(--success) / 0.15)';
    if (score >= 0.6) return 'hsl(var(--secondary) / 0.15)';
    if (score >= 0.4) return 'hsl(var(--warning) / 0.15)';
    return 'hsl(var(--destructive) / 0.15)';
  };

  return (
    <div 
      className="score-ring transition-all duration-300 hover:scale-110" 
      style={{ 
        width: size, 
        height: size,
        background: getScoreBgColor(score),
        borderRadius: '50%',
      }}
    >
      <svg width={size} height={size}>
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth={strokeWidth}
          opacity={0.3}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getScoreColor(score)}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: 'stroke 0.3s ease',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold text-foreground tabular-nums">
          {displayScore}
        </span>
      </div>
    </div>
  );
}
