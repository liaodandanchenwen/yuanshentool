"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

// 角色数据
const characters = [
  { name: "那维莱特", element: "水", weapon: "法器", region: "枫丹" },
  { name: "芙宁娜", element: "水", weapon: "单手剑", region: "枫丹" },
  { name: "钟离", element: "岩", weapon: "长柄武器", region: "璃月" },
  { name: "纳西妲", element: "草", weapon: "法器", region: "须弥" },
  { name: "雷电将军", element: "雷", weapon: "长柄武器", region: "稻妻" },
  { name: "万叶", element: "风", weapon: "单手剑", region: "稻妻" },
  { name: "夜兰", element: "水", weapon: "弓", region: "璃月" },
  { name: "胡桃", element: "火", weapon: "长柄武器", region: "璃月" },
  { name: "甘雨", element: "冰", weapon: "弓", region: "璃月" },
  { name: "魈", element: "风", weapon: "长柄武器", region: "璃月" },
  { name: "艾尔海森", element: "草", weapon: "单手剑", region: "须弥" },
  { name: "希格雯", element: "水", weapon: "弓", region: "枫丹" },
  { name: "千织", element: "岩", weapon: "单手剑", region: "稻妻" },
  { name: "闲云", element: "风", weapon: "法器", region: "璃月" },
  { name: "娜维娅", element: "岩", weapon: "双手剑", region: "枫丹" },
  { name: "林尼", element: "火", weapon: "弓", region: "枫丹" },
  { name: "莱欧斯利", element: "冰", weapon: "法器", region: "枫丹" },
  { name: "基尼奇", element: "草", weapon: "双手剑", region: "纳塔" },
  { name: "玛拉妮", element: "水", weapon: "法器", region: "纳塔" },
  { name: "希诺宁", element: "岩", weapon: "双手剑", region: "纳塔" },
  { name: "恰斯卡", element: "风", weapon: "弓", region: "纳塔" },
]

// 经验书需求表
const expRequired = [
  0, 1000, 1325, 1700, 2150, 2625, 3150, 3725, 4350, 5000,
  5700, 6450, 7225, 8050, 8925, 9825, 10750, 11725, 12725, 13775,
  14875, 16800, 18000, 19250, 20550, 21875, 23250, 24650, 26100, 27575,
  29100, 30650, 32250, 33875, 35550, 37250, 38975, 40750, 42575, 44425,
  46300, 50625, 52700, 54775, 56900, 59075, 61275, 63525, 65800, 68125,
  70475, 76500, 79050, 81650, 84275, 86950, 89650, 92400, 95175, 98000,
  100875, 108950, 112050, 115175, 118350, 121550, 124775, 128050, 131350, 134700,
  138075, 148700, 152375, 156100, 159875, 163700, 167575, 171500, 175475, 179500,
  183575, 216225, 243025, 273100, 306800, 344600, 386950, 434425, 487625, 547200,
]

// 摩拉需求
const moraForLevel: Record<string, number> = {
  "20": 24200,
  "40": 115800,
  "50": 116000,
  "60": 171000,
  "70": 239200,
  "80": 322400,
  "90": 684800,
}

// 突破材料需求
const ascensionMaterials = {
  "20": { boss: 0, gem1: 1, gem2: 0, gem3: 0, gem4: 0, local: 3, common1: 3, common2: 0, common3: 0 },
  "40": { boss: 2, gem1: 0, gem2: 3, gem3: 0, gem4: 0, local: 10, common1: 15, common2: 0, common3: 0 },
  "50": { boss: 4, gem1: 0, gem2: 6, gem3: 0, gem4: 0, local: 20, common1: 0, common2: 12, common3: 0 },
  "60": { boss: 8, gem1: 0, gem2: 0, gem3: 3, gem4: 0, local: 30, common1: 0, common2: 18, common3: 0 },
  "70": { boss: 12, gem1: 0, gem2: 0, gem3: 6, gem4: 0, local: 45, common1: 0, common2: 0, common3: 12 },
  "80": { boss: 20, gem1: 0, gem2: 0, gem3: 0, gem4: 6, local: 60, common1: 0, common2: 0, common3: 24 },
}

