'use client';

import { useEffect, useState } from 'react';

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-background z-[9999] flex items-center justify-center">
      <style>{`
        .splash-text {
          font-size: clamp(48px, 8vw, 120px);
          font-weight: bold;
          letter-spacing: 8px;
          position: relative;
          text-align: center;
          white-space: nowrap;
        }

        .splash-text-outer {
          color: #564a3a;
          stroke: #564a3a;
          -webkit-text-stroke: 2px #564a3a;
          position: relative;
          z-index: 1;
        }

        .splash-text-fill {
          position: absolute;
          left: 0;
          top: 0;
          z-index: 2;
          background: linear-gradient(90deg, #c17f2e 0%, #a0826d 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          -webkit-text-stroke: 0;
          text-stroke: 0;
          overflow: hidden;
          width: 0;
          animation: fillText 2.5s ease-in-out forwards;
        }

        @keyframes fillText {
          0% {
            width: 0;
          }
          100% {
            width: 100%;
          }
        }

        .splash-subtitle {
          margin-top: 24px;
          color: #a0826d;
          font-size: 18px;
          font-weight: 500;
          letter-spacing: 3px;
          animation: fadeInSubtitle 0.8s ease-in-out 1.2s both;
        }

        @keyframes fadeInSubtitle {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .splash-line {
          width: 80px;
          height: 3px;
          background: #c17f2e;
          margin: 20px auto 0;
          border-radius: 2px;
          animation: expandLine 2s ease-in-out 1s both;
        }

        @keyframes expandLine {
          0% {
            width: 0;
            background: #c17f2e;
          }
          50% {
            width: 80px;
          }
          100% {
            width: 60px;
            background: #c17f2e;
          }
        }

        .splash-fade-out {
          animation: fadeOut 0.8s ease-out forwards;
        }

        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }
      `}</style>

      <div className="text-center">
        <div className="splash-text splash-text-outer">
          RAWDA PLC
          <div className="splash-text-fill">RAWDA PLC</div>
        </div>
        <div className="splash-line" />
        <p className="splash-subtitle">Diversified Enterprise Excellence</p>
      </div>
    </div>
  );
}
