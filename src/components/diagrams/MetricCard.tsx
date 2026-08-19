export type MetricCardProps = {
  label: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
  warning?: boolean;
};

export function MetricCard({ label, value, unit, icon, warning = false }: MetricCardProps) {
  return (
    <div className={`metric ${warning ? "warning" : ""}`}>
      <span>
        {icon}
        {label}
      </span>
      <strong>
        {value}
        <small>{unit}</small>
      </strong>
    </div>
  );
}
