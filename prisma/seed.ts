import { PrismaClient } from "@prisma/client";
import { imageUrlForSlug } from "../lib/car-images";

const prisma = new PrismaClient();

const j = (value: unknown) => JSON.stringify(value);
const daysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(0, 0, 0, 0);
  return date;
};

const carModels = [
  {
    slug: "porsche-718-boxster",
    brand: "Porsche",
    series: "718",
    modelName: "718 Boxster",
    bodyType: "双门双座敞篷跑车",
    roofType: "软顶",
    priceMin: 58.8,
    priceMax: 157.8,
    usedPriceMin: 38,
    usedPriceMax: 98,
    engine: "2.0T / 2.5T / 4.0L 水平对置",
    seats: 2,
    power: "250-500 PS",
    imageUrl: imageUrlForSlug("porsche-718-boxster"),
    intro:
      "718 Boxster 是保时捷中置敞篷跑车，操控、品牌和保值率都很强，是预算充足时最稳的敞篷玩具之一。",
    pros: j(["底盘和转向反馈优秀", "品牌认可度高", "软顶结构成熟", "保值率优于多数敞篷车", "车身尺寸适合城市代步"]),
    cons: j(["两座空间有限", "选装配置导致车价差异大", "维修保养成本较高", "老车需要重点检查渗油和敞篷机构"]),
    commonIssues: j(["前后备厢密封胶条老化", "软顶电机和拉索异响", "PDK 换挡顿挫需读取故障码", "避震器渗油", "低价车可能有赛道或事故经历"]),
    maintenanceCost: 2.8,
    recommendScore: 93,
    suitableFor: j(["重视驾驶感", "预算 45 万以上", "接受两座车", "希望兼顾保值率"]),
    notSuitableFor: j(["需要家庭通勤", "预算紧张", "不愿承担豪华品牌维护成本"])
  },
  {
    slug: "bmw-z4",
    brand: "BMW",
    series: "Z4",
    modelName: "Z4",
    bodyType: "双门双座敞篷跑车",
    roofType: "软顶",
    priceMin: 49.4,
    priceMax: 64.1,
    usedPriceMin: 21,
    usedPriceMax: 45,
    engine: "2.0T / 3.0T 直列发动机",
    seats: 2,
    power: "197-387 PS",
    imageUrl: imageUrlForSlug("bmw-z4"),
    intro:
      "BMW Z4 是兼顾颜值、动力和日常舒适性的敞篷跑车，二手价格覆盖面广，适合第一次购买敞篷车的用户。",
    pros: j(["造型辨识度高", "B48/B58 动力成熟", "日常舒适性不错", "配件和维修资源丰富", "二手选择多"]),
    cons: j(["低配动力感一般", "车况差异较大", "轮胎和刹车耗材不便宜", "高风险低价车较多"]),
    commonIssues: j(["气门室盖和机油滤底座渗漏", "软顶排水孔堵塞", "电子水泵和节温器老化", "底盘胶套松旷", "改装排气影响年检和残值"]),
    maintenanceCost: 2.2,
    recommendScore: 88,
    suitableFor: j(["喜欢德系敞篷", "预算 25-45 万", "想兼顾日常代步", "能接受两座"]),
    notSuitableFor: j(["需要低养车成本", "强依赖后排座椅", "排斥检查维修记录"])
  },
  {
    slug: "mini-cooper-cabrio",
    brand: "MINI",
    series: "Cooper",
    modelName: "Cooper Cabrio",
    bodyType: "双门四座小型敞篷车",
    roofType: "软顶",
    priceMin: 29.8,
    priceMax: 37.8,
    usedPriceMin: 10,
    usedPriceMax: 25,
    engine: "1.5T / 2.0T",
    seats: 4,
    power: "136-192 PS",
    imageUrl: imageUrlForSlug("mini-cooper-cabrio"),
    intro:
      "MINI Cabrio 是城市属性很强的入门敞篷车，颜值和氛围感突出，适合短途通勤和周末兜风。",
    pros: j(["尺寸小停车方便", "四座布局应急可用", "软顶开启仪式感强", "二手门槛较低", "车内氛围独特"]),
    cons: j(["后排和后备厢空间小", "长途舒适性一般", "部分年款小毛病偏多", "残值不如保时捷"]),
    commonIssues: j(["机脚胶老化抖动", "天窗和软顶密封条老化", "排水管堵塞导致车内潮湿", "变速箱低速顿挫", "电子件偶发报警"]),
    maintenanceCost: 1.5,
    recommendScore: 80,
    suitableFor: j(["城市通勤", "预算 10-25 万", "偏好个性外观", "偶尔需要后排"]),
    notSuitableFor: j(["经常高速长途", "对空间要求高", "希望极低维修概率"])
  },
  {
    slug: "mazda-mx-5",
    brand: "Mazda",
    series: "MX-5",
    modelName: "MX-5",
    bodyType: "双门双座敞篷跑车",
    roofType: "软顶 / RF 硬顶",
    priceMin: 33.9,
    priceMax: 34.0,
    usedPriceMin: 20,
    usedPriceMax: 32,
    engine: "2.0L 自然吸气",
    seats: 2,
    power: "158-184 PS",
    imageUrl: imageUrlForSlug("mazda-mx-5"),
    intro:
      "MX-5 是轻量化后驱敞篷车代表，绝对动力不强，但驾驶参与感和可靠性非常突出。",
    pros: j(["结构简单可靠", "油耗和维护成本可控", "手动挡乐趣高", "保值率强", "驾驶反馈直接"]),
    cons: j(["动力参数不高", "车内储物空间有限", "进口车配件周期较长", "国内车源稀少"]),
    commonIssues: j(["低趴改装影响底盘", "软顶划伤或漏水", "RF 顶棚异响", "轮胎偏磨", "事故修复会显著影响价值"]),
    maintenanceCost: 1.2,
    recommendScore: 90,
    suitableFor: j(["重视驾驶乐趣", "能接受小众车", "预算 22-32 万", "偏好低维护压力"]),
    notSuitableFor: j(["追求强动力", "需要实用空间", "不愿等待配件"])
  },
  {
    slug: "audi-tt-roadster",
    brand: "Audi",
    series: "TT",
    modelName: "TT Roadster",
    bodyType: "双门双座敞篷跑车",
    roofType: "软顶",
    priceMin: 54.3,
    priceMax: 61.8,
    usedPriceMin: 16,
    usedPriceMax: 36,
    engine: "2.0T",
    seats: 2,
    power: "230-286 PS",
    imageUrl: imageUrlForSlug("audi-tt-roadster"),
    intro:
      "TT Roadster 设计经典，quattro 年款有不错稳定性，适合喜欢奥迪内饰和紧凑跑车姿态的用户。",
    pros: j(["外观经典耐看", "EA888 维修资源丰富", "虚拟座舱科技感强", "车身短小灵活", "二手价格有吸引力"]),
    cons: j(["车龄普遍偏老", "软顶件需仔细检查", "部分车源改装较多", "双离合维护状态差异大"]),
    commonIssues: j(["EA888 漏油漏水", "湿式双离合保养缺失", "软顶液压和排水故障", "quattro 差速器油保养遗漏", "内饰按键老化"]),
    maintenanceCost: 1.8,
    recommendScore: 78,
    suitableFor: j(["喜欢奥迪设计", "预算 18-35 万", "接受较老车龄", "愿意做购前检测"]),
    notSuitableFor: j(["讨厌小众配件", "希望完全省心", "需要强保值"])
  },
  {
    slug: "mercedes-benz-slk-slc",
    brand: "Mercedes-Benz",
    series: "SLK / SLC",
    modelName: "SLK / SLC",
    bodyType: "双门双座敞篷跑车",
    roofType: "硬顶",
    priceMin: 58.8,
    priceMax: 89.8,
    usedPriceMin: 12,
    usedPriceMax: 38,
    engine: "1.8T / 2.0T / 3.0L",
    seats: 2,
    power: "184-367 PS",
    imageUrl: imageUrlForSlug("mercedes-benz-slk-slc"),
    intro:
      "SLK/SLC 是经典硬顶敞篷选择，适合喜欢奔驰质感和更强隔音安全感的用户。",
    pros: j(["硬顶隔音和安全感好", "品牌气场强", "价格下探明显", "舒适取向适合巡航", "外观优雅"]),
    cons: j(["车龄跨度大", "硬顶机构维修成本高", "操控不如 718 和 MX-5", "低价车维护历史复杂"]),
    commonIssues: j(["硬顶液压油缸渗漏", "顶棚限位开关故障", "M271/M274 漏油漏水", "内饰胶黏和按键老化", "底盘胶套老化"]),
    maintenanceCost: 2.0,
    recommendScore: 76,
    suitableFor: j(["喜欢硬顶敞篷", "预算 15-35 万", "偏好巡航舒适", "愿意预留整备预算"]),
    notSuitableFor: j(["追求极致操控", "不能接受老车整备", "预算不足但想买低价车"])
  },
  {
    slug: "porsche-911-cabriolet",
    brand: "Porsche",
    series: "911",
    modelName: "911 Cabriolet",
    bodyType: "双门四座敞篷跑车",
    roofType: "软顶 / Targa",
    priceMin: 145.4,
    priceMax: 247.3,
    usedPriceMin: 78,
    usedPriceMax: 210,
    engine: "3.0T / 3.8T / 4.0L 水平对置",
    seats: 4,
    power: "385-650 PS",
    imageUrl: imageUrlForSlug("porsche-911-cabriolet"),
    intro:
      "911 Cabriolet 是高预算用户的旗舰级敞篷选择，保值、性能、品牌都很强，但购前检测必须严谨。",
    pros: j(["品牌和产品力顶级", "性能强且日常可用", "保值率优秀", "四座应急能力", "软顶和 Targa 都有鲜明个性"]),
    cons: j(["购车门槛高", "选装影响价格判断", "事故或过度驾驶车源风险高", "保养和保险成本高"]),
    commonIssues: j(["前唇和底盘托底", "敞篷机构异响", "PDK 与四驱系统保养记录", "刹车轮胎消耗大", "改装刷写影响质保和残值"]),
    maintenanceCost: 5.5,
    recommendScore: 95,
    suitableFor: j(["高预算玩家", "重视品牌和保值", "想要可日常的高性能敞篷", "愿意做专业检测"]),
    notSuitableFor: j(["预算不足", "不想承担高保险和耗材", "只想低成本体验敞篷"])
  },
  {
    slug: "bmw-2-series-convertible",
    brand: "BMW",
    series: "2 Series",
    modelName: "2 Series Convertible",
    bodyType: "双门四座敞篷车",
    roofType: "软顶",
    priceMin: 30.0,
    priceMax: 42.0,
    usedPriceMin: 13,
    usedPriceMax: 28,
    engine: "2.0T",
    seats: 4,
    power: "184-252 PS",
    imageUrl: imageUrlForSlug("bmw-2-series-convertible"),
    intro:
      "BMW 2 系敞篷是兼顾后驱乐趣、四座应急和较低入手门槛的实用型敞篷车。",
    pros: j(["后驱底子好", "四座应急更实用", "二手价格合理", "维修资源充足", "动力和油耗平衡"]),
    cons: j(["内饰年代感明显", "软顶隔音一般", "部分车源配置低", "残值和热度弱于 Z4"]),
    commonIssues: j(["B48 漏油漏水", "软顶排水和密封检查", "底盘胶套松旷", "低速换挡顿挫", "车门和玻璃升降异响"]),
    maintenanceCost: 1.6,
    recommendScore: 82,
    suitableFor: j(["预算 15-28 万", "需要四座应急", "喜欢后驱", "第一次买敞篷"]),
    notSuitableFor: j(["追求强品牌光环", "重视内饰新鲜感", "不能接受老款车机"])
  }
];