// 天赋材料需求
const talentMaterials: Record<number, { mora: number; common1: number; common2: number; common3: number; book1: number; book2: number; book3: number; boss: number; crown: number }> = {
  2: { mora: 12500, common1: 6, common2: 0, common3: 0, book1: 3, book2: 0, book3: 0, boss: 0, crown: 0 },
  3: { mora: 17500, common1: 0, common2: 3, common3: 0, book1: 0, book2: 2, book3: 0, boss: 0, crown: 0 },
  4: { mora: 25000, common1: 0, common2: 4, common3: 0, book1: 0, book2: 4, book3: 0, boss: 0, crown: 0 },
  5: { mora: 30000, common1: 0, common2: 6, common3: 0, book1: 0, book2: 6, book3: 0, boss: 0, crown: 0 },
  6: { mora: 37500, common1: 0, common2: 9, common3: 0, book1: 0, book2: 9, book3: 0, boss: 0, crown: 0 },
  7: { mora: 120000, common1: 0, common2: 0, common3: 4, book1: 0, book2: 0, book3: 4, boss: 1, crown: 0 },
  8: { mora: 260000, common1: 0, common2: 0, common3: 6, book1: 0, book2: 0, book3: 6, boss: 1, crown: 0 },
  9: { mora: 450000, common1: 0, common2: 0, common3: 9, book1: 0, book2: 0, book3: 12, boss: 2, crown: 0 },
  10: { mora: 700000, common1: 0, common2: 0, common3: 12, book1: 0, book2: 0, book3: 16, boss: 2, crown: 1 },
}

