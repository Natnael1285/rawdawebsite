'use client';

export function AnimatedIntro() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <style>{`
        @keyframes fillLine {
          0% {
            background-size: 1ch 0;
          }
          100% {
            background-size: 1ch 100%;
          }
        }

        .rawda-loader {
          font-size: 56px;
          font-family: 'Geist', monospace;
          font-weight: bold;
          text-transform: uppercase;
          color: transparent;
          -webkit-text-stroke: 2px #564a3a;
          text-stroke: 2px #564a3a;
          letter-spacing: 4px;
          background: linear-gradient(90deg, #c17f2e 0%, #a0826d 50%, #564a3a 100%);
          background-position: 0% center;
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 3s linear infinite;
          text-align: center;
          white-space: nowrap;
        }

        @keyframes shine {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        .loader-line {
          width: 60px;
          height: 3px;
          background: #c17f2e;
          margin: 20px auto 0;
          border-radius: 2px;
          animation: expandLine 2s ease-in-out infinite;
        }

        @keyframes expandLine {
          0%, 100% {
            width: 20px;
            background: #c17f2e;
          }
          50% {
            width: 60px;
            background: #a0826d;
          }
        }

        .pulse-dot {
          width: 10px;
          height: 10px;
          background: #564a3a;
          border-radius: 50%;
          margin: 20px auto 0;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      `}</style>
      
      <div className="text-center">
        <div className="rawda-loader">RAWDA PLC</div>
        <div className="loader-line" />
        <div className="pulse-dot" />
        <p className="mt-8 text-primary font-medium tracking-widest text-sm">
          Excellence in Diversity
        </p>
      </div>
    </div>
  );
}
