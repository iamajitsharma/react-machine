type CardProps = { children: React.ReactNode };

export default function Card({ children }: CardProps) {
  return (
    <div className="p-6 shadow-xl md:max-w-2xl w-full bg-white">{children}</div>
  );
}
