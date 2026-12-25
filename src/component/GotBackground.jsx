import Stats from "./Stats";

const GotBackground = ({ children }) => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      <div
        className="absolute inset-0 bg-top bg-repeat"
        style={{
          backgroundImage: "url('/gotbackground.png')",
          backgroundSize: "220px 220px",
        }}
      />
      <div className="absolute inset-0 bg-black/80" />
      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen p-6 text-center">
        <div className="w-full max-w-6xl my-auto">{children}</div>
        <div className="w-full"><Stats /></div>
      </div>
    </section>
  );
};

export default GotBackground;
