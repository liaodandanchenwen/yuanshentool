"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

interface TeamData {
  name: string
  characters: string[]
  description: string
  difficulty: "简单" | "中等" | "困难"
  tags: string[]
}

const t0Teams: TeamData[] = [
  {
    name: "水神雷神超绽放",
    characters: ["芙宁娜", "纳西妲", "雷电将军", "白术"],
    description: "当前版本最强综合队伍，芙宁娜提供全队增伤+治疗，纳西妲挂草触发超绽放，雷神引爆+充能循环，白术双草共鸣+奶盾。",
    difficulty: "困难",
    tags: ["超绽放", "全队增伤", "万金油"]
  },
  {
    name: "那维莱特蒸发队",
    characters: ["那维莱特", "芙宁娜", "万叶", "班尼特"],
    description: "那维莱特超高倍率重击配合芙宁娜叠层增伤，万叶聚怪减抗，班尼特攻击加成。对单对群均有极强表现。",
    difficulty: "困难",
    tags: ["蒸发", "站场输出", "高爆发"]
  },
  {
    name: "基尼奇燃烧队",
    characters: ["基尼奇", "贝内特", "香菱", "万叶"],
    description: "纳塔新角色基尼奇配合火系双C，利用燃烧+烈绽放机制打出超高伤害，万叶提供聚怪减抗。",
    difficulty: "中等",
    tags: ["燃烧", "纳塔角色", "高伤害"]
  },
  {
    name: "玛拉妮激化队",
    characters: ["玛拉妮", "纳西妲", "雷电将军", "钟离"],
    description: "玛拉妮独特的水草联动机制配合激化反应，钟离提供护盾保护脆皮站场。",
    difficulty: "中等",
    tags: ["激化", "纳塔角色", "新机制"]
  },
]

const t1Teams: TeamData[] = [
  {
    name: "胡桃蒸发队",
    characters: ["胡桃", "夜兰", "行秋", "钟离"],
    description: "经典双水蒸发体系，夜兰行秋提供稳定挂水，胡桃半血状态下爆发极高。钟离护盾保证生存。",
    difficulty: "中等",
    tags: ["蒸发", "经典队伍", "稳定"]
  },
  {
    name: "雷九万叶",
    characters: ["雷电将军", "九条裟罗", "万叶", "班尼特"],
    description: "雷神站场输出，九条提供雷伤加成，万叶减抗扩散，班尼特攻击力加成。爆发期伤害极高。",
    difficulty: "中等",
    tags: ["雷系", "爆发", "速切"]
  },
  {
    name: "甘雨永冻队",
    characters: ["甘雨", "莫娜", "温迪", "迪奥娜"],
    description: "传统永冻体系，温迪聚怪+甘雨重击清场，莫娜提供增伤，迪奥娜护盾治疗。",
    difficulty: "简单",
    tags: ["永冻", "聚怪", "经典"]
  },
  {
    name: "艾尔海森激化",
    characters: ["艾尔海森", "纳西妲", "北斗", "久岐忍"],
    description: "双草激化核心，艾尔海森高频挂草配合激化反应，北斗提供减伤与副C输出。",
    difficulty: "中等",
    tags: ["激化", "草系", "高频"]
  },
  {
    name: "希格雯蒸发队",
    characters: ["希格雯", "班尼特", "香菱", "万叶"],
    description: "希格雯独特的治疗型输出机制，配合火系反应打蒸发，万叶聚怪减抗。",
    difficulty: "简单",
    tags: ["蒸发", "治疗", "枫丹"]
  },
]

const f2pTeams: TeamData[] = [
  {
    name: "国家队",
    characters: ["香菱", "班尼特", "行秋", "重云"],
    description: "最经典的四星阵容，香菱锁面板高倍率输出，行秋挂水蒸发，班尼特攻击加成，重云提供冰附魔。",
    difficulty: "简单",
    tags: ["四星", "蒸发", "经典"]
  },
  {
    name: "雷国家队",
    characters: ["香菱", "班尼特", "行秋", "菲谢尔"],
    description: "国家队变体，菲谢尔替换重云提供更多单体伤害，适合对单场景。",
    difficulty: "简单",
    tags: ["四星", "超载", "万金油"]
  },
  {
    name: "砂糖武装",
    characters: ["砂糖", "北斗", "菲谢尔", "行秋"],
    description: "砂糖站场驾驶，北斗菲谢尔提供后台雷伤，行秋挂水形成感电。操作简单伤害可观。",
    difficulty: "简单",
    tags: ["四星", "感电", "简单"]
  },
  {
    name: "纯火融化",
    characters: ["香菱", "班尼特", "凯亚", "罗莎莉亚"],
    description: "双冰挂冰配合香菱锅巴融化，凯亚罗莎莉亚后台冰伤也很可观。",
    difficulty: "简单",
    tags: ["四星", "融化", "稳定"]
  },
  {
    name: "物理超导",
    characters: ["雷泽", "菲谢尔", "凯亚", "迪奥娜"],
    description: "雷泽物理站场，超导降物抗，迪奥娜提供护盾治疗与冰系共鸣。适合新手。",
    difficulty: "简单",
    tags: ["四星", "物理", "新手"]
  },
]

