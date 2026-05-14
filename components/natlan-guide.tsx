"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export function NatlanGuide() {
  const [activeTab, setActiveTab] = useState("pyroculus")

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl text-foreground">纳塔地图攻略</CardTitle>
        <CardDescription>火神瞳、宝箱点位与解谜攻略完整整理</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="pyroculus">火神瞳</TabsTrigger>
            <TabsTrigger value="chests">宝箱</TabsTrigger>
            <TabsTrigger value="puzzles">解谜</TabsTrigger>
          </TabsList>

          <TabsContent value="pyroculus" className="space-y-6">
            <div className="rounded-lg bg-secondary/50 p-4">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Badge className="bg-orange-500">火神瞳总数</Badge>
                纳塔全图共 271 个火神瞳
              </h3>
              <p className="text-sm text-muted-foreground">
                供奉火神瞳可提升纳塔七天神像等级，获得体力上限提升、原石、摩拉等奖励。
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">各区域火神瞳分布</h4>
              
              <div className="space-y-3">
                <div className="rounded-lg border border-border p-4">
                  <h5 className="font-medium text-foreground mb-2">巴西利亚大运动场 (25个)</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 运动场入口处悬崖边 - 3个</li>
                    <li>• 中央竞技场周围高台 - 5个</li>
                    <li>• 训练场地下室 - 4个</li>
                    <li>• 看台后方隐藏洞穴 - 3个</li>
                    <li>• 运动场顶部旗杆处 - 5个</li>
                    <li>• 周边建筑屋顶 - 5个</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-border p-4">
                  <h5 className="font-medium text-foreground mb-2">特佩利亚克村 (32个)</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 村庄中心广场喷泉 - 1个</li>
                    <li>• 民居屋顶与阳台 - 8个</li>
                    <li>• 村后山洞入口 - 3个</li>
                    <li>• 瀑布后方隐藏平台 - 4个</li>
                    <li>• 树顶与藤蔓交错处 - 6个</li>
                    <li>• 地下遗迹通道 - 10个</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-border p-4">
                  <h5 className="font-medium text-foreground mb-2">科恩特佩克山 (45个)</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 山脚营地周围 - 6个</li>
                    <li>• 登山小径沿途 - 12个</li>
                    <li>• 山腰神庙遗迹 - 8个</li>
                    <li>• 悬崖峭壁凹槽 - 7个</li>
                    <li>• 山顶火山口边缘 - 6个</li>
                    <li>• 熔岩洞穴深处 - 6个</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-border p-4">
                  <h5 className="font-medium text-foreground mb-2">蒂卡尔森林 (38个)</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 森林入口古树 - 4个</li>
                    <li>• 丛林深处藤蔓桥 - 9个</li>
                    <li>• 精灵祭坛周围 - 5个</li>
                    <li>• 沼泽地带浮岛 - 8个</li>
                    <li>• 瞭望塔与树屋 - 7个</li>
                    <li>• 地下根系洞穴 - 5个</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-border p-4">
                  <h5 className="font-medium text-foreground mb-2">其他区域 (131个)</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 圣火竞技场 - 28个</li>
                    <li>• 夜祭之地 - 24个</li>
                    <li>• 焚风沙漠边境 - 22个</li>
                    <li>• 翠玉湖周边 - 31个</li>
                    <li>• 遗忘神殿 - 26个</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="text-xs text-muted-foreground pt-2">
              <p>提示：使用「纳塔神瞳共鸣石」可探测附近神瞳位置，在纳塔声望系统解锁。</p>
            </div>
          </TabsContent>

          <TabsContent value="chests" className="space-y-6">
            <div className="rounded-lg bg-secondary/50 p-4">
              <h3 className="font-semibold text-foreground mb-3">
                纳塔宝箱总览
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div className="text-center p-2 rounded bg-background">
                  <div className="text-amber-600 font-bold">华丽宝箱</div>
                  <div className="text-lg font-semibold">86</div>
                </div>
                <div className="text-center p-2 rounded bg-background">
                  <div className="text-purple-600 font-bold">珍贵宝箱</div>
                  <div className="text-lg font-semibold">245</div>
                </div>
                <div className="text-center p-2 rounded bg-background">
                  <div className="text-blue-600 font-bold">精致宝箱</div>
                  <div className="text-lg font-semibold">412</div>
                </div>
                <div className="text-center p-2 rounded bg-background">
                  <div className="text-muted-foreground font-bold">普通宝箱</div>
                  <div className="text-lg font-semibold">638</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">宝箱获取攻略</h4>
              
              <div className="space-y-3">
                <div className="rounded-lg border border-border p-4">
                  <h5 className="font-medium text-foreground mb-2">高价值宝箱点位</h5>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li><span className="text-amber-600 font-medium">【华丽】</span> 巴西利亚竞技场冠军席 - 完成全部竞技挑战后出现</li>
                    <li><span className="text-amber-600 font-medium">【华丽】</span> 科恩特佩克山顶神殿 - 需解开火焰机关</li>
                    <li><span className="text-amber-600 font-medium">【华丽】</span> 夜祭之地中央祭坛 - 夜间限定</li>
                    <li><span className="text-purple-600 font-medium">【珍贵】</span> 蒂卡尔森林精灵祭坛 - 收集5个精灵之火</li>
                    <li><span className="text-purple-600 font-medium">【珍贵】</span> 翠玉湖水下神殿 - 需要特殊道具进入</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-border p-4">
                  <h5 className="font-medium text-foreground mb-2">时限/隐藏宝箱</h5>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• <strong>夜间限定宝箱</strong>：夜祭之地有12个宝箱仅在游戏内18:00-06:00出现</li>
                    <li>• <strong>挑战宝箱</strong>：击败限时挑战的敌人群后出现，全图共45个</li>
                    <li>• <strong>探索度宝箱</strong>：区域探索度达到特定百分比后解锁</li>
                    <li>• <strong>声望宝箱</strong>：完成纳塔声望任务获得藏宝图后定位</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-border p-4">
                  <h5 className="font-medium text-foreground mb-2">密集宝箱区域</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 特佩利亚克村地下遗迹 - 约35个宝箱</li>
                    <li>• 圣火竞技场观众席 - 约28个宝箱</li>
                    <li>• 焚风沙漠绿洲 - 约22个宝箱</li>
                    <li>• 遗忘神殿内部 - 约40个宝箱</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="puzzles" className="space-y-6">
            <div className="rounded-lg bg-secondary/50 p-4">
              <h3 className="font-semibold text-foreground mb-2">
                纳塔特色解谜机制
              </h3>
              <p className="text-sm text-muted-foreground">
                纳塔地区引入了全新的火焰机关、龙脊滑翔和夜灵系统，以下是常见解谜攻略。
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-border p-4">
                <h5 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                    火焰机关
                  </Badge>
                </h5>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p><strong>原理</strong>：使用火元素攻击点燃火把/火盆，按正确顺序或同时点燃。</p>
                  <p><strong>技巧</strong>：</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>观察周围壁画或地面图案获取点燃顺序提示</li>
                    <li>同时点燃型机关建议使用班尼特/香菱大范围火元素</li>
                    <li>部分机关需要保持火焰持续燃烧，推荐带火系主C</li>
                    <li>熄灭的火把可能是解谜关键，不要急于全部点燃</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-lg border border-border p-4">
                <h5 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Badge variant="outline" className="bg-cyan-50 text-cyan-700 border-cyan-200">
                    龙脊滑翔
                  </Badge>
                </h5>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p><strong>原理</strong>：利用纳塔特有的「燃素龙脊」进行高速滑翔到达特定位置。</p>
                  <p><strong>技巧</strong>：</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>起飞前确保体力充足，长距离滑翔消耗较大</li>
                    <li>空中可切换角色但不会打断滑翔状态</li>
                    <li>遇到上升气流时按住跳跃键可获得额外高度</li>
                    <li>部分神瞳/宝箱只能通过龙脊滑翔到达</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-lg border border-border p-4">
                <h5 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                    夜灵系统
                  </Badge>
                </h5>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p><strong>原理</strong>：收集夜灵能量，激活特定装置或与夜灵生物互动。</p>
                  <p><strong>技巧</strong>：</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>夜灵只在夜间活跃，白天会隐藏</li>
                    <li>跟随夜灵飞行轨迹可发现隐藏宝箱</li>
                    <li>部分机关需要多只夜灵同时激活</li>
                    <li>夜灵能量可以储存，不必立即使用</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-lg border border-border p-4">
                <h5 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    图腾石板
                  </Badge>
                </h5>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p><strong>原理</strong>：旋转石板使图案对齐，形成完整图腾。</p>
                  <p><strong>技巧</strong>：</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>先观察完整图案的参考图（通常在附近壁画）</li>
                    <li>从中心石板开始调整，依次向外</li>
                    <li>每块石板有3-4个旋转状态</li>
                    <li>完成后会有明显的金光特效提示</li>
                  </ul>
                </div>
              </div>

              <Separator />

              <div className="rounded-lg bg-primary/5 border border-primary/20 p-4">
                <h5 className="font-medium text-foreground mb-2">常见问题解答</h5>
                <div className="text-sm text-muted-foreground space-y-2">
                  <p><strong>Q: 机关没有反应怎么办？</strong></p>
                  <p className="ml-4">A: 检查是否有遗漏的触发条件，如时间限制、特定元素、前置任务等。</p>
                  <p><strong>Q: 找不到隐藏宝箱？</strong></p>
                  <p className="ml-4">A: 使用风元素角色的元素视野，或携带寻宝罗盘。</p>
                  <p><strong>Q: 解谜奖励不出现？</strong></p>
                  <p className="ml-4">A: 可能是已领取过，或需要完成附近的关联解谜。</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
