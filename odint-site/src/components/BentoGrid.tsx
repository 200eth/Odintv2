import Link from "next/link";

type Item = {
  title: string;
  description?: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
  variant?: "large" | "normal";
};

export default function BentoGrid({ items }: { items: Item[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
      {items.map((item, i) => {
        const Icon = item.icon;
        const content = (
          <div
            className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow h-full flex flex-col ${
              item.variant === "large" ? "md:col-span-2" : ""
            }`}
          >
            {Icon && (
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-blue-600" />
              </div>
            )}
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
            {item.description && (
              <p className="text-sm text-gray-600">{item.description}</p>
            )}
          </div>
        );

        return item.href ? (
          <Link prefetch={false} href={item.href} key={i} className="block h-full">
            {content}
          </Link>
        ) : (
          <div key={i} className="h-full">{content}</div>
        );
      })}
    </div>
  );
}
