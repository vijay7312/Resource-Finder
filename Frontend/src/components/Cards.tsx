type CardProps = {
  title: string;
  subtitle: string;
  status: string;
  phone: string;
};

export default function Cards({ title, subtitle, status, phone }: CardProps) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{subtitle}</p>
      <span>{status}</span>
      <p>📞 {phone}</p>
    </div>
  );
}
