"use client"

import { useState, useEffect } from "react"
import { GachaCalculator } from "@/components/gacha-calculator"
import { CharacterCalculator } from "@/components/character-calculator"
import { NatlanGuide } from "@/components/natlan-guide"
import { AbyssTeams } from "@/components/abyss-teams"
import { cn } from "@/lib/utils"

type Section = "gacha" | "character" | "natlan" | "abyss"

const navItems: { id: Section; label: string; icon: string }[] = [
  { id: "gacha", label: "抽卡计算", icon: "🎲" },
  { id: "character", label: "角色养成", icon: "⚔️" },
  { id: "natlan", label: "纳塔攻略", icon: "🗺️" },
  { id: "abyss", label: "深渊配队", icon: "🏆" },
]

// 广告位配置
const adSlots: Record<string, string> = {
  "顶部横幅": "8326139191",
  "内容中部": "9424203684",
  "攻略下方": "3260296186",
  "底部横幅": "3068724494",
  "侧边栏": "6821485830",
  "侧边栏2": "3335483656",
}

function AdBanner({ className, position }: { className?: string; position: string }) {
  const slotId = adSlots[position];
  const [adLoaded, setAdLoaded] = useState(false);
  
  useEffect(() => {
    try {
      // @ts-expect-error adsbygoogle is loaded from external script
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      // 检查广告是否加载成功
      const timer = setTimeout(() => {
        setAdLoaded(true);
      }, 1500);
      return () => clearTimeout(timer);
    } catch {
      // AdSense not loaded yet
    }
  }, [position]);

  return (
    <div className={cn("overflow-hidden relative min-h-[90px] rounded-lg border border-dashed border-amber-500/30 bg-amber-500/5", className)}>
      {/* 占位符文字 */}
      <div className="absolute inset-0 flex items-center justify-center text-amber-600/60 text-sm pointer-events-none">
        <span>广告 - {position}</span>
      </div>
      {/* 真实广告 - 加载后会覆盖占位符 */}
      <ins
        className="adsbygoogle relative z-10"
        style={{ display: "block", minHeight: "90px" }}
        data-ad-client="ca-pub-6883887889648508"
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>("gacha")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // 监听滚动更新当前区域
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => ({
        id: item.id,
        element: document.getElementById(item.id)
      }))

      const scrollPosition = window.scrollY + 100

      for (const section of sections.reverse()) {
        if (section.element && section.element.offsetTop <= scrollPosition) {
          setActiveSection(section.id)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: Section) => {
    const element = document.getElementById(id)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.offsetTop - headerOffset
      window.scrollTo({ top: elementPosition, behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* 固定头部导航 */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">原</span>
              </div>
              <span className="font-semibold text-foreground hidden sm:block">原神工具箱</span>
            </div>

            {/* 桌面导航 */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                    activeSection === item.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  <span className="mr-1.5">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>

            {/* 移动端菜单按钮 */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-secondary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="打开菜单"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* 移动端菜单 */}
          {isMobileMenuOpen && (
            <nav className="md:hidden py-3 border-t border-border/50">
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={cn(
                      "px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left",
                      activeSection === item.id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    <span className="mr-1.5">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* 主内容区 */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          {/* 左侧内容 */}
          <div className="space-y-8">
            {/* 顶部广告 */}
            <AdBanner className="h-20" position="顶部横幅" />

            {/* 抽卡计算器 */}
            <section id="gacha">
              <GachaCalculator />
            </section>

            {/* 中间广告 */}
            <AdBanner className="h-24" position="内容中部" />

            {/* 角色养成计算器 */}
            <section id="character">
              <CharacterCalculator />
            </section>

            {/* 纳塔攻略 */}
            <section id="natlan">
              <NatlanGuide />
            </section>

            {/* 中间广告 */}
            <AdBanner className="h-24" position="攻略下方" />

            {/* 深渊配队 */}
            <section id="abyss">
              <AbyssTeams />
            </section>

            {/* 底部广告 */}
            <AdBanner className="h-20" position="底部横幅" />
          </div>

          {/* 右侧边栏 - 仅桌面端显示 */}
          <aside className="hidden lg:block space-y-4">
            {/* 固定侧边栏 */}
            <div className="sticky top-24 space-y-4">
              {/* 侧边广告 */}
              <AdBanner className="h-64" position="侧边栏" />

              {/* 快捷导航 */}
              <div className="rounded-lg border border-border/50 bg-card p-4">
                <h3 className="font-semibold text-foreground mb-3 text-sm">快捷导航</h3>
                <nav className="space-y-1">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={cn(
                        "w-full px-3 py-2 rounded-md text-sm text-left transition-colors flex items-center gap-2",
                        activeSection === item.id
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      )}
                    >
                      <span>{item.icon}</span>
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* 侧边广告2 */}
              <AdBanner className="h-48" position="侧边栏2" />

              {/* 工具说明 */}
              <div className="rounded-lg border border-border/50 bg-card p-4">
                <h3 className="font-semibold text-foreground mb-2 text-sm">关于本站</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  原神综合工具箱提供抽卡概率计算、角色养成材料计算、纳塔地图攻略及深渊配队推荐。数据仅供参考，如有错误欢迎反馈。
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="border-t border-border/50 bg-secondary/30 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h4 className="font-semibold text-foreground mb-3">原神工具箱</h4>
              <p className="text-sm text-muted-foreground">
                为原神玩家提供实用的计算工具与攻略信息。
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">功能导航</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><button onClick={() => scrollToSection("gacha")} className="hover:text-primary transition-colors">抽卡概率计算器</button></li>
                <li><button onClick={() => scrollToSection("character")} className="hover:text-primary transition-colors">角色养成计算器</button></li>
                <li><button onClick={() => scrollToSection("natlan")} className="hover:text-primary transition-colors">纳塔地图攻略</button></li>
                <li><button onClick={() => scrollToSection("abyss")} className="hover:text-primary transition-colors">深渊配队推荐</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">友情链接</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><a href="https://genshin.hoyoverse.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">原神官网</a></li>
                <li><a href="https://bbs.mihoyo.com/ys" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">米游社</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">免责声明</h4>
              <p className="text-xs text-muted-foreground">
                本站为非官方玩家工具，与米哈游无关。游戏素材版权归原作者所有。
              </p>
            </div>
          </div>
          <div className="border-t border-border/50 mt-6 pt-6 text-center text-xs text-muted-foreground">
            <p>© 2024 原神工具箱 | 仅供学习交流使用</p>
          </div>
        </div>
      </footer>

      {/* 移动端底部固定导航 */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border/50 z-50">
        <div className="grid grid-cols-4 gap-1 p-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 py-2 rounded-lg transition-colors",
                activeSection === item.id
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* 移动端底部留白，避免被固定导航遮挡 */}
      <div className="md:hidden h-20" />
    </div>
  )
}
