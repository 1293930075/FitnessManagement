// 静态配置数据：使用普通脚本引入，兼容直接打开 index.html。
window.fitnessData = {
  "profile": {
    "sex": "male",
    "age": 32,
    "heightCm": 176,
    "weightKg": 83.75,
    "activity": "久坐，规律力量训练",
    "maintenanceFactor": 1.5
  },
  "cycle": {
    "pattern": [
      "high",
      "low",
      "low",
      "low"
    ],
    "weeks": 4,
    "description": "1天高碳 + 3天低碳，连续滚动；第1周周一为高碳起点"
  },
  "nutrition": {
    "high": {
      "carbsPerKg": [
        4,
        8
      ],
      "proteinPerKg": [
        1,
        1.5
      ],
      "fatPerKg": 0.5,
      "exampleCarbsPerKg": 5,
      "exampleProteinPerKg": 1.5
    },
    "low": {
      "carbsPerKg": [
        1,
        1.5
      ],
      "proteinPerKg": [
        1.5,
        2.5
      ],
      "fatPerKg": 1,
      "exampleCarbsPerKg": 1.5,
      "exampleProteinPerKg": 2.25
    },
    "fatMeaning": "全天总脂肪，包含肉、蛋、坚果和烹调油",
    "exampleNote": "范围按当前83.75kg计算。餐单示例采用高碳5g/kg碳水、1.5g/kg蛋白质；低碳1.5g/kg碳水、2.25g/kg蛋白质。范围内不同组合的热量不同，不把上下限同时当作固定目标。"
  },
  "tabs": [
    {
      "id": "plan",
      "label": "周计划"
    },
    {
      "id": "macro",
      "label": "宏量规则"
    },
    {
      "id": "food",
      "label": "食材速查"
    },
    {
      "id": "notes",
      "label": "执行要点"
    }
  ],
  "foodDatabase": {
    "rice": {
      "name": "大米饭",
      "state": "熟重",
      "kcal": 130,
      "pro": 2.69,
      "carb": 28.17,
      "fat": 0.28,
      "sourceUrl": "https://fdc.nal.usda.gov/food-details/168878/nutrients"
    },
    "sweetPotato": {
      "name": "水煮红薯（去皮）",
      "state": "熟重",
      "kcal": 76,
      "pro": 1.37,
      "carb": 17.72,
      "fat": 0.14,
      "sourceUrl": "https://fdc.nal.usda.gov/food-details/168484/nutrients"
    },
    "chicken": {
      "name": "去皮鸡胸肉",
      "state": "熟重",
      "kcal": 165,
      "pro": 31.02,
      "carb": 0,
      "fat": 3.57,
      "sourceUrl": "https://www.nationalchickencouncil.org/nutrition-health/"
    },
    "egg": {
      "name": "水煮全蛋（去壳）",
      "state": "可食部",
      "kcal": 155,
      "pro": 12.58,
      "carb": 1.12,
      "fat": 10.61,
      "sourceUrl": "https://www.delta.com/content/dam/delta-www/pdfs/sky-club/nutrition-2014/HardBoiledEggs.pdf"
    },
    "salmon": {
      "name": "三文鱼（无额外用油烤制）",
      "state": "熟重",
      "kcal": 206,
      "pro": 22.1,
      "carb": 0,
      "fat": 12.35,
      "sourceUrl": "https://fdc.nal.usda.gov/food-details/175168/nutrients"
    },
    "broccoli": {
      "name": "水煮西兰花（沥水）",
      "state": "熟重",
      "kcal": 35,
      "pro": 2.38,
      "carb": 7.18,
      "fat": 0.41,
      "sourceUrl": "https://fdc.nal.usda.gov/food-details/168510/nutrients"
    },
    "banana": {
      "name": "香蕉（去皮）",
      "state": "可食部",
      "kcal": 89,
      "pro": 1.09,
      "carb": 22.84,
      "fat": 0.33,
      "sourceUrl": "https://fdc.nal.usda.gov/food-details/173944/nutrients"
    },
    "almonds": {
      "name": "杏仁",
      "state": "可食部",
      "kcal": 579,
      "pro": 21.15,
      "carb": 21.55,
      "fat": 49.93,
      "sourceUrl": "https://fdc.nal.usda.gov/food-details/170567/nutrients"
    },
    "oil": {
      "name": "橄榄油",
      "state": "实际用量",
      "kcal": 884,
      "pro": 0,
      "carb": 0,
      "fat": 100,
      "sourceUrl": "https://en.wikipedia.org/wiki/Olive_oil"
    },
    "potato": {
      "name": "水煮土豆（去皮）",
      "state": "熟重",
      "kcal": 86,
      "pro": 1.71,
      "carb": 20.01,
      "fat": 0.1,
      "sourceUrl": "https://fdc.nal.usda.gov/food-details/170440/nutrients"
    },
    "rawRice": {
      "name": "生大米",
      "state": "生重",
      "kcal": 365,
      "pro": 7.13,
      "carb": 79.95,
      "fat": 0.66,
      "sourceUrl": "https://fdc.nal.usda.gov/food-details/168877/nutrients"
    },
    "rawChicken": {
      "name": "生去皮鸡胸肉",
      "state": "生重",
      "kcal": 120,
      "pro": 22.5,
      "carb": 0,
      "fat": 2.62,
      "sourceUrl": "https://fdc.nal.usda.gov/food-details/171077/nutrients"
    },
    "rawPotato": {
      "name": "生土豆（可食部）",
      "state": "生重",
      "kcal": 77,
      "pro": 2.05,
      "carb": 17.49,
      "fat": 0.09,
      "sourceUrl": "https://fdc.nal.usda.gov/food-details/170026/nutrients"
    }
  },
  "mealPlans": {
    "high": [
      {
        "slot": "breakfast",
        "name": "早餐",
        "foods": [
          {
            "food": "staple",
            "share": 0.22
          },
          {
            "food": "egg",
            "grams": 100
          },
          {
            "food": "chicken",
            "share": 0.2
          }
        ]
      },
      {
        "slot": "lunch",
        "name": "午餐",
        "foods": [
          {
            "food": "staple",
            "share": 0.38
          },
          {
            "food": "chicken",
            "share": 0.5
          },
          {
            "food": "broccoli",
            "grams": 200
          },
          {
            "food": "oil",
            "share": 0.5
          }
        ]
      },
      {
        "slot": "snack",
        "name": "下午加餐",
        "foods": [
          {
            "food": "sweetPotato",
            "grams": 200
          },
          {
            "food": "chicken",
            "share": 0.3
          }
        ]
      },
      {
        "slot": "pre",
        "name": "训前水果",
        "foods": [
          {
            "food": "banana",
            "grams": 150
          }
        ]
      },
      {
        "slot": "dinner",
        "name": "训练后晚餐",
        "foods": [
          {
            "food": "staple",
            "share": 0.4
          },
          {
            "food": "salmon",
            "grams": 100
          },
          {
            "food": "broccoli",
            "grams": 200
          },
          {
            "food": "oil",
            "share": 0.5
          }
        ]
      }
    ],
    "low": [
      {
        "slot": "breakfast",
        "name": "早餐",
        "foods": [
          {
            "food": "staple",
            "share": 0.2
          },
          {
            "food": "egg",
            "grams": 100
          },
          {
            "food": "chicken",
            "share": 0.15
          }
        ]
      },
      {
        "slot": "lunch",
        "name": "午餐",
        "foods": [
          {
            "food": "staple",
            "share": 0.4
          },
          {
            "food": "chicken",
            "share": 0.5
          },
          {
            "food": "broccoli",
            "grams": 200
          },
          {
            "food": "oil",
            "share": 0.5
          }
        ]
      },
      {
        "slot": "snack",
        "name": "下午加餐",
        "foods": [
          {
            "food": "chicken",
            "share": 0.35
          },
          {
            "food": "almonds",
            "grams": 20
          }
        ]
      },
      {
        "slot": "pre",
        "name": "训前水果",
        "foods": [
          {
            "food": "banana",
            "grams": 80
          }
        ]
      },
      {
        "slot": "dinner",
        "name": "训练后晚餐",
        "foods": [
          {
            "food": "staple",
            "share": 0.4
          },
          {
            "food": "salmon",
            "grams": 180
          },
          {
            "food": "broccoli",
            "grams": 200
          },
          {
            "food": "oil",
            "share": 0.5
          }
        ]
      }
    ]
  },
  "trainingWeek": [
    {
      "label": "周一",
      "name": "腿 + 臀",
      "isRest": false,
      "isWeekend": false,
      "exercises": [
        {
          "name": "杠铃深蹲",
          "sets": "4组 × 5–8次"
        },
        {
          "name": "罗马尼亚硬拉",
          "sets": "3组 × 8–10次"
        },
        {
          "name": "腿举",
          "sets": "3组 × 10–12次"
        },
        {
          "name": "腿弯举",
          "sets": "3组 × 10–15次"
        }
      ],
      "tip": "腿日优先保证力量训练质量。若恰逢低碳日，把餐单中的米饭和水果放在训练前后，不为追重量追加训练量。"
    },
    {
      "label": "周二",
      "name": "背 + 二头",
      "isRest": false,
      "isWeekend": false,
      "exercises": [
        {
          "name": "引体向上",
          "sets": "3组 × 6–10次，可用辅助"
        },
        {
          "name": "杠铃划船",
          "sets": "3组 × 8–10次"
        },
        {
          "name": "坐姿拉力器下拉",
          "sets": "3组 × 10–12次"
        },
        {
          "name": "杠铃弯举",
          "sets": "3组 × 10–12次"
        },
        {
          "name": "锤式弯举",
          "sets": "2组 × 12–15次"
        }
      ],
      "tip": "先做背部复合动作，再做二头。每组保留1–3次余力；低碳日若连续掉力量，先检查恢复和全天进食。"
    },
    {
      "label": "周三",
      "name": "肩 + 腹",
      "isRest": false,
      "isWeekend": false,
      "exercises": [
        {
          "name": "哑铃肩推",
          "sets": "3组 × 8–12次"
        },
        {
          "name": "哑铃侧平举",
          "sets": "3组 × 12–15次"
        },
        {
          "name": "俯身飞鸟（后束）",
          "sets": "3组 × 12–15次"
        },
        {
          "name": "卷腹",
          "sets": "3组 × 12–20次"
        },
        {
          "name": "平板支撑",
          "sets": "2组 × 30–60秒"
        }
      ],
      "tip": "肩部和核心以动作稳定为先。今天按滚动周期安排高或低碳，不再设中碳日。"
    },
    {
      "label": "周四",
      "name": "胸 + 三头",
      "isRest": false,
      "isWeekend": false,
      "exercises": [
        {
          "name": "杠铃卧推",
          "sets": "3组 × 5–8次"
        },
        {
          "name": "上斜哑铃卧推",
          "sets": "3组 × 8–12次"
        },
        {
          "name": "绳索夹胸",
          "sets": "2组 × 12–15次"
        },
        {
          "name": "窄距卧推",
          "sets": "2组 × 8–12次"
        },
        {
          "name": "绳索下压（三头）",
          "sets": "3组 × 10–15次"
        }
      ],
      "tip": "不因明天休息而堆叠训练量。推举时保持动作稳定，疲劳明显时减少辅助动作组数。"
    },
    {
      "label": "周五",
      "name": "休息 + 恢复",
      "isRest": true,
      "isWeekend": false,
      "exercises": [],
      "tip": "周五固定休息，不安排力量或正式有氧。高低碳照周期走；第一周周五虽是休息日，仍是高碳日。"
    },
    {
      "label": "周六",
      "name": "腿臀（轻量）",
      "isRest": false,
      "isWeekend": true,
      "exercises": [
        {
          "name": "腿举",
          "sets": "3组 × 10–12次，保留余力"
        },
        {
          "name": "保加利亚分腿蹲",
          "sets": "2组 × 8–10次 / 侧"
        },
        {
          "name": "臀推",
          "sets": "3组 × 10–12次"
        },
        {
          "name": "腿弯举",
          "sets": "2组 × 12–15次"
        }
      ],
      "tip": "周一还会练腿，今天用较轻训练量。双练时早间做轻松有氧，晚间先力量后短有氧，不把两次有氧都做成高强度。"
    },
    {
      "label": "周日",
      "name": "上肢补练（轻量）",
      "isRest": false,
      "isWeekend": true,
      "exercises": [
        {
          "name": "单臂哑铃划船",
          "sets": "3组 × 10–12次 / 侧"
        },
        {
          "name": "坐姿拉力器下拉",
          "sets": "2组 × 10–12次"
        },
        {
          "name": "哑铃侧平举",
          "sets": "3组 × 12–15次"
        },
        {
          "name": "俯身飞鸟（后束）",
          "sets": "2组 × 12–15次"
        }
      ],
      "tip": "保留体力迎接周一腿日，上肢补练不追力竭。若疲劳累积，优先减掉晨间有氧，并将页面切换为周末仅晚练。"
    }
  ],
  "noteSections": [
    {
      "title": "称重与进餐",
      "items": [
        {
          "key": "熟重",
          "val": "米饭、水煮土豆、红薯、鸡胸肉、鱼和西兰花均按做熟后的可食重量称。生重等价表仅供核对；煮饭含水量和肉类失水不同，不能统一用固定倍数换算。"
        },
        {
          "key": "全天计入",
          "val": "米饭和土豆中的蛋白质也计入全天蛋白；蔬菜、香蕉、杏仁和鸡蛋中的碳水计入全天碳水。脂肪目标包含食物脂肪，油按页面计算出的实际克数称，酱料与额外食物另计。"
        },
        {
          "key": "时间",
          "val": "表内时间可随作息移动。训练后正常吃晚餐即可，不设必须30分钟内进食或睡前禁碳的硬性规则；先保证全天总量。"
        },
        {
          "key": "替换",
          "val": "低碳主食可直接切换熟米饭或去皮水煮土豆，页面会按碳水总目标重算主食、鸡胸和用油。烤土豆、炸土豆和薯泥不能套用水煮土豆的数值。"
        }
      ]
    },
    {
      "title": "训练与恢复",
      "items": [
        {
          "key": "周五",
          "val": "每周固定休息，高低碳仍按4天周期滚动；不为了高碳而临时补练。"
        },
        {
          "key": "双练",
          "val": "周末晨间20–30分钟轻松有氧，晚上力量后10–20分钟轻松有氧作为起点。双练不自动突破低碳范围；优先保证力量与恢复，有氧总量按疲劳下调。晨练不要求空腹，香蕉从当天总量拆分。"
        },
        {
          "key": "疲劳",
          "val": "双练是可选项。若持续乏力、睡眠变差、明显头晕或训练表现下降，先减少有氧并适当补充食物；症状持续时停止硬撑，咨询专业人员。"
        },
        {
          "key": "动作",
          "val": "每组保留1–3次余力，先确保动作质量。周末力量量下调，避免连续两天高训练量影响下周。"
        }
      ]
    },
    {
      "title": "2–3周后如何校准",
      "items": [
        {
          "key": "晨重",
          "val": "每周记录至少3–4次起床如厕后的体重，看7日均值，并结合腰围和训练表现。高碳后的水分上升不等于长脂肪。"
        },
        {
          "key": "起点",
          "val": "当前没有近期摄入记录，约2674kcal的维持估计只是起点，不把手表运动消耗直接加回餐单。"
        },
        {
          "key": "调整",
          "val": "执行2–3周后，若均重和腰围都无下降且份量记录可靠，可先每天减少约100–150kcal，再观察；每次只改一项。"
        },
        {
          "key": "恢复优先",
          "val": "若掉重较快同时力量、精力下降，先增加约100–200kcal并减少有氧；不用为了保持低碳标签而硬扛训练。"
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Mifflin–St Jeor 静息代谢估算公式",
      "url": "https://kin240.education.msu.edu/_files/KIN240_Handout_14.pdf"
    },
    {
      "title": "ISSN：运动与蛋白质摄入",
      "url": "https://link.springer.com/article/10.1186/s12970-017-0177-8"
    },
    {
      "title": "AIS：训练中的能量可用性",
      "url": "https://www.ausport.gov.au/ais/nutrition/energy-availability"
    },
    {
      "title": "USDA FoodData Central 食物成分数据库",
      "url": "https://fdc.nal.usda.gov/"
    }
  ],
  "muscleWikiSlugs": {
    "杠铃深蹲": "barbell-squat",
    "腿举": "leg-press",
    "罗马尼亚硬拉": "romanian-deadlift",
    "保加利亚分腿蹲": "bulgarian-split-squat",
    "腿弯举": "leg-curl",
    "臀推": "hip-thrust",
    "引体向上": "pull-up",
    "杠铃划船": "barbell-row",
    "坐姿拉力器下拉": "lat-pulldown",
    "单臂哑铃划船": "dumbbell-row",
    "杠铃弯举": "barbell-curl",
    "锤式弯举": "hammer-curl",
    "哑铃肩推": "dumbbell-shoulder-press",
    "哑铃侧平举": "lateral-raise",
    "俯身飞鸟（后束）": "rear-delt-fly",
    "卷腹": "crunch",
    "悬挂举腿": "hanging-leg-raise",
    "平板支撑": "plank",
    "杠铃卧推": "barbell-bench-press",
    "上斜哑铃卧推": "incline-dumbbell-press",
    "绳索夹胸": "cable-chest-fly",
    "下斜俯卧撑": "decline-push-up",
    "窄距卧推": "close-grip-bench-press",
    "绳索下压（三头）": "tricep-pushdown"
  },
  "foodGroups": [
    {
      "title": "主食与水果",
      "sub": "熟重与去皮可食部，分开标明",
      "keys": [
        "rice",
        "potato",
        "sweetPotato",
        "banana"
      ]
    },
    {
      "title": "蛋白质来源",
      "sub": "不使用蛋白粉，保留无乳糖食物",
      "keys": [
        "chicken",
        "egg",
        "salmon"
      ]
    },
    {
      "title": "蔬菜、坚果与油",
      "sub": "同样纳入全天热量与宏量",
      "keys": [
        "broccoli",
        "almonds",
        "oil"
      ]
    }
  ],
  "macroGuidance": [
    {
      "key": "high",
      "name": "高碳日",
      "text": "按体重设置碳水4–8g/kg、蛋白质1–1.5g/kg、全天总脂肪0.5g/kg。当前餐单示例取碳水5g/kg、蛋白质1.5g/kg；全部主食、肉鱼和蔬菜按熟重显示。"
    },
    {
      "key": "low",
      "name": "低碳日",
      "text": "按体重设置碳水1–1.5g/kg、蛋白质1.5–2.5g/kg、全天总脂肪1g/kg。当前餐单示例取碳水1.5g/kg、蛋白质2.25g/kg；主食可在米饭和水煮土豆之间切换。"
    },
    {
      "key": "fat",
      "name": "脂肪含义",
      "sub": "总脂肪包含食物本身脂肪",
      "progress": 100,
      "text": "脂肪目标是按当前体重计算的全天脂肪量。烹调油用量按总脂肪减去肉、鱼、鸡蛋、坚果和主食中的脂肪后确定，不能再额外加入整份脂肪目标。"
    },
    {
      "key": "weighing",
      "name": "生重等价量与实际餐单",
      "sub": "等价换算不等于全天必须吃的份量",
      "progress": 100,
      "text": "生米、生鸡胸或生土豆的等价量，分别假设全部碳水或蛋白质只由一种食物提供。实际餐单已合计米饭、蔬菜、鸡蛋等的营养，所以实际鸡胸和主食份量会不同。"
    }
  ],
  "macroCallout": "1高3低持续滚动，周五固定休息。双练也使用同一低碳范围，有氧总量以力量表现与恢复情况为准。餐单采用范围内的示例组合，先按2–3周晨重、腰围和恢复表现校准，未测得的维持热量只是估计。"
};
