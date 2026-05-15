'use client'

import { useEffect } from 'react'

interface AdSenseAdProps {
  adUnitId: string
  adSlot: string
  className?: string
  format?: 'auto' | 'rectangle' | 'vertical' | 'horizontal'
  responsive?: boolean
}

export function AdSenseAd({ 
  adUnitId, 
  adSlot, 
  className = '',
  format = 'auto',
  responsive = true 
}: AdSenseAdProps) {
  useEffect(() => {
    try {
      // 检查是否已经加载了AdSense脚本
      if (typeof window !== 'undefined' && (window as any).adsbygoogle) {
        // 如果已经加载，则推送新的广告
        ;(window as any).adsbygoogle = (window as any).adsbygoogle || []
        ;(window as any).adsbygoogle.push({})
      }
    } catch (error) {
      console.error('AdSense error:', error)
    }
  }, [adUnitId, adSlot])

  return (
    <div className={className}>
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
          textAlign: 'center',
        }}
        data-ad-client="ca-pub-8326139191" // 使用顶部横幅的发布者ID
        data-ad-slot={adSlot}
        data-ad-format={format}
        data-full-width-responsive={responsive.toString()}
      />
    </div>
  )
}