import { AUDIENCES } from "../constants/studio";

/** "Show me work for: ..." A row of plain words; the chosen one lights up. */
const AudiencePicker = ({ label, value, onChange, all }) => {
  const options = all ? [{ id: null, label: all }, ...AUDIENCES] : AUDIENCES;
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-baseline gap-x-6 gap-y-1 text-lg"
    >
      <span className="text-white/70">{label}</span>
      {options.map((a) => (
        <button
          key={a.id ?? "all"}
          type="button"
          aria-pressed={value === a.id}
          onClick={() => onChange(a.id)}
          className={`min-h-[44px] underline-offset-8 transition-colors hover:text-cyan-200 ${
            value === a.id
              ? "font-semibold text-cyan-300 underline decoration-2"
              : "text-white"
          }`}
        >
          {a.label}
        </button>
      ))}
    </div>
  );
};

export default AudiencePicker;
