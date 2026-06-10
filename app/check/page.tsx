import { ListingCheckForm } from "@/components/listing-check-form";
import { SectionHeading } from "@/components/section-heading";

export default function CheckPage() {
  return (
    <section className="container-shell py-12">
      <SectionHeading
        description="粘贴车源描述，AI 自动提取车型、年份、里程、价格，并输出风险标签和看车检查清单。"
        eyebrow="Listing Check"
        title="车源体检"
      />
      <ListingCheckForm />
    </section>
  );
}
