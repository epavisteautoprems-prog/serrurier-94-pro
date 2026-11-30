import { KeyIcon, SERVICE_ICONS } from "@/components/ui/Icons";

export function ServiceIcon({ slug, size = 18 }: { slug: string; size?: number }) {
  const Icon = SERVICE_ICONS[slug] ?? KeyIcon;
  return (
    <span className="mr-2 inline-flex align-[-3px] text-brand-orange">
      <Icon size={size} />
    </span>
  );
}