type ListingSeed = [
  title: string,
  brand: string,
  series: string,
  year: number,
  mileage: number,
  price: number,
  city: string,
  emissionStandard: string,
  ownerCount: number,
  riskScore: number,
  description: string
];

const baseListings: ListingSeed[] = [
  ["2019 Porsche 718 Boxster 2.0T 黑色", "Porsche", "718", 2019, 4.8, 52.8, "上海", "国六", 2, 34, "4S 记录完整，右后翼子板补漆，软顶开合正常。"],
  ["2017 Porsche 718 Boxster 低里程", "Porsche", "718", 2017, 5.6, 45.6, "杭州", "国五", 2, 41, "两任车主，轮胎年份偏老，疑似长期停放。"],
  ["2021 Porsche 718 Boxster S 红内", "Porsche", "718", 2021, 2.2, 78.8, "深圳", "国六", 1, 22, "选装较多，原版原漆，保险记录干净。"],
  ["2016 BMW Z4 sDrive20i 白色", "BMW", "Z4", 2016, 7.9, 22.8, "成都", "国五", 3, 48, "内饰磨损明显，敞篷电机保养未知，价格可谈。"],
  ["2020 BMW Z4 sDrive25i M 套件", "BMW", "Z4", 2020, 3.1, 35.8, "北京", "国六", 1, 18, "一手车，4S 保养，前杠喷漆。"],
  ["2022 BMW Z4 M40i", "BMW", "Z4", 2022, 1.6, 49.9, "广州", "国六", 1, 27, "B58 动力版本，后轮胎磨损较快，配置高。"],
  ["2018 MINI Cooper Cabrio 艺术家", "MINI", "Cooper", 2018, 5.5, 15.2, "南京", "国五", 2, 31, "软顶无渗水，内饰正常使用痕迹。"],
  ["2021 MINI Cabrio Cooper S", "MINI", "Cooper", 2021, 2.8, 23.6, "上海", "国六", 1, 19, "Cooper S 动力，原厂状态，适合城市代步。"],
  ["2016 MINI Cabrio 低价急出", "MINI", "Cooper", 2016, 9.2, 10.8, "重庆", "国五", 4, 67, "多处喷漆，排水槽需要检查，车商急售。"],
  ["2018 Mazda MX-5 RF 铂钢灰", "Mazda", "MX-5", 2018, 4.1, 26.8, "苏州", "国五", 2, 24, "RF 硬顶，素车，轮毂轻微剐蹭。"],
  ["2020 Mazda MX-5 软顶手动", "Mazda", "MX-5", 2020, 2.7, 31.5, "上海", "国六", 1, 16, "手动挡稀有，保养记录齐全，价格坚挺。"],
  ["2017 Mazda MX-5 RF 改装避震", "Mazda", "MX-5", 2017, 6.3, 22.9, "武汉", "国五", 2, 52, "改装短簧和排气，需重点看底盘托底。"],
  ["2016 Audi TT Roadster quattro", "Audi", "TT", 2016, 7.4, 23.8, "宁波", "国五", 2, 44, "quattro 版本，软顶开合正常，双离合保养待确认。"],
  ["2014 Audi TT Roadster 红色", "Audi", "TT", 2014, 9.8, 16.9, "天津", "国五", 4, 63, "车龄较老，内饰按键老化，右侧有钣金记录。"],
  ["2018 Audi TT Roadster 45TFSI", "Audi", "TT", 2018, 4.9, 29.8, "深圳", "国六", 1, 26, "一手车，原厂轮毂，保险记录良好。"],
  ["2012 Mercedes-Benz SLK200", "Mercedes-Benz", "SLK / SLC", 2012, 10.6, 13.8, "青岛", "国四", 3, 72, "硬顶机构动作慢，需检查液压油缸。"],
  ["2015 Mercedes-Benz SLK260 豪华", "Mercedes-Benz", "SLK / SLC", 2015, 7.2, 21.6, "杭州", "国五", 2, 39, "车况整洁，顶棚开合顺畅，前杠喷漆。"],
  ["2018 Mercedes-Benz SLC260", "Mercedes-Benz", "SLK / SLC", 2018, 4.3, 29.5, "北京", "国五", 1, 25, "末期款，配置较高，保养记录完整。"],
  ["2017 Porsche 911 Carrera Cabriolet", "Porsche", "911", 2017, 4.5, 105.8, "上海", "国五", 2, 33, "选装运动排气，前唇托底痕迹，需要检测。"],
  ["2020 Porsche 911 Carrera S Cabriolet", "Porsche", "911", 2020, 2.4, 158.8, "深圳", "国六", 1, 20, "992 代，一手，原版原漆，价格偏高。"],
  ["2014 Porsche 911 Targa 4", "Porsche", "911", 2014, 6.9, 92.5, "广州", "国五", 3, 47, "Targa 结构稀有，顶棚机构需专业检测。"],
  ["2017 BMW 220i Convertible", "BMW", "2 Series", 2017, 6.5, 17.8, "成都", "国五", 2, 35, "后驱四座敞篷，软顶和底盘状态较好。"],
  ["2019 BMW 225i Convertible M", "BMW", "2 Series", 2019, 3.9, 23.9, "南京", "国六", 1, 21, "M 套件，一手车，轮胎刚更换。"],
  ["2016 BMW 2 系敞篷 低价", "BMW", "2 Series", 2016, 8.8, 13.5, "长沙", "国五", 4, 61, "多任车主，左后翼子板钣金，价格明显低于市场。"],
  ["2022 MINI Cooper Cabrio 米色软顶", "MINI", "Cooper", 2022, 1.9, 24.8, "厦门", "国六", 1, 15, "精品一手，软顶成色好，女生通勤使用。"],
  ["2019 BMW Z4 sDrive25i 蓝色", "BMW", "Z4", 2019, 4.4, 31.2, "西安", "国六", 2, 29, "轻微剐蹭，4S 保养到 2023 年。"],
  ["2015 Audi TT Roadster 车商自营", "Audi", "TT", 2015, 8.1, 19.6, "合肥", "国五", 3, 55, "有改色备案，软顶边缘磨损，车价偏低。"],
  ["2018 Mercedes-Benz SLC300", "Mercedes-Benz", "SLK / SLC", 2018, 5.2, 33.8, "苏州", "国五", 1, 28, "动力版本较好，硬顶无异响，保养记录齐。"],
  ["2021 Porsche 718 Boxster T", "Porsche", "718", 2021, 1.8, 72.5, "宁波", "国六", 1, 23, "Boxster T，配置稀有，价格略高但车况好。"],
  ["2020 Mazda MX-5 RF 珍珠白", "Mazda", "MX-5", 2020, 3.4, 29.9, "广州", "国六", 1, 18, "素车，原厂保养，RF 顶棚安静。"],
  ["2018 BMW 225i Convertible 红色", "BMW", "2 Series", 2018, 5.1, 20.8, "上海", "国五", 2, 32, "软顶无漏水，后排使用少，内饰正常磨损。"],
  ["2013 Mercedes-Benz SLK350 V6", "Mercedes-Benz", "SLK / SLC", 2013, 8.6, 24.8, "大连", "国四", 3, 58, "V6 版本稀有，发动机状态好，迁入政策需确认。"]
];

