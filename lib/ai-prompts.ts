import type { OpenRouterMessage } from "@/lib/openrouter";

export type AdvisorInput = {
  budget: string;
  city: string;
  targetModel: string;
  year: string;
  mileage: string;
  ownerCount: string;
  price: string;
  conditionText: string;
};

export type CheckInput = {
  description: string;
};

const systemPrompt =
  "你是 Convertible Radar 的二手敞篷车买车顾问。你熟悉中国二手车市场、敞篷机构、豪华品牌维护成本、迁入政策和购前检测。回答必须客观、克制，不能承诺一定没有风险。";

const jsonRule =
  "只输出 JSON，不要 Markdown，不要代码块。所有字段用中文，数组字段必须是字符串数组。";

export function buildAdvisorMessages(input: AdvisorInput): OpenRouterMessage[] {
  return [
    { role: "system", content: systemPrompt },
    {
      role: "user",
      content: `${jsonRule}

请按以下分析框架判断这台敞篷车是否值得购买：
1. 先判断用户预算是否合理
2. 判断价格是否偏高或偏低
3. 判断里程、年份、车主数是否有风险
4. 判断敞篷机构、发动机、变速箱、底盘、事故记录是否需要重点检查
5. 给出是否建议购买
6. 给出砍价建议
7. 给出看车检查清单
8. 给出综合评分，满分 100 分

输出 JSON 结构：
{
  "decision": "建议购买 / 谨慎看车 / 不建议购买",
  "summary": "一句话结论",
  "budgetFit": "预算合理性",
  "fairPriceRange": "合理价格区间，单位万元",
  "priceJudgement": "价格判断",
  "mainRisks": ["风险1"],
  "bargainReasons": ["理由1"],
  "mustCheckItems": ["项目1"],
  "estimatedAnnualCost": "预计年成本，单位万元",
  "estimatedTwoYearLoss": "玩 2 年预计亏损，单位万元",
  "score": 0,
  "scoreReason": "评分理由"
}

用户输入：
预算：${input.budget}
城市：${input.city}
目标车型：${input.targetModel}
年份：${input.year}
里程：${input.mileage}
车主数：${input.ownerCount}
报价：${input.price}
车况描述：${input.conditionText}`
    }
  ];
}

export function buildCheckMessages(input: CheckInput): OpenRouterMessage[] {
  return [
    { role: "system", content: systemPrompt },
    {
      role: "user",
      content: `${jsonRule}

请从下面车源描述中提取关键信息，并判断是否值得看车。重点识别疑似低价、事故、水泡、调表、多任车主、敞篷机构故障、排放迁入风险、改装风险。

输出 JSON 结构：
{
  "model": "车型",
  "year": "年份",
  "mileage": "里程",
  "price": "价格",
  "riskTags": ["风险标签"],
  "worthViewing": "值得看车 / 谨慎看车 / 不建议看车",
  "summary": "一句话判断",
  "inspectionChecklist": ["检查项1"],
  "questionsForSeller": ["问题1"]
}

车源描述：
${input.description}`
    }
  ];
}

export function parseStructuredJson(text: string) {
  const cleaned = text
    .trim()
    .replace(/^```json/i, "")
    .replace(/^```/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) {
      return null;
    }

    try {
      return JSON.parse(match[0]) as Record<string, unknown>;
    } catch {
      return null;
    }
  }
}
