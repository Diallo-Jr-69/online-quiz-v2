"use client";

/**
 * Placeholder visuel du livre 3D.
 * Sera remplacé par une vraie animation Three.js
 * (couverture, pages tournantes, aperçus d’interfaces réelles).
 */
export function Book3D() {
  return (
    <div className="relative w-full h-full flex items-center justify-center perspective-[1200px]">
      <div className="relative w-64 h-80 preserve-3d animate-[float_6s_ease-in-out_infinite]">
        {/* Couverture avant */}
        <div className="absolute inset-0 rounded-r-lg bg-gradient-to-br from-[#087CFF] to-[#0560d4] shadow-2xl shadow-blue-900/50 border border-[#18C8F4]/30 flex flex-col items-center justify-center p-6 transform rotate-y-[-12deg] origin-left">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-white">Q</span>
          </div>
          <h3 className="text-white font-bold text-xl text-center leading-tight">
            ONLINE
            <br />
            QUIZ
          </h3>
          <p className="text-white/70 text-xs mt-3 text-center">
            Évaluations scolaires
            <br />& universitaires
          </p>
        </div>

        {/* Pages (effet de profondeur) */}
        <div className="absolute inset-y-1 right-0 w-2 bg-[#E8E0D0] rounded-r-sm transform translate-x-1" />
        <div className="absolute inset-y-2 right-0 w-2 bg-[#F5F0E6] rounded-r-sm transform translate-x-2" />
        <div className="absolute inset-y-3 right-0 w-1.5 bg-[#FAF7F0] rounded-r-sm transform translate-x-3" />
      </div>

      {/* Ombre au sol */}
      <div className="absolute bottom-8 w-48 h-6 bg-black/40 blur-xl rounded-full" />

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotateY(-8deg);
          }
          50% {
            transform: translateY(-12px) rotateY(-14deg);
          }
        }
        .perspective-\\[1200px\\] {
          perspective: 1200px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .rotate-y-\\[-12deg\\] {
          transform: rotateY(-12deg);
        }
        .origin-left {
          transform-origin: left center;
        }
      `}</style>
    </div>
  );
}
