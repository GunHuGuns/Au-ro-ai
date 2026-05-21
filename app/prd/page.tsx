"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, FileText, ChevronDown, ChevronUp } from "lucide-react"
import Image from "next/image"

// PRD 功能数据
const features = [
  {
    id: "1",
    name: "首页 - 我的设备",
    description: "应用主页面，展示用户已连接的所有智能设备，提供设备状态概览和快捷操作入口。",
    screenshot: "/prd-screenshots/01-home.png",
    rules: [
      "显示网络状态指示器，实时监测设备连接质量",
      "设备卡片展示电量百分比和连接状态",
      "支持最多显示10个已连接设备",
      "最近活动列表按时间倒序排列，最多显示20条",
      "底部导航栏固定，包含首页、设备、我的三个入口"
    ],
    flowSteps: [
      "用户打开应用",
      "系统检查网络状态",
      "加载已连接设备列表",
      "显示设备卡片和状态",
      "用户可点击设备卡片进入详情"
    ]
  },
  {
    id: "2",
    name: "设备管理",
    description: "集中管理所有智能设备，支持设备搜索、分类筛选，展示设备详细信息和连接状态。",
    screenshot: "/prd-screenshots/02-devices.png",
    rules: [
      "支持按设备名称搜索",
      "设备分类包括：手表、耳机、体脂秤、手环",
      "蓝牙状态实时显示，自动扫描附近设备",
      "设备列表按连接状态排序，已连接优先",
      "每个设备卡片显示型号、电量、连接状态"
    ],
    flowSteps: [
      "进入设备管理页面",
      "系统检测蓝牙状态",
      "自动扫描附近设备",
      "展示设备分类和列表",
      "用户可搜索或筛选设备"
    ]
  },
  {
    id: "3",
    name: "设备详情",
    description: "单个设备的详细信息页面，包含设备概览、运动数据、健康数据，以及快捷控制功能。",
    screenshot: "/prd-screenshots/03-device-detail.png",
    rules: [
      "顶部Tab支持切换概览、运动、健康三个视图",
      "设备图标和名称居中显示",
      "电量进度条根据剩余电量显示不同颜色",
      "快捷控制按钮支持：查找手机、音乐控制、来电提醒、勿扰模式",
      "手表功能入口包括：表盘市场、应用管理"
    ],
    flowSteps: [
      "从设备列表点击设备",
      "加载设备详细信息",
      "显示设备状态和电量",
      "用户可使用快捷控制",
      "点击功能入口进入子页面"
    ]
  },
  {
    id: "4",
    name: "表盘市场",
    description: "手表表盘商店，支持浏览、搜索和安装各种风格的表盘，管理已安装表盘。",
    screenshot: "/prd-screenshots/04-watch-faces.png",
    rules: [
      "表盘分类：全部、运动、简约、健康、商务、科技",
      "已安装表盘显示在顶部区域",
      "推荐表盘显示评分和下载量",
      "支持表盘预览和一键安装",
      "安装后自动同步到手表设备"
    ],
    flowSteps: [
      "进入表盘市场",
      "浏览或搜索表盘",
      "选择喜欢的表盘预览",
      "点击安装按钮",
      "表盘自动同步到手表"
    ]
  },
  {
    id: "5",
    name: "应用管理",
    description: "管理手表设备上的应用程序，支持查看已安装应用、从应用商店下载新应用、卸载应用。",
    screenshot: "/prd-screenshots/05-apps.png",
    rules: [
      "Tab切换已安装应用和应用商店",
      "显示已安装应用数量和总占用空间",
      "每个应用显示图标、名称、分类、大小",
      "支持应用搜索功能",
      "卸载操作需二次确认"
    ],
    flowSteps: [
      "进入应用管理页面",
      "查看已安装应用列表",
      "切换到应用商店浏览",
      "下载或卸载应用",
      "应用自动同步到设备"
    ]
  },
  {
    id: "6",
    name: "运动记录",
    description: "运动数据统计中心，支持开始新运动、查看历史记录、统计周度数据。",
    screenshot: "/prd-screenshots/06-sports.png",
    rules: [
      "支持运动类型：跑步、骑行、游泳、健走、瑜伽、力量、滑雪等",
      "本周统计显示：运动时长、总距离、消耗热量、运动次数",
      "周度图表展示每日运动数据",
      "运动记录与设备自动同步",
      "支持GPS轨迹记录（需手表支持）"
    ],
    flowSteps: [
      "进入运动页面",
      "选择运动类型",
      "点击开始运动",
      "运动中实时记录数据",
      "结束运动查看统计"
    ]
  },
  {
    id: "7",
    name: "个人中心",
    description: "用户个人信息中心，展示健康目标完成情况、账号设置、成就系统入口。",
    screenshot: "/prd-screenshots/07-profile.png",
    rules: [
      "显示用户等级和累计数据（天数、步数、成就）",
      "健康目标包含：每日步数、睡眠时长、运动次数",
      "健康趋势卡片显示本周达标率",
      "账号安全模块支持密码、设备管理",
      "支持隐私设置和帮助中心"
    ],
    flowSteps: [
      "进入个人中心",
      "查看个人统计数据",
      "编辑健康目标",
      "查看健康报告",
      "管理账号设置"
    ]
  },
  {
    id: "8",
    name: "健康档案",
    description: "用户健康信息管理，包含身体基本信息、健康状况记录。",
    screenshot: "/prd-screenshots/08-health.png",
    rules: [
      "BMI指数自动计算并显示健康等级",
      "基本信息包括：身高、体重、血型、静息心率、出生日期",
      "健康状况记录：过敏史、用药情况",
      "支持信息编辑和历史记录查看",
      "数据变化自动生成健康趋势图"
    ],
    flowSteps: [
      "进入健康档案",
      "查看BMI和基本信息",
      "点击编辑按钮修改",
      "记录健康状况变化",
      "查看健康趋势分析"
    ]
  },
  {
    id: "9",
    name: "添加设备",
    description: "新设备配对流程，支持蓝牙自动扫描发现设备，引导用户完成配对。",
    screenshot: "/prd-screenshots/09-add-device.png",
    rules: [
      "自动开启蓝牙并扫描附近设备",
      "发现的设备显示名称和信号强度",
      "配对提示指导用户操作",
      "支持手动添加设备选项",
      "配对成功后自动跳转设备详情"
    ],
    flowSteps: [
      "点击添加设备按钮",
      "系统开启蓝牙扫描",
      "发现附近设备并展示",
      "用户选择设备点击连接",
      "完成配对进入设备详情"
    ]
  },
  {
    id: "10",
    name: "登录注册",
    description: "用户认证系统，支持多种登录方式，保障账号安全。",
    screenshot: "/prd-screenshots/10-login.png",
    rules: [
      "支持手机号、邮箱、密码三种登录方式",
      "手机号登录需验证码验证",
      "第三方登录支持微信、QQ、Apple",
      "登录前需同意用户协议和隐私政策",
      "支持跳过登录（访客模式）"
    ],
    flowSteps: [
      "打开应用进入登录页",
      "选择登录方式",
      "输入账号信息",
      "验证身份",
      "登录成功进入首页"
    ]
  },
  {
    id: "11",
    name: "消息通知",
    description: "系统消息中心，集中管理设备通知、健康提醒、系统消息。",
    screenshot: "/prd-screenshots/11-notifications.png",
    rules: [
      "消息分类：全部、未读、设备、健康、系统",
      "未读消息数量显示在Tab上",
      "支持消息全部已读和删除操作",
      "重要消息（如健康警告）突出显示",
      "消息按时间倒序排列"
    ],
    flowSteps: [
      "点击通知图标进入",
      "查看未读消息列表",
      "切换分类筛选消息",
      "点击消息查看详情",
      "处理或删除消息"
    ]
  },
  {
    id: "12",
    name: "翻译功能",
    description: "手表端翻译助手，支持面对面翻译、同声传译等多种翻译模式。",
    screenshot: "/prd-screenshots/12-translate.png",
    rules: [
      "支持语言：中文、英语、日语、韩语等多种语言",
      "面对面翻译模式：双方对话自动翻译",
      "支持语音输入和文字输入",
      "翻译结果可复制和朗读",
      "翻译历史记录自动保存"
    ],
    flowSteps: [
      "进入翻译功能",
      "选择源语言和目标语言",
      "点击麦克风开始说话",
      "系统自动识别并翻译",
      "显示翻译结果并可朗读"
    ]
  },
  {
    id: "13",
    name: "发现页",
    description: "内容发现中心，汇聚健康知识、运动教程、活动挑战、视频课程等精选内容，支持社区互动。",
    screenshot: "/prd-screenshots/13-discover.png",
    rules: [
      "内容分类包括：推荐、健康知识、运动教程、营养饮食、睡眠改善、冥想放松",
      "热门活动展示参与人数、截止日期和奖品信息",
      "视频课程支持在线观看和收藏",
      "社区群组支持加入和互动",
      "文章支持点赞、评论、收藏和分享"
    ],
    flowSteps: [
      "进入发现页面",
      "浏览推荐内容或选择分类",
      "点击活动卡片查看详情并参与",
      "观看视频课程学习",
      "加入社区群组交流"
    ]
  },
  {
    id: "14",
    name: "商城",
    description: "智能设备及配件商城，提供产品浏览、限时秒杀、热销推荐等购物功能。",
    screenshot: "/prd-screenshots/14-shop.png",
    rules: [
      "商品分类：全部、智能手表、智能手环、无线耳机、智能秤、配件",
      "限时秒杀倒计时显示，库存百分比实时更新",
      "商品展示价格、原价、评分和评论数",
      "支持商品收藏和加入购物车",
      "服务承诺：顺丰包邮、正品保证、7天退换、会员折扣"
    ],
    flowSteps: [
      "进入商城首页",
      "浏览banner活动或选择分类",
      "查看限时秒杀商品",
      "浏览热销推荐商品",
      "点击商品进入详情购买"
    ]
  },
  {
    id: "15",
    name: "累计天数统计",
    description: "展示用户累计使用天数、连续使用记录、月度统计图表和里程碑成就。",
    screenshot: "/prd-screenshots/15-stats-days.png",
    rules: [
      "显示累计使用总天数",
      "当前连续天数和最长连续天数分别展示",
      "月度柱状图展示每月使用天数",
      "里程碑包括：一周、一月、百日、全年、五百天",
      "达成的里程碑显示达成日期"
    ],
    flowSteps: [
      "从个人中心点击累计天数",
      "查看总天数和连续记录",
      "浏览月度统计图表",
      "查看已达成和待达成里程碑"
    ]
  },
  {
    id: "16",
    name: "累计步数统计",
    description: "展示用户累计步数、行走距离、消耗热量，以及每周步数趋势和个人记录。",
    screenshot: "/prd-screenshots/16-stats-steps.png",
    rules: [
      "累计步数以万步为单位显示",
      "累计公里数和累计千卡同步显示",
      "本周步数柱状图区分达标/未达标",
      "目标完成百分比可视化展示",
      "个人记录包括：单日最高、单周最高、单月最高"
    ],
    flowSteps: [
      "从个人中心点击累计步数",
      "查看总步数和延伸数据",
      "浏览本周每日步数图表",
      "查看目标完成进度",
      "查看个人历史记录"
    ]
  },
  {
    id: "17",
    name: "成就系统",
    description: "游戏化成就系统，包含多个成就类别，支持等级升级和成就点数积累。",
    screenshot: "/prd-screenshots/17-stats-achievements.png",
    rules: [
      "成就分类：步数达人、坚持不懈、运动健将、睡眠管家、健康守护",
      "每个成就有对应点数奖励",
      "等级系统根据累计点数升级",
      "未解锁成就显示完成进度",
      "稀有成就需完成特定隐藏条件"
    ],
    flowSteps: [
      "从个人中心点击获得成就",
      "查看当前等级和总点数",
      "浏览各分类成就列表",
      "查看已解锁和待解锁成就",
      "了解下一等级所需点数"
    ]
  },
  {
    id: "18",
    name: "未登录状态交互",
    description: "未登录用户的功能限制和引导登录的交互设计，保证基本功能可用的同时引导用户登录。",
    screenshot: "/prd-screenshots/18-profile-updated.png",
    rules: [
      "未登录时个人中心显示登录/注册按钮",
      "统计数据显示为占位符'--'",
      "需登录功能标注'需登录'标签",
      "点击需登录功能弹出登录提示弹窗",
      "设备管理、通知设置等基础功能无需登录可用",
      "连接三方、数据报告、健康档案等核心功能需登录"
    ],
    flowSteps: [
      "未登录用户进入个人中心",
      "查看基本信息提示登录",
      "点击需登录功能",
      "弹出登录提示弹窗",
      "选择登录或取消继续浏览"
    ]
  }
]