export function CharacterCalculator() {
  const [selectedCharacter, setSelectedCharacter] = useState(characters[0].name)
  const [currentLevel, setCurrentLevel] = useState(1)
  const [targetLevel, setTargetLevel] = useState(90)
  const [talentA, setTalentA] = useState({ current: 1, target: 10 })
  const [talentE, setTalentE] = useState({ current: 1, target: 10 })
  const [talentQ, setTalentQ] = useState({ current: 1, target: 10 })

  const character = characters.find(c => c.name === selectedCharacter) || characters[0]

  // 计算所需材料
  const materials = useMemo(() => {
    // 经验书计算
    let totalExp = 0
    for (let i = currentLevel; i < targetLevel; i++) {
      totalExp += expRequired[i] || 0
    }
    const heroWit = Math.ceil(totalExp / 20000) // 大英雄的经验
    const advExp = Math.ceil((totalExp % 20000) / 5000) // 冒险家的经验
    
    // 摩拉计算（等级+突破）
    let totalMora = Math.ceil(totalExp / 5) // 升级摩拉
    const ascensionLevels = ["20", "40", "50", "60", "70", "80"]
    for (const level of ascensionLevels) {
      if (currentLevel < parseInt(level) && targetLevel >= parseInt(level)) {
        totalMora += moraForLevel[level] || 0
      }
    }

    // 突破材料计算
    let totalBossMat = 0
    let totalGem1 = 0, totalGem2 = 0, totalGem3 = 0, totalGem4 = 0
    let totalLocal = 0
    let totalCommon1 = 0, totalCommon2 = 0, totalCommon3 = 0

    for (const level of ascensionLevels) {
      if (currentLevel < parseInt(level) && targetLevel >= parseInt(level)) {
        const mats = ascensionMaterials[level as keyof typeof ascensionMaterials]
        totalBossMat += mats.boss
        totalGem1 += mats.gem1
        totalGem2 += mats.gem2
        totalGem3 += mats.gem3
        totalGem4 += mats.gem4
        totalLocal += mats.local
        totalCommon1 += mats.common1
        totalCommon2 += mats.common2
        totalCommon3 += mats.common3
      }
    }

    // 天赋材料计算
    let talentMora = 0
    let talentCommon1 = 0, talentCommon2 = 0, talentCommon3 = 0
    let talentBook1 = 0, talentBook2 = 0, talentBook3 = 0
    let talentBoss = 0, crowns = 0

    const calculateTalentMats = (current: number, target: number) => {
      for (let i = current + 1; i <= target; i++) {
        const mats = talentMaterials[i]
        if (mats) {
          talentMora += mats.mora
          talentCommon1 += mats.common1
          talentCommon2 += mats.common2
          talentCommon3 += mats.common3
          talentBook1 += mats.book1
          talentBook2 += mats.book2
          talentBook3 += mats.book3
          talentBoss += mats.boss
          crowns += mats.crown
        }
      }
    }

    calculateTalentMats(talentA.current, talentA.target)
    calculateTalentMats(talentE.current, talentE.target)
    calculateTalentMats(talentQ.current, talentQ.target)

    totalMora += talentMora

    return {
      heroWit,
      advExp,
      totalMora,
      totalBossMat,
      totalGem1, totalGem2, totalGem3, totalGem4,
      totalLocal,
      totalCommon1: totalCommon1 + talentCommon1,
      totalCommon2: totalCommon2 + talentCommon2,
      totalCommon3: totalCommon3 + talentCommon3,
      talentBook1,
      talentBook2,
      talentBook3,
      talentBoss,
      crowns,
    }
  }, [currentLevel, targetLevel, talentA, talentE, talentQ])

  const elementColors: Record<string, string> = {
    "火": "bg-orange-100 text-orange-700",
    "水": "bg-blue-100 text-blue-700",
    "雷": "bg-purple-100 text-purple-700",
    "冰": "bg-cyan-100 text-cyan-700",
    "风": "bg-teal-100 text-teal-700",
    "岩": "bg-amber-100 text-amber-700",
    "草": "bg-green-100 text-green-700",
  }

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl text-foreground">角色养成材料计算器</CardTitle>
        <CardDescription>计算角色升级与天赋所需的全部材料</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 角色选择 */}
        <div className="space-y-2">
          <Label>选择角色</Label>
          <Select value={selectedCharacter} onValueChange={setSelectedCharacter}>
            <SelectTrigger>
              <SelectValue placeholder="选择角色" />
            </SelectTrigger>
            <SelectContent>
              {characters.map((char) => (
                <SelectItem key={char.name} value={char.name}>
                  <span className="flex items-center gap-2">
                    {char.name}
                    <Badge variant="outline" className={`text-xs ${elementColors[char.element] || ""}`}>
                      {char.element}
                    </Badge>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex gap-2 mt-2">
            <Badge variant="outline">{character.weapon}</Badge>
            <Badge variant="outline">{character.region}</Badge>
          </div>
        </div>

        {/* 等级设置 */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>当前等级</Label>
            <Input
              type="number"
              min={1}
              max={89}
              value={currentLevel}
              onChange={(e) => setCurrentLevel(Math.min(89, Math.max(1, parseInt(e.target.value) || 1)))}
            />
          </div>
          <div className="space-y-2">
            <Label>目标等级</Label>
            <Input
              type="number"
              min={2}
              max={90}
              value={targetLevel}
              onChange={(e) => setTargetLevel(Math.min(90, Math.max(2, parseInt(e.target.value) || 90)))}
            />
          </div>
        </div>

        {/* 天赋设置 */}
        <div className="space-y-3">
          <Label>天赋等级 (当前 → 目标)</Label>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground w-12">普攻</span>
              <Input
                type="number"
                min={1}
                max={9}
                value={talentA.current}
                onChange={(e) => setTalentA({ ...talentA, current: Math.min(9, Math.max(1, parseInt(e.target.value) || 1)) })}
                className="w-16"
              />
              <span className="text-muted-foreground">→</span>
              <Input
                type="number"
                min={2}
                max={10}
                value={talentA.target}
                onChange={(e) => setTalentA({ ...talentA, target: Math.min(10, Math.max(2, parseInt(e.target.value) || 10)) })}
                className="w-16"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground w-12">战技</span>
              <Input
                type="number"
                min={1}
                max={9}
                value={talentE.current}
                onChange={(e) => setTalentE({ ...talentE, current: Math.min(9, Math.max(1, parseInt(e.target.value) || 1)) })}
                className="w-16"
              />
              <span className="text-muted-foreground">→</span>
              <Input
                type="number"
                min={2}
                max={10}
                value={talentE.target}
                onChange={(e) => setTalentE({ ...talentE, target: Math.min(10, Math.max(2, parseInt(e.target.value) || 10)) })}
                className="w-16"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground w-12">爆发</span>
              <Input
                type="number"
                min={1}
                max={9}
                value={talentQ.current}
                onChange={(e) => setTalentQ({ ...talentQ, current: Math.min(9, Math.max(1, parseInt(e.target.value) || 1)) })}
                className="w-16"
              />
              <span className="text-muted-foreground">→</span>
              <Input
                type="number"
                min={2}
                max={10}
                value={talentQ.target}
                onChange={(e) => setTalentQ({ ...talentQ, target: Math.min(10, Math.max(2, parseInt(e.target.value) || 10)) })}
                className="w-16"
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* 材料清单 */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">所需材料清单</h4>
          
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-secondary/50 p-3 space-y-2">
              <h5 className="text-sm font-medium text-foreground">基础材料</h5>
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">摩拉</span>
                  <span className="font-medium">{materials.totalMora.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">大英雄的经验</span>
                  <span className="font-medium">{materials.heroWit}</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-secondary/50 p-3 space-y-2">
              <h5 className="text-sm font-medium text-foreground">突破材料</h5>
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">BOSS掉落</span>
                  <span className="font-medium">{materials.totalBossMat}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">特产材料</span>
                  <span className="font-medium">{materials.totalLocal}</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-secondary/50 p-3 space-y-2">
              <h5 className="text-sm font-medium text-foreground">元素宝石</h5>
              <div className="text-sm space-y-1">
                {materials.totalGem1 > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">碎屑</span>
                    <span className="font-medium">{materials.totalGem1}</span>
                  </div>
                )}
                {materials.totalGem2 > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">碎片</span>
                    <span className="font-medium">{materials.totalGem2}</span>
                  </div>
                )}
                {materials.totalGem3 > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">块</span>
                    <span className="font-medium">{materials.totalGem3}</span>
                  </div>
                )}
                {materials.totalGem4 > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">宝石</span>
                    <span className="font-medium">{materials.totalGem4}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-lg bg-secondary/50 p-3 space-y-2">
              <h5 className="text-sm font-medium text-foreground">天赋材料</h5>
              <div className="text-sm space-y-1">
                {materials.talentBook1 > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">天赋书·教导</span>
                    <span className="font-medium">{materials.talentBook1}</span>
                  </div>
                )}
                {materials.talentBook2 > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">天赋书·指引</span>
                    <span className="font-medium">{materials.talentBook2}</span>
                  </div>
                )}
                {materials.talentBook3 > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">天赋书·哲学</span>
                    <span className="font-medium">{materials.talentBook3}</span>
                  </div>
                )}
                {materials.talentBoss > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">周本材料</span>
                    <span className="font-medium">{materials.talentBoss}</span>
                  </div>
                )}
                {materials.crowns > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground text-primary font-medium">智识之冕</span>
                    <span className="font-bold text-primary">{materials.crowns}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 普通材料 */}
          <div className="rounded-lg bg-primary/5 border border-primary/20 p-3">
            <h5 className="text-sm font-medium text-foreground mb-2">普通敌人掉落</h5>
            <div className="grid grid-cols-3 gap-2 text-sm">
              {materials.totalCommon1 > 0 && (
                <div className="text-center p-2 rounded bg-background">
                  <div className="text-muted-foreground text-xs">灰色</div>
                  <div className="font-semibold">{materials.totalCommon1}</div>
                </div>
              )}
              {materials.totalCommon2 > 0 && (
                <div className="text-center p-2 rounded bg-background">
                  <div className="text-muted-foreground text-xs">绿色</div>
                  <div className="font-semibold">{materials.totalCommon2}</div>
                </div>
              )}
              {materials.totalCommon3 > 0 && (
                <div className="text-center p-2 rounded bg-background">
                  <div className="text-muted-foreground text-xs">蓝色</div>
                  <div className="font-semibold">{materials.totalCommon3}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
