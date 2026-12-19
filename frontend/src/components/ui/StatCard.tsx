type StatCardProps = {
  label: string;
  value: string | number;
  tone?: "default" | "success" | "accent";
};

export default function StatCard({ label, value, tone = "default" }: StatCardProps) {
  return (
    <div className={`stat-card ${tone}`}>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
    </div>
  );
}