const listingCities = ["上海", "北京", "广州", "深圳", "杭州", "成都", "南京", "苏州", "宁波", "厦门", "武汉", "西安"];
const colorWords = ["黑色", "白色", "银色", "红色", "蓝色", "灰色", "米色软顶", "深色内饰"];
const conditionTexts = [
  "本地牌照，维保记录较完整，软顶开合正常，外观有少量补漆。",
  "个人一手通勤使用，内饰磨损轻微，建议复查保险记录和底盘。",
  "车商整备后上架，轮胎年份偏老，敞篷排水孔需要现场测试。",
  "价格低于同款均值，多任车主，建议重点排查事故和调表风险。",
  "精品车况描述较完整，发动机变速箱状态稳定，价格略高可谈。",
  "有轻度改装痕迹，需确认备案、年检影响和还原成本。"
];

const generatedListings: ListingSeed[] = carModels.flatMap((car, carIndex) =>
  Array.from({ length: 8 }, (_, itemIndex) => {
    const year = 2015 + ((carIndex + itemIndex) % 9);
    const age = new Date().getFullYear() - year;
    const mileage = Number(Math.max(1.2, age * 0.78 + ((itemIndex % 4) * 0.9)).toFixed(1));
    const priceRatio = 0.22 + ((year - 2015) / 8) * 0.58 + (itemIndex % 3) * 0.04;
    const price = Number((car.usedPriceMin + (car.usedPriceMax - car.usedPriceMin) * Math.min(priceRatio, 0.92)).toFixed(1));
    const city = listingCities[(carIndex * 2 + itemIndex) % listingCities.length];
    const ownerCount = 1 + ((carIndex + itemIndex) % 4);
    const riskScore = Math.min(86, 18 + age * 4 + ownerCount * 5 + (itemIndex % 5) * 3);
    const condition = conditionTexts[(carIndex + itemIndex) % conditionTexts.length];
    const color = colorWords[(carIndex + itemIndex) % colorWords.length];

    const listing: ListingSeed = [
      `${year} ${car.brand} ${car.modelName} ${color}`,
      car.brand,
      car.series,
      year,
      mileage,
      price,
      city,
      year >= 2020 ? "国六" : year >= 2015 ? "国五" : "国四",
      ownerCount,
      riskScore,
      condition
    ];

    return listing;
  })
);

