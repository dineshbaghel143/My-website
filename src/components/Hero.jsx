import PixelSnow from "../PixelSnow";

export default function Hero() {
  return (
    <section className="relative w-screen min-h-screen overflow-hidden bg-black text-white">

      {/* ========== PIXEL SNOW BACKGROUND (FIXED) ========== */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="w-full h-full">
          <PixelSnow
          color="#dfbfff"
    flakeSize={0.011}
    minFlakeSize={2.25}
    pixelResolution={475}
    speed={1.25}
    depthFade={3}
    farPlane={10}
    brightness={1.5}
    gamma={0.8}
    density={0.3}
    variant="round"
    direction={35}
          />
        </div>
      </div>

      {/* ========== GRADIENT OVERLAY ========== */}
     

     
      {/* ========== CONTENT ========== */}
      <div className="relative z-10">

        <div className="max-w-5xl px-6 pt-24 md:px-16">
          <h1 className="text-[42px] leading-tight font-extrabold md:text-[80px]">
            We craft simple <br />
            solutions for complex <br />
            <span className="text-purple-400">problems</span>
          </h1>

          <p className="max-w-xl mt-6 text-lg text-white/70">
            We are a remote team of designers and engineers who build
            amazing products people actually use.
          </p>

          <button
            className="mt-10 px-8 py-3 rounded-full text-sm font-medium
            bg-gradient-to-r from-purple-600 to-fuchsia-600
            hover:scale-105 transition"
          >
            Let’s Talk
          </button>
        </div>

      </div>
    </section>
  );
}
