export function MesaHorizon() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-0 -mb-[2px] mt-10 w-full select-none overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-16 w-full sm:h-24"
      >
        {/* Distant flat-topped mesa ridge — faint indigo denim */}
        <path
          d="M0 120V96L110 92L150 52H310L355 86L540 90L580 68H650L685 94L940 98L990 46H1210L1260 82L1360 86L1440 78V120H0Z"
          fill="#24364D"
          fillOpacity="0.08"
        />

        {/* Closer lower mesa shelf — faint canyon terracotta */}
        <path
          d="M0 120V84H85L125 104H370L410 74H530L565 106H830L875 78H1025L1065 102H1275L1315 72H1440V120H0Z"
          fill="#B84A32"
          fillOpacity="0.12"
        />
      </svg>
    </div>
  );
}
