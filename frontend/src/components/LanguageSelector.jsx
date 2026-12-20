const LanguageSelector = ({
  language,
  setLanguage,
  label = "Language",
  compact = false,
  light = false,
}) => {
  const activeClasses = light
    ? "bg-[var(--ljka-primary)] text-white"
    : "bg-[var(--ljka-gold)] text-[var(--ljka-primary)]";
  const inactiveClasses = light
    ? "text-[var(--ljka-primary)] hover:bg-[var(--ljka-primary)]/10"
    : "text-white/80 hover:bg-white/10 hover:text-white";

  return (
    <div
      className={`flex items-center rounded-lg border p-0.5 shadow-sm ${
        light
          ? "border-[var(--ljka-border)] bg-white"
          : "border-[var(--ljka-gold)] bg-[#5a0615]"
      } ${compact ? "text-[9px]" : "text-[11px] xl:text-xs"}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => setLanguage("hi")}
        aria-pressed={language === "hi"}
        className={`rounded-md px-2 py-1 font-bold transition ${
          language === "hi" ? activeClasses : inactiveClasses
        }`}
      >
        हिंदी
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`rounded-md px-2 py-1 font-bold transition ${
          language === "en" ? activeClasses : inactiveClasses
        }`}
      >
        English
      </button>
    </div>
  );
};

export default LanguageSelector;
