export default function NoiseBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.06]">
      <div className="absolute inset-0 bg-[url('/noise.gif')] bg-repeat"></div>
    </div>
  );
}
