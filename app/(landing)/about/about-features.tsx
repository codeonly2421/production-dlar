import {
  ShieldCheck,
  FolderOpen,
  FileText,
  Calculator,
  Lock,
  Building2,
  RefreshCcw,
} from "lucide-react";

const featureItems = [
  {
    icon: ShieldCheck,
    title: "Secure Cloud-Based Platform",
    description: "Access your business records securely from anywhere.",
  },
  {
    icon: FolderOpen,
    title: "Centralized Business Records",
    description: "Keep all important information organized in one place.",
  },
  {
    icon: FileText,
    title: "Business Compliance Management",
    description: "Track and manage essential compliance requirements.",
  },
  {
    icon: Calculator,
    title: "Accounting & Financial Records",
    description: "Maintain accurate and accessible financial information.",
  },
  {
    icon: Lock,
    title: "Secure Document Storage",
    description: "Store sensitive business documents with confidence.",
  },
  {
    icon: Building2,
    title: "Designed for Small & Growing Businesses",
    description: "Built to support businesses at every stage of growth.",
  },
  {
    icon: RefreshCcw,
    title: "Continuous Platform Improvements",
    description: "We continuously enhance the platform to meet evolving needs.",
  },
];

export default function AboutFeatures() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-[#004AAD] to-[#068F41] p-10 text-white">
      <h3 className="text-3xl font-bold">Why Choose DLAR Business Hub?</h3>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {featureItems.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-2xl bg-white/10 p-5 backdrop-blur-sm transition hover:bg-white/15"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-white/15 p-3">
                  <Icon className="h-6 w-6" />
                </div>

                <div>
                  <h4 className="font-semibold">{feature.title}</h4>
                  <p className="mt-2 text-sm text-white/80 leading-6">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
