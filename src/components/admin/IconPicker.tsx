import { cn } from "@/lib/utils";
import { SERVICE_GRADIENTS, SERVICE_ICONS } from "@/lib/serviceIcons";

interface IconPickerProps {
  value: string;
  onChange: (icon: string) => void;
}

export const IconPicker = ({ value, onChange }: IconPickerProps) => (
  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
    {SERVICE_ICONS.map(({ name, label, Icon }) => (
      <button
        key={name}
        type="button"
        title={label}
        onClick={() => onChange(name)}
        className={cn(
          "flex flex-col items-center gap-1 p-3 rounded-lg border transition-all",
          value === name
            ? "border-primary bg-primary/10 text-primary"
            : "border-border hover:border-primary/40 text-muted-foreground hover:text-foreground"
        )}
      >
        <Icon size={20} />
        <span className="text-[10px] truncate w-full text-center">{label}</span>
      </button>
    ))}
  </div>
);

interface GradientPickerProps {
  value: string;
  onChange: (gradient: string) => void;
}

export const GradientPicker = ({ value, onChange }: GradientPickerProps) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
    {SERVICE_GRADIENTS.map(({ id, label }) => (
      <button
        key={id}
        type="button"
        onClick={() => onChange(id)}
        className={cn(
          "h-12 rounded-lg border bg-gradient-to-br transition-all",
          id,
          value === id ? "border-primary ring-2 ring-primary/30" : "border-border hover:border-primary/40"
        )}
        title={label}
      />
    ))}
  </div>
);
