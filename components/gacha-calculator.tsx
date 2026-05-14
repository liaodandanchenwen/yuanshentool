"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

export function GachaCalculator() {
  const [poolType, setPoolType] = useState<"limited" | "standard">("limited")
  const [pityCount, setPityCount] = useState(0)
  const [isGuaranteed, setIsGuaranteed] = useState(false)
  const [targetPulls, setTargetPulls] = useState(90)

  // 计算概率
  const calculateProbability = useMemo(() => {
    const baseProbability = poolType === "limited" ? 0.006 : 0.006
    const softPityStart = 74
    const hardPity = 90
    
    // 计算单抽出金概率
    const getSinglePullProbability = (currentPity: number) => {
      if (currentPity >= hardPity) return 1
      if (currentPity < softPityStart) return baseProbability
      // 软保底阶段概率提升
      return baseProbability + (currentPity - softPityStart + 1) * 0.06
    }

    // 计算 N 抽内出金概率
    const calculateGoldInNPulls = (pulls: number, startPity: number) => {
      let noGoldProbability = 1
      for (let i = 0; i < pulls; i++) {
        const currentPity = startPity + i
        if (currentPity >= hardPity) {
          noGoldProbability = 0
          break
        }
        const singleProb = getSinglePullProbability(currentPity)
        noGoldProbability *= (1 - singleProb)
      }
      return 1 - noGoldProbability
    }

    // 计算期望抽数
    const calculateExpectedPulls = (startPity: number) => {
      let expected = 0
      let remaining = 1
      for (let i = 1; i <= hardPity - startPity; i++) {
        const prob = getSinglePullProbability(startPity + i - 1)
        expected += i * prob * remaining
        remaining *= (1 - prob)
      }
      return Math.round(expected)
    }

    const expectedPulls = calculateExpectedPulls(pityCount)
    const goldInTargetPulls = calculateGoldInNPulls(targetPulls, pityCount)
    
    // 限定池歪不歪概率
    const getLimitedCharProbability = isGuaranteed ? 1 : 0.5
    const getUpInTargetPulls = goldInTargetPulls * getLimitedCharProbability

    return {
      expectedPulls,
      goldInTargetPulls: (goldInTargetPulls * 100).toFixed(2),
      getUpInTargetPulls: (getUpInTargetPulls * 100).toFixed(2),
      pullsToHardPity: hardPity - pityCount,
      softPityStarts: Math.max(0, softPityStart - pityCount),
      isInSoftPity: pityCount >= softPityStart,
      currentSinglePullProb: (getSinglePullProbability(pityCount) * 100).toFixed(2),
    }
  }, [poolType, pityCount, isGuaranteed, targetPulls])

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl text-foreground">抽卡概率计算器</CardTitle>
        <CardDescription>计算限定池/常驻池的出金概率与期望抽数</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 卡池选择 */}
        <Tabs value={poolType} onValueChange={(v) => setPoolType(v as "limited" | "standard")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="limited">限定池</TabsTrigger>
            <TabsTrigger value="standard">常驻池</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* 输入区域 */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="pity">已垫抽数</Label>
            <Input
              id="pity"
              type="number"
              min={0}
              max={89}
              value={pityCount}
              onChange={(e) => setPityCount(Math.min(89, Math.max(0, parseInt(e.target.value) || 0)))}
              placeholder="0-89"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="target">目标抽数</Label>
            <Input
              id="target"
              type="number"
              min={1}
              max={180}
              value={targetPulls}
              onChange={(e) => setTargetPulls(Math.min(180, Math.max(1, parseInt(e.target.value) || 1)))}
              placeholder="计算多少抽内出金"
            />
          </div>
        </div>

        {/* 大小保底状态 */}
        {poolType === "limited" && (
          <div className="flex items-center gap-4">
            <Label>当前状态</Label>
            <div className="flex gap-2">
              <Button
                variant={!isGuaranteed ? "default" : "outline"}
                size="sm"
                onClick={() => setIsGuaranteed(false)}
              >
                小保底
              </Button>
              <Button
                variant={isGuaranteed ? "default" : "outline"}
                size="sm"
                onClick={() => setIsGuaranteed(true)}
              >
                大保底
              </Button>
            </div>
          </div>
        )}

        {/* 结果展示 */}
        <div className="grid gap-3 pt-2">
          <div className="rounded-lg bg-secondary/50 p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">当前单抽概率</span>
              <span className="font-semibold text-foreground">{calculateProbability.currentSinglePullProb}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">期望抽数</span>
              <span className="font-semibold text-foreground">{calculateProbability.expectedPulls} 抽</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">距离硬保底</span>
              <span className="font-semibold text-foreground">{calculateProbability.pullsToHardPity} 抽</span>
            </div>
            {calculateProbability.isInSoftPity && (
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                已进入软保底区间
              </Badge>
            )}
          </div>

          <div className="rounded-lg bg-primary/5 border border-primary/20 p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">{targetPulls}抽内出金概率</span>
              <span className="font-bold text-lg text-primary">{calculateProbability.goldInTargetPulls}%</span>
            </div>
            {poolType === "limited" && (
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">{targetPulls}抽内出UP概率</span>
                <span className="font-bold text-lg text-primary">{calculateProbability.getUpInTargetPulls}%</span>
              </div>
            )}
          </div>
        </div>

        {/* 说明 */}
        <div className="text-xs text-muted-foreground space-y-1 pt-2">
          <p>• 基础概率 0.6%，74抽开始进入软保底，90抽硬保底必出</p>
          <p>• 限定池小保底50%概率歪，大保底必出UP角色</p>
          <p>• 常驻池无歪不歪机制，五星角色/武器随机</p>
        </div>
      </CardContent>
    </Card>
  )
}
