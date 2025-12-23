import React from 'react';

export function FlowingBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient orbs */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 animate-float"
        style={{
          background: 'radial-gradient(circle, hsl(101 54% 77%) 0%, transparent 70%)',
          top: '-10%',
          right: '-10%',
          animationDuration: '8s',
        }}
      />
      <div 
        className="absolute w-[500px] h-[500px] rounded-full blur-[100px] opacity-25"
        style={{
          background: 'radial-gradient(circle, hsl(163 18% 21%) 0%, transparent 70%)',
          bottom: '10%',
          left: '-5%',
          animation: 'float 10s ease-in-out infinite reverse',
        }}
      />
      <div 
        className="absolute w-[400px] h-[400px] rounded-full blur-[80px] opacity-20"
        style={{
          background: 'radial-gradient(circle, hsl(101 45% 65%) 0%, transparent 70%)',
          top: '40%',
          right: '20%',
          animation: 'float 12s ease-in-out infinite',
          animationDelay: '-4s',
        }}
      />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(163 18% 21%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(163 18% 21%) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Flowing lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="flowGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(163 18% 21%)" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(101 54% 77%)" stopOpacity="1" />
            <stop offset="100%" stopColor="hsl(163 18% 21%)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-100,200 Q200,100 400,200 T800,200 T1200,200 T1600,200"
          stroke="url(#flowGradient1)"
          strokeWidth="2"
          fill="none"
          className="animate-flow"
        />
        <path
          d="M-100,400 Q200,300 400,400 T800,400 T1200,400 T1600,400"
          stroke="url(#flowGradient1)"
          strokeWidth="1.5"
          fill="none"
          className="animate-flow"
          style={{ animationDelay: '-2s' }}
        />
      </svg>
    </div>
  );
}