const allListings = [...baseListings, ...generatedListings];

const policies = [
  {
    city: "上海",
    title: "国六排放优先，外牌转入需核验排放和车辆状态",
    content:
      "上海二手车迁入通常需要满足本地环保排放要求，新能源和沪牌额度另按现行规则办理。购买外地敞篷车前，应先确认车辆排放阶段、环保信息公开编号和转籍路径。",
    source: "上海市交通与生态环境公开政策整理"
  },
  {
    city: "北京",
    title: "小客车指标约束强，外迁外转需提前确认",
    content:
      "北京对小客车指标管理严格，二手车购买前应确认指标、排放和车辆登记限制。老款国四、国五敞篷车尤其需要先核验是否可迁入和上牌。",
    source: "北京市小客车指标与环保政策整理"
  },
  {
    city: "广州",
    title: "中小客车指标和排放并行核验",
    content:
      "广州购买二手燃油敞篷车需关注指标获取方式、迁入排放标准和车辆年检记录。热门敞篷车多为外地车源，建议先查档再付定金。",
    source: "广州市交通运输政策整理"
  },
  {
    city: "深圳",
    title: "指标、排放和过户资料需要同步确认",
    content:
      "深圳二手车交易需关注小汽车指标、排放迁入要求和过户资料完整度。高价性能敞篷车建议做保险、维保和司法查封三项核验。",
    source: "深圳市交通运输政策整理"
  },
  {
    city: "杭州",
    title: "区域指标和环保标准影响成交周期",
    content:
      "杭州用户购买外地二手敞篷车前，应确认当地指标政策、车辆排放和转入手续。国五及更老车型可能面临迁入或检测限制。",
    source: "杭州市交通与生态环境政策整理"
  },
  {
    city: "成都",
    title: "迁入门槛相对友好，但仍需核验排放信息",
    content:
      "成都二手车上牌需按当地机动车登记与环保要求办理。购买车龄较长的 SLK、TT 等车型，应先核验环保清单和车辆档案。",
    source: "成都市车辆管理公开信息整理"
  }
];