export default function PRDPage() {
  const [expandedFeatures, setExpandedFeatures] = useState<string[]>(features.map(f => f.id))
  const [isGenerating, setIsGenerating] = useState(false)

  const toggleFeature = (id: string) => {
    setExpandedFeatures(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  const generatePDF = async () => {
    setIsGenerating(true)
    
    try {
      const { jsPDF } = await import("jspdf")
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      })

      // 添加中文字体支持
      doc.setFont("helvetica")
      
      let yPosition = 20

      // 标题页
      doc.setFontSize(24)
      doc.text("Health Assistant PRD", 105, yPosition, { align: "center" })
      doc.setFontSize(16)
      doc.text("Product Requirements Document", 105, yPosition + 10, { align: "center" })
      doc.setFontSize(12)
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 105, yPosition + 20, { align: "center" })
      
      // 目录
      doc.addPage()
      yPosition = 20
      doc.setFontSize(18)
      doc.text("Table of Contents", 20, yPosition)
      yPosition += 15
      doc.setFontSize(12)
      
      features.forEach((feature, index) => {
        doc.text(`${index + 1}. ${feature.name}`, 25, yPosition)
        yPosition += 8
      })

      // 功能详情页
      features.forEach((feature, index) => {
        doc.addPage()
        yPosition = 20

        // 功能标题
        doc.setFontSize(16)
        doc.text(`${index + 1}. ${feature.name}`, 20, yPosition)
        yPosition += 12

        // 功能描述
        doc.setFontSize(11)
        doc.text("Description:", 20, yPosition)
        yPosition += 6
        doc.setFontSize(10)
        const descLines = doc.splitTextToSize(feature.description, 170)
        doc.text(descLines, 20, yPosition)
        yPosition += descLines.length * 5 + 10

        // 业务规则
        doc.setFontSize(11)
        doc.text("Business Rules:", 20, yPosition)
        yPosition += 6
        doc.setFontSize(10)
        feature.rules.forEach((rule, i) => {
          const ruleLines = doc.splitTextToSize(`${i + 1}. ${rule}`, 165)
          doc.text(ruleLines, 25, yPosition)
          yPosition += ruleLines.length * 5 + 2
        })
        yPosition += 8

        // 流程步骤
        doc.setFontSize(11)
        doc.text("User Flow:", 20, yPosition)
        yPosition += 6
        doc.setFontSize(10)
        feature.flowSteps.forEach((step, i) => {
          doc.text(`Step ${i + 1}: ${step}`, 25, yPosition)
          yPosition += 6
        })
      })

      // 保存 PDF
      doc.save("Health_Assistant_PRD.pdf")
    } catch (error) {
      console.error("PDF generation failed:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 头部 */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-500" />
              <div>
                <h1 className="text-xl font-bold">健康助手 PRD</h1>
                <p className="text-sm text-gray-500">产品需求文档</p>
              </div>
            </div>
            <Button onClick={generatePDF} disabled={isGenerating}>
              <Download className="w-4 h-4 mr-2" />
              {isGenerating ? "生成中..." : "下载 PDF"}
            </Button>
          </div>
        </div>
      </div>

      {/* 内容 */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
        {/* 概述卡片 */}
        <Card>
          <CardHeader>
            <CardTitle>产品概述</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              健康助手是一款智能设备管理应用，帮助用户连接和管理各类健康穿戴设备（智能手表、无线耳机、体脂秤、手环等），
              提供设备控制、运动数据追踪、健康档案管理等功能。
            </p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-blue-600">{features.length}</div>
                <div className="text-sm text-gray-500">核心功能</div>
              </div>
              <div className="bg-green-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-green-600">5</div>
                <div className="text-sm text-gray-500">主导航TAB</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3">
                <div className="text-2xl font-bold text-purple-600">4</div>
                <div className="text-sm text-gray-500">设备类型</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 功能列表 */}
        {features.map((feature, index) => (
          <Card key={feature.id} className="overflow-hidden">
            <div 
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50"
              onClick={() => toggleFeature(feature.id)}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <h3 className="font-semibold">{feature.name}</h3>
              </div>
              {expandedFeatures.includes(feature.id) ? (
                <ChevronUp className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </div>

            {expandedFeatures.includes(feature.id) && (
              <CardContent className="pt-0 space-y-6">
                {/* 功能介绍 */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">功能介绍</h4>
                  <p className="text-gray-700">{feature.description}</p>
                </div>

                {/* 截图 */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">界面截图</h4>
                  <div className="bg-gray-100 rounded-lg p-4 flex justify-center">
                    <Image
                      src={feature.screenshot}
                      alt={feature.name}
                      width={200}
                      height={400}
                      className="rounded-lg shadow-lg"
                    />
                  </div>
                </div>

                {/* 流程图 */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">用户流程</h4>
                  <div className="flex items-center gap-2 flex-wrap">
                    {feature.flowSteps.map((step, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="bg-blue-100 text-blue-700 px-3 py-2 rounded-lg text-sm">
                          {step}
                        </div>
                        {i < feature.flowSteps.length - 1 && (
                          <span className="text-gray-400">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 规则 */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">业务规则</h4>
                  <ul className="space-y-2">
                    {feature.rules.map((rule, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 text-xs font-medium">
                          {i + 1}
                        </span>
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
