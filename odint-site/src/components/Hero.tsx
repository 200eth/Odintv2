import SafeImage from "@/components/SafeImage";

export default function Hero({
  title,
  subtitle,
  imageSrc,
  from = "from-blue-900",
  to = "to-blue-700",
}: {
  title: string;
  subtitle?: string;
  imageSrc?: string;
  from?: string;
  to?: string;
}) {
  return (
    <section className={`relative h-[48vh] md:h-[56vh] bg-gradient-to-r ${from} ${to} flex items-center`}> 
      {imageSrc && (
        <div className="absolute inset-0">
          <SafeImage
            src={imageSrc}
            alt=""
            className="w-full h-full object-cover opacity-25 mix-blend-overlay"
            priority
          />
        </div>
      )}
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{title}</h1>
          {subtitle && (
            <p className="text-lg md:text-2xl text-blue-100 max-w-3xl">{subtitle}</p>
          )}
        </div>
      </div>
    </section>
  );
}
