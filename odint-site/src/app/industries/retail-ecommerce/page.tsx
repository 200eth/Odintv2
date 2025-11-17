import Breadcrumbs from "@/components/Breadcrumbs";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import { ShoppingCart, Users, Shield, CreditCard, Truck, Activity } from "lucide-react";

export default function RetailEcommercePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        title="Retail & eCommerce"
        subtitle="Secure transactions, accounts, and supply logistics"
        imageSrc="https://images.unsplash.com/photo-1556741533-f6acd6476f16?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        from="from-slate-900"
        to="to-slate-700"
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Retail & eCommerce" }]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <BentoGrid
          items={[
            { title: "Payment Security", description: "Protect checkout and wallets", icon: CreditCard },
            { title: "Account Protection", description: "Stop takeover and fraud", icon: Users },
            { title: "Supply Chain", description: "Monitor logistics and partners", icon: Truck },
            { title: "Storefront Integrity", description: "Detect tampering and malware", icon: Shield },
            { title: "Analytics", description: "Spot anomalies and abuse", icon: Activity },
            { title: "Commerce Ops", description: "Harden back-office systems", icon: ShoppingCart },
          ]}
        />
      </div>
      <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-3">Deliver trusted shopping</h3>
          <p className="text-slate-100 mb-6">Protect revenue and customer experience.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact-us" className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold">Talk to our team</a>
            <a href="/getting-started" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold">Get started</a>
          </div>
        </div>
      </div>
    </div>
  )
}