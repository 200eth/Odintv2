import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import SafeImage from "@/components/SafeImage";

export default function MSSPsAndPartnersPage() {
  return (
    <div className="min-h-screen bg-white">
      
      <Hero
        title="For MSSPs and Partners"
        subtitle="Deliver DRP, EASM, and external threat intelligence as a unified, multi-tenant service with role-based access, automation, and repeatable playbooks."
        imageSrc="https://images.unsplash.com/photo-1563206767-5b18f218e8de?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-purple-900"
        to="to-purple-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Features", href: "/features" },
            { label: "For MSSPs and Partners" },
          ]}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-10">
          <p className="text-lg text-gray-700 max-w-4xl">
            Built for service providers. Operate Lucent across many customers with strong isolation, flexible roles, and automated communications. Launch quickly, scale efficiently, and differentiate with customized monitoring plans.
          </p>
        </div>

        {[
          {
            title: "MSSP Value",
            content:
              "Offer external threat intelligence, DRP, and EASM services from a single platform. Serve many customers efficiently with a multi-tenant architecture and role-based access. Automate reporting for CISOs and SOC leads to scale communication. Differentiate with rapid deployment and customized monitoring plans.",
            imageSrc:
              "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            reverse: false,
          },
          {
            title: "Operations and Roles",
            content:
              "Use MSSP Admin/Analyst roles to manage portfolios and investigations. Provide customers with view-only access to executive dashboards. Central dashboards summarize portfolio risk and trending threats. Maintain data isolation while operating at scale.",
            imageSrc:
              "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            reverse: true,
          },
          {
            title: "Commercial Model and Efficiency",
            content:
              "Adopt a pay-for-what-you-deploy model to reduce upfront risk. One analyst can efficiently support up to ten customers through automation. Typical annual customer pricing ranges allow sustainable growth. Expand service lines with upsell paths tied to advanced modules and reports.",
            imageSrc:
              "https://images.unsplash.com/photo-1454165205744-3b78555e5572?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            reverse: false,
          },
        ].map((section, idx) => (
          <div key={idx} className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className={section.reverse ? "md:order-last" : ""}>
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                  <SafeImage
                    src={section.imageSrc}
                    alt={section.title}
                    width={800}
                    height={600}
                    className="w-full md:w-3/5 h-auto object-cover mx-auto"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{section.title}</h3>
                <p className="text-gray-700 text-lg leading-relaxed">{section.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Partner with Odint</h3>
          <p className="text-purple-100 mb-6">Unlock new services with Lucent.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-purple-900 px-6 py-3 rounded-lg font-semibold">Become a partner</a>
            <a href="/about-us" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  );
}
export const dynamic = "force-static";