const articles = [
  {
    title: "买二手敞篷车，为什么一定要查排水槽",
    slug: "convertible-drainage-check",
    category: "避坑",
    summary: "软顶车最容易被忽视的问题不是顶棚外观，而是排水系统是否堵塞。",
    tags: j(["软顶", "漏水", "验车"]),
    content:
      "敞篷车顶棚并不是完全靠外层布面防水，很多车型依赖排水槽和排水管把雨水导走。排水堵塞会导致地毯潮湿、控制模块进水、车内霉味和电气故障。看车时应浇水测试软顶边缘、A 柱、后窗和座椅后方，并抬起脚垫检查地毯是否潮湿。"
  },
  {
    title: "疑似低价敞篷车通常低在哪里",
    slug: "cheap-convertible-risk",
    category: "行情",
    summary: "低价不一定不能买，但必须知道它为什么低。",
    tags: j(["行情", "低价", "风险"]),
    content:
      "敞篷车低于市场价常见原因包括多任车主、事故修复、敞篷机构故障、排放迁入受限、改装还原成本高、保养记录缺失。真正值得看的低价车通常能解释价格原因，并提供完整照片、保险记录和检测报告。"
  },
  {
    title: "硬顶敞篷并不一定更省心",
    slug: "hardtop-convertible-maintenance",
    category: "养护",
    summary: "硬顶隔音更好，但液压和限位系统维修成本通常更高。",
    tags: j(["硬顶", "维修", "SLK"]),
    content:
      "硬顶敞篷车的优势是隔音、密封和安全感，但复杂机构也带来更高维修成本。奔驰 SLK/SLC、部分老款硬顶车需要检查液压油缸、限位开关、顶棚锁扣、后备厢隔板传感器和开合过程异响。"
  },
  {
    title: "第一次买敞篷车，预算应该怎么留",
    slug: "first-convertible-budget",
    category: "买车建议",
    summary: "成交价不是总成本，整备、保险、轮胎和检测都要提前预留。",
    tags: j(["预算", "新手", "整备"]),
    content:
      "二手敞篷车建议至少预留成交价 8%-15% 作为第一年整备预算。高性能车型还要单独计算轮胎、刹车、保险和大保养。预算紧张时，不建议把所有钱都压在车价上，应优先选择车况透明、年份更近、维修资源更丰富的车型。"
  }
];

