/**
 * Fixed monochrome background texture formatted separately for mobile (portrait cover)
 * and desktop/PC (proportional repeat), with a graduated semi-transparent overlay.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
    >
      {/* Mobile Format: Portrait full-bleed framing matching 736x1154 proportions */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80 brightness-125 contrast-110 md:hidden"
        style={{ backgroundImage: "url('/assets/aistudio/image_796d3440.png')" }}
      />

      {/* PC / Tablet Format: Proportional repeat so brushstrokes keep crisp scale on wide screens */}
      <div
        className="absolute inset-0 hidden bg-[length:480px_auto] bg-top bg-repeat opacity-75 brightness-125 contrast-110 md:block lg:bg-[length:560px_auto] xl:bg-[length:620px_auto]"
        style={{ backgroundImage: "url('/assets/aistudio/image_796d3440.png')" }}
      />

      {/* Graduated Semi-Transparent Vertical & Radial Veil */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/15 via-[#050505]/30 to-[#050505]/65" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.1)_0%,rgba(5,5,5,0.55)_100%)]" />
    </div>
  );
}
