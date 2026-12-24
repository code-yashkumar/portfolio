export default function Hero() {
  return (
    <section
      id="hero"
      className="relative mt-4 md:mt-6 h-[92vh] md:h-[93vh] overflow-hidden rounded-xl md:rounded-2xl text-white"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bghero1.webp')" }}
      />
      <div className="absolute inset-0 bg-black/40 md:bg-black/35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_45%,rgba(0,0,0,0.6)_100%)]" />

      <main className="relative z-10 flex h-full flex-col justify-center px-6 sm:px-8 md:px-20 text-center md:text-left md:-translate-y-6">
        <h1 className="max-w-xl mx-auto md:mx-0 text-3xl sm:text-4xl md:text-6xl leading-tight glow-text">
          Imagine a space <br />
          between vision &amp; impact
        </h1>
        <p className="mt-4 sm:mt-5 max-w-md mx-auto md:mx-0 text-sm sm:text-base md:text-lg font-medium opacity-90 glow-text">
          That’s where I thrive.
        </p>
        <p className="mt-3 max-w-lg mx-auto md:mx-0 text-sm md:text-base leading-relaxed opacity-80 glow-text">
          Full-stack developer building responsive web applications and thoughtful interfaces.
        </p>
      </main>
    </section>
  );
}
