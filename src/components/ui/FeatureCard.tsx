interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="card hover:border-[#087CFF]/40 transition-all duration-300 group">
      <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-[#F4F7FC] mb-2">{title}</h3>
      <p className="text-[#A6B2C4] text-sm leading-relaxed">{description}</p>
    </div>
  );
}
