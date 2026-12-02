export function Vignette() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(ellipse at 50% 45%, transparent 48%, rgba(11, 10, 9, 0.55) 82%, rgba(11, 10, 9, 0.92) 100%)",
      }}
    />
  );
}