const beginnerTeams: TeamData[] = [
  {
    name: "主C+奶妈+盾+副C",
    characters: ["任意主C", "芭芭拉", "诺艾尔", "任意副C"],
    description: "最基础的队伍框架，芭芭拉提供治疗，诺艾尔提供护盾，主C站场输出，副C补充伤害。",
    difficulty: "简单",
    tags: ["入门", "生存", "通用"]
  },
  {
    name: "风系聚怪队",
    characters: ["任意风系", "香菱", "行秋", "班尼特"],
    description: "风系角色聚怪扩散，火水元素打反应。风主/砂糖/琳妮特均可作为风位。",
    difficulty: "简单",
    tags: ["入门", "聚怪", "扩散"]
  },
  {
    name: "草系萌新队",
    characters: ["草主", "柯莱", "菲谢尔", "芭芭拉"],
    description: "双草产种子，菲谢尔引爆超绽放，芭芭拉挂水+治疗。全员免费或低成本获取。",
    difficulty: "简单",
    tags: ["入门", "超绽放", "免费"]
  },
]

function TeamCard({ team, tier }: { team: TeamData; tier: string }) {
  const difficultyColor = {
    "简单": "bg-green-100 text-green-700",
    "中等": "bg-amber-100 text-amber-700",
    "困难": "bg-red-100 text-red-700",
  }

  const tierColor = {
    "T0": "bg-primary text-primary-foreground",
    "T1": "bg-accent text-accent-foreground",
    "平民": "bg-secondary text-secondary-foreground",
    "萌新": "bg-muted text-muted-foreground",
  }

  return (
    <div className="rounded-lg border border-border p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className={tierColor[tier as keyof typeof tierColor] || ""}>{tier}</Badge>
          <h5 className="font-semibold text-foreground">{team.name}</h5>
        </div>
        <Badge variant="outline" className={difficultyColor[team.difficulty]}>
          {team.difficulty}
        </Badge>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {team.characters.map((char, idx) => (
          <span key={idx} className="text-sm px-2 py-1 rounded bg-secondary/70 text-secondary-foreground">
            {char}
          </span>
        ))}
      </div>
      
      <p className="text-sm text-muted-foreground leading-relaxed">
        {team.description}
      </p>
      
      <div className="flex flex-wrap gap-1">
        {team.tags.map((tag, idx) => (
          <Badge key={idx} variant="outline" className="text-xs">
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  )
}

export function AbyssTeams() {
  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl text-foreground">深渊配队推荐</CardTitle>
        <CardDescription>纳塔版本强势阵容与平民配队整理</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* T0 阵容 */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Badge className="bg-primary text-primary-foreground text-sm px-3 py-1">T0</Badge>
            <h3 className="font-semibold text-foreground">顶级强势阵容</h3>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {t0Teams.map((team, idx) => (
              <TeamCard key={idx} team={team} tier="T0" />
            ))}
          </div>
        </section>

        <Separator />

        {/* T1 阵容 */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Badge className="bg-accent text-accent-foreground text-sm px-3 py-1">T1</Badge>
            <h3 className="font-semibold text-foreground">主流强力阵容</h3>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {t1Teams.map((team, idx) => (
              <TeamCard key={idx} team={team} tier="T1" />
            ))}
          </div>
        </section>

        <Separator />

        {/* 平民阵容 */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary" className="text-sm px-3 py-1">平民</Badge>
            <h3 className="font-semibold text-foreground">无五星阵容</h3>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {f2pTeams.map((team, idx) => (
              <TeamCard key={idx} team={team} tier="平民" />
            ))}
          </div>
        </section>

        <Separator />

        {/* 萌新阵容 */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="outline" className="text-sm px-3 py-1">萌新</Badge>
            <h3 className="font-semibold text-foreground">新手入门阵容</h3>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {beginnerTeams.map((team, idx) => (
              <TeamCard key={idx} team={team} tier="萌新" />
            ))}
          </div>
        </section>

        {/* 说明 */}
        <div className="rounded-lg bg-secondary/50 p-4 text-sm text-muted-foreground space-y-2">
          <p className="font-medium text-foreground">配队说明</p>
          <ul className="space-y-1">
            <li>• T0/T1 评级基于 5.x 纳塔版本深渊环境</li>
            <li>• 实际配队应根据深渊 buff 和怪物属性灵活调整</li>
            <li>• 平民阵容主要指纯四星或低命四星配置</li>
            <li>• 萌新阵容适合冒险等级 45 以下玩家过渡</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