async function main() {
  await prisma.aiReport.deleteMany();
  await prisma.priceSnapshot.deleteMany();
  await prisma.carListing.deleteMany();
  await prisma.article.deleteMany();
  await prisma.policy.deleteMany();
  await prisma.carModel.deleteMany();

  await prisma.carModel.createMany({ data: carModels });

  await prisma.carListing.createMany({
    data: allListings.map((item, index) => ({
      title: item[0],
      brand: item[1],
      series: item[2],
      year: item[3],
      mileage: item[4],
      price: item[5],
      city: item[6],
      source: index % 3 === 0 ? "车商展厅" : index % 3 === 1 ? "个人车源" : "平台采集",
      sourceUrl: `https://example.com/listings/${index + 1}`,
      emissionStandard: item[7],
      ownerCount: item[8],
      accidentText: item[10],
      description: item[10],
      riskScore: item[9],
      aiSummary:
        item[9] >= 60
          ? "价格低但风险较高，建议先查维保和事故记录。"
          : item[9] >= 40
            ? "车况存在可谈空间，需重点检查敞篷机构和底盘。"
            : "车况描述较健康，可进入看车清单。",
      fetchedAt: daysAgo(index % 6)
    }))
  });

  const snapshots = carModels.flatMap((car, carIndex) => {
    const base = (car.usedPriceMin + car.usedPriceMax) / 2;
    return Array.from({ length: 30 }, (_, dayIndex) => {
      const drift = Math.sin((dayIndex + carIndex) / 4) * 1.4;
      const spread = 3.2 + (carIndex % 3) * 0.8;
      const avgPrice = Number((base + drift + (29 - dayIndex) * 0.05).toFixed(1));
      return {
        brand: car.brand,
        series: car.series,
        year: 0,
        avgPrice,
        minPrice: Number((avgPrice - spread).toFixed(1)),
        maxPrice: Number((avgPrice + spread + 1.8).toFixed(1)),
        listingCount: 9 + ((dayIndex + carIndex) % 12),
        date: daysAgo(29 - dayIndex)
      };
    });
  });

  await prisma.priceSnapshot.createMany({ data: snapshots });
  await prisma.policy.createMany({ data: policies });
  await prisma.article.createMany({ data: articles });

  console.log(`Seeded ${carModels.length} car models`);
  console.log(`Seeded ${allListings.length} listings`);
  console.log(`Seeded ${snapshots.length} price snapshots`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
