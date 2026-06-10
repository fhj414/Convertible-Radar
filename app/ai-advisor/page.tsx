import { AiAdvisorForm } from "@/components/ai-advisor-form";
import { SectionHeading } from "@/components/section-heading";

export default function AiAdvisorPage() {
  return (
    <section className="container-shell py-12">
      <SectionHeading
        description="输入预算、城市、目标车型、年份、里程、车主数、价格和车况描述，AI 会输出结构化买车判断。"
        eyebrow="AI Advisor"
        title="AI 买车顾问"
      />
      <AiAdvisorForm />
    </section>
  );
}
