"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, FileText, ChevronDown, ChevronUp, AlertTriangle } from "lucide-react"
import Image from "next/image"
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, Table, TableRow, TableCell, WidthType, ImageRun } from "docx"
import { saveAs } from "file-saver"

// PRD 功能数据 - 以耳机为核心产品
const features = [
  {
    id: "1",
    name: "首页 - 我的设备",
    description: "应用主页面，展示用户已连接的所有智能设备，提供设备状态概览和快捷操作入口。以耳机为主要设备类型。",
    screenshot: "/prd-screenshots/01-home.png",
    rules: [
      "显示网络状态指示器，实时监测设备连接质量",
      "设备卡片展示电量百分比（左右耳单独显示）、充电盒电量和连接状态",
      "支持最多显示10个已连接设备",
      "最近活动列表按时间倒序排列，最多显示20条",
      "底部导航栏固定，包含首页、发现、商城、设备、我的五个入口"
    ],
    exceptions: [
      "网络断开时：显示离线提示横幅，设备状态显示\"无法获取\"，缓存显示最后同步数据",
      "无设备连接时：显示空状态引导页，提供\"添加设备\"按钮和设备推荐",
      "蓝牙关闭时：顶部弹出提示\"蓝牙已关闭\"，提供一键开启按钮",
      "设备电量低于20%时：设备卡片电量文字变红，推送低电量提醒",
      "设备离线超过24小时：显示\"设备长时间未连接\"警告，建议重新配对",
      "未登录时：部分功能受限，点击显示登录提示弹窗"
    ],
    flowSteps: ["用户打开应用", "系统检查网络和蓝牙状态", "加载已连接设备列表", "显示设备卡片和状态", "用户可点击设备卡片进入详情"]
  },
  {
    id: "2",
    name: "设备管理",
    description: "集中管理所有智能设备，支持设备搜索、分类筛选，展示设备详细信息和连接状态。",
    screenshot: "/prd-screenshots/02-devices.png",
    rules: [
      "支持按设备名称搜索",
      "设备分类包括：耳机、体脂秤、手环、配件",
      "蓝牙状态实时显示，自动扫描附近设备",
      "设备列表按连接状态排序，已连接优先",
      "每个设备卡片显示型号、电量、连接状态"
    ],
    exceptions: [
      "蓝牙未开启：页面顶部显示蓝牙关闭提示，设备列表灰显，提供开启蓝牙按钮",
      "搜索无结果：显示\"未找到相关设备\"，建议检查设备名称或尝试其他关键词",
      "扫描超时（30秒）：显示\"扫描完成，未发现新设备\"，提供重新扫描按钮",
      "设备固件过旧：设备卡片显示\"固件更新\"徽章，点击进入固件升级流程",
      "设备配对失败：弹窗显示失败原因，提供重试和帮助链接",
      "未登录时：可查看设备列表，但数据同步功能需登录"
    ],
    flowSteps: ["进入设备管理页面", "系统检测蓝牙状态", "自动扫描附近设备", "展示设备分类和列表", "用户可搜索或筛选设备"]
  },
  {
    id: "3",
    name: "耳机设备详情",
    description: "无线耳机的详细信息页面，包含设备概览、电量信息、降噪设置、均衡器调节等核心控制功能。",
    screenshot: "/prd-screenshots/03-device-detail.png",
    rules: [
      "顶部显示耳机3D渲染图和型号名称",
      "电量区域分三部分显示：左耳电量、右耳电量、充电盒电量",
      "电量进度条根据剩余电量显示不同颜色（>50%绿色，20-50%黄色，<20%红色）",
      "快捷控制按钮支持：查找耳机、降噪模式、均衡器、双击设置",
      "显示当前连接状态和蓝牙编解码格式（SBC/AAC/LDAC/aptX）",
      "功能入口包括：降噪设置、均衡器、手势控制、翻译功能"
    ],
    exceptions: [
      "设备断开连接：页面顶部显示\"设备已断开\"横幅，功能按钮禁用，显示重新连接按钮",
      "单耳模式：仅显示在盒外的耳机电量，另一耳显示\"在盒中\"或\"未检测到\"",
      "充电盒未连接：充电盒电量显示\"--\"，提示\"打开盒盖获取电量信息\"",
      "数据同步失败：显示\"数据同步失败\"提示，提供重试按钮，显示最后成功同步时间",
      "设备正在充电：电量区域显示充电动画，预计充满时间",
      "固件升级中：功能按钮禁用，显示升级进度条，提示\"升级中请勿关闭蓝牙\"",
      "未登录时：可使用基础控制，云端设置同步需登录"
    ],
    flowSteps: ["从设备列表点击耳机", "加载耳机详细信息", "显示左右耳及充电盒电量", "用户可使用快捷控制", "点击功能入口进入子页面"]
  },
  {
    id: "4",
    name: "耳机降噪设置",
    description: "主动降噪（ANC）功能设置页面，支持多种降噪模式切换和自适应降噪配置。",
    screenshot: "/prd-screenshots/04-watch-faces.png",
    rules: [
      "降噪模式包括：深度降噪、轻度降噪、通透模式、关闭",
      "深度降噪：最大程度屏蔽环境噪音，适合嘈杂环境",
      "轻度降噪：保留部分环境音，适合办公室环境",
      "通透模式：放大环境声音，方便对话，分为\"通透\"和\"增强人声\"两种",
      "支持自适应降噪：根据环境噪音自动调整降噪强度",
      "支持风噪检测：检测到风噪时自动优化降噪算法",
      "降噪等级可手动微调（0-100档位滑动条）"
    ],
    exceptions: [
      "耳机未佩戴：提示\"请先佩戴耳机以启用降噪功能\"",
      "单耳佩戴：部分降噪功能受限，提示\"双耳佩戴可获得最佳降噪效果\"",
      "自适应失效：环境过于安静或嘈杂时，提示\"当前环境不适合自适应模式，已切换至手动\"",
      "降噪异常（底噪/啸叫）：检测到异常声音，提示\"降噪异常，建议重新佩戴或清洁耳机\"",
      "设备不支持：显示\"当前设备不支持此功能\"，按钮置灰"
    ],
    flowSteps: ["进入耳机详情页", "点击降噪设置入口", "选择降噪模式", "可选开启自适应降噪", "设置立即生效并同步到耳机"]
  },
  {
    id: "5",
    name: "耳机均衡器设置",
    description: "音频均衡器（EQ）设置，提供预设音效和自定义频段调节，满足不同音乐风格需求。",
    screenshot: "/prd-screenshots/05-apps.png",
    rules: [
      "预设音效模式：默认、低音增强、高音增强、人声、古典、摇滚、流行、爵士、电子",
      "自定义EQ支持5段频率调节：62Hz、250Hz、1kHz、4kHz、16kHz",
      "每段频率调节范围：-12dB 至 +12dB",
      "支持保存最多3个自定义音效配置",
      "均衡器设置实时预览，可播放测试音频",
      "开启\"响度均衡\"可自动调整不同音量下的音效平衡"
    ],
    exceptions: [
      "耳机未连接：显示\"请连接耳机后调整\"，所有控制禁用",
      "高解析度模式冲突：开启LDAC/aptX HD时，提示\"高解析度模式下部分EQ效果可能受限\"",
      "自定义配置已满：提示\"自定义配置已达上限，请删除一个后再保存\"",
      "设置同步失败：显示\"设置同步失败，本地已保存，下次连接时将自动同步\"",
      "固件不支持：旧固件可能不支持部分频段，提示\"请升级固件以使用完整EQ功能\""
    ],
    flowSteps: ["进入耳机详情页", "点击均衡器入口", "选择预设或自定义调节", "试听效果", "保存配置到设备"]
  },
  {
    id: "6",
    name: "耳机手势控制设置",
    description: "自定义耳机触控和按压手势的功能映射，支持左右耳独立配置。",
    screenshot: "/prd-screenshots/06-sports.png",
    rules: [
      "手势类型：单击、双击、三击、长按、滑动（上/下）",
      "可映射功能：播放/暂停、上一曲、下一曲、音量+、音量-、语音助手、降噪切换、接听/挂断、翻译",
      "左右耳手势可独立配置",
      "长按时长可调节（0.5s/1s/1.5s/2s）",
      "支持关闭特定手势以防止误触",
      "来电时手势自动切换为接听/挂断模式"
    ],
    exceptions: [
      "耳机不支持某些手势：对应选项置灰并标注\"设备不支持\"",
      "手势冲突：配置相同手势到不同功能时，提示\"此手势已被使用，是否覆盖？\"",
      "触控灵敏度问题：提供\"触控灵敏度校准\"入口，引导用户校准",
      "手势无响应：提示\"请确保触控区域干净，如问题持续请联系客服\"",
      "设备处于某些模式：游戏模式下部分手势被禁用，显示提示说明"
    ],
    flowSteps: ["进入耳机详情页", "点击手势控制入口", "选择要配置的手势类型", "选择功能映射", "保存配置到左耳或右耳"]
  },
  {
    id: "7",
    name: "面对面翻译",
    description: "耳机端翻译功能，支持面对面实时对话翻译，双方各戴一只耳机即可进行跨语言沟通。每月提供5小时免费时长，超出需付费。",
    screenshot: "/prd-screenshots/12-translate.png",
    rules: [
      "支持语言：中文、英语、日语、韩语、法语、德语、西班牙语等20+语言",
      "面对面翻译模式：双方各戴一只耳机，对话自动翻译并播报到对方耳机",
      "每月赠送5小时免费翻译时长，每月1日重置",
      "付费时长永久有效，优先消耗免费时长",
      "支持语音输入和文字输入两种方式",
      "翻译历史自动保存，支持导出文本",
      "支持离线翻译包下载（需付费购买语言包）"
    ],
    exceptions: [
      "网络不可用：在线翻译不可用，提示\"翻译需要网络连接\"；若已下载离线包可切换离线模式",
      "时长用尽：显示\"本月免费时长已用尽\"，引导充值页面，未充值前功能禁用",
      "语音识别失败：提示\"未识别到语音，请靠近麦克风清晰说话\"",
      "翻译服务繁忙：显示\"服务繁忙，请稍后重试\"，提供等待倒计时",
      "不支持的语言对：提示\"暂不支持该语言对翻译\"，推荐使用其他语言",
      "麦克风权限未授权：弹窗引导开启权限，不授权则功能不可用",
      "耳机未佩戴：提示\"请佩戴耳机使用翻译功能\"",
      "单耳模式：可用但提示\"双耳模式支持面对面翻译\"",
      "未登录时：显示\"请登录后使用翻译功能\"，功能完全禁用"
    ],
    flowSteps: ["进入翻译功能", "检查剩余时长", "选择源语言和目标语言", "点击麦克风开始说话", "系统识别并翻译播报", "查看翻译文本和历史"]
  },
  {
    id: "8",
    name: "同声传译",
    description: "实时同声传译功能，适用于会议、讲座等场景，将演讲者的话实时翻译并播报到耳机。每月提供5小时免费时长。",
    screenshot: "/prd-screenshots/12-translate.png",
    rules: [
      "支持实时连续翻译，延迟<2秒",
      "适用场景：会议、讲座、视频/直播、旅游导览",
      "支持外放麦克风拾音或手机麦克风拾音两种模式",
      "可调节翻译语速：慢速/正常/快速",
      "支持显示原文和译文双语字幕",
      "每月5小时免费时长，与面对面翻译共享",
      "付费时长永久有效，不会过期"
    ],
    exceptions: [
      "环境噪音过大：提示\"当前环境嘈杂，识别准确率可能下降\"，建议靠近声源",
      "说话速度过快：提示\"语速过快，部分内容可能丢失\"，建议放慢语速",
      "多人同时说话：提示\"检测到多人声音，请确保单一声源\"",
      "网络延迟高：显示当前延迟时间，超过3秒提示\"网络不稳定，翻译可能延迟\"",
      "时长不足：剩余<10分钟时提醒，用尽时自动暂停并引导充值",
      "未登录时：功能不可用，显示登录提示"
    ],
    flowSteps: ["进入同声传译", "查看剩余时长", "选择翻译语言对", "选择拾音模式", "开始实时翻译", "翻译播报到耳机并显示字幕"]
  },
  {
    id: "9",
    name: "通话翻译",
    description: "电话通话实时翻译功能，支持双方通话内容实时翻译，打破语言障碍进行跨国电话沟通。每月5小时免费时长。",
    screenshot: "/prd-screenshots/12-translate.png",
    rules: [
      "支持来电和去电的实时翻译",
      "翻译后的语音自动播放给对方",
      "可选择对方听到翻译后的合成语音或原声+字幕",
      "通话记录自动保存翻译文本，支持回顾",
      "支持VoIP通话（微信语音、WhatsApp等）",
      "通话翻译时长与其他翻译功能共享5小时免费额度"
    ],
    exceptions: [
      "通话中网络波动：显示\"网络不稳定\"，翻译可能延迟或中断，保持通话不中断",
      "对方听不清翻译语音：提供\"重新播放\"按钮，可调节合成语音音量",
      "翻译错误：支持手动纠正并重新播放纠正后的翻译",
      "通话时长超过剩余翻译时长：提前5分钟提醒，时长用尽自动切换为原声通话",
      "对方使用方言/口音：识别准确率下降时提示，建议使用标准发音",
      "未登录时：功能不可用"
    ],
    flowSteps: ["来电/去电触发", "选择是否开启通话翻译", "设置翻译语言", "通话中实时翻译并播报", "通话结束保存翻译记录"]
  },
  {
    id: "10",
    name: "会议总结",
    description: "会议录音和AI智能总结功能，自动生成会议纪要、待办事项和关键点提取。每月5小时免费时长。",
    screenshot: "/prd-screenshots/12-translate.png",
    rules: [
      "支持录制会议音频，自动转写为文字",
      "AI智能生成会议摘要、关键决策、待办事项",
      "支持多语言会议，自动识别并翻译",
      "会议记录云端存储，支持搜索和分享",
      "支持标记重要时刻，快速定位回放",
      "录音时长与翻译功能共享5小时免费额度",
      "付费时长可单独购买会议包"
    ],
    exceptions: [
      "录音权限未授权：弹窗引导授权，未授权则功能不可用",
      "存储空间不足：提示\"存储空间不足，请清理后继续\"，提供清理建议",
      "转写失败：显示\"转写失败，录音已保存，稍后将自动重试\"",
      "会议时长超限：单次会议最长4小时，超时自动分段保存",
      "AI总结生成失败：显示\"总结生成中，请稍后查看\"，后台持续重试",
      "多人会议区分说话人失败：提示\"无法区分说话人，所有内容合并显示\"",
      "未登录时：功能不可用，显示登录提示"
    ],
    flowSteps: ["开始会议录音", "实时显示转写文字", "标记重要时刻", "结束录音", "AI生成会议总结", "保存并分享会议纪要"]
  },
  {
    id: "11",
    name: "翻译时长充值",
    description: "翻译服务时长管理和充值功能，支持查看各功能剩余时长、套餐购买和多种支付方式。",
    screenshot: "/prd-screenshots/12-translate.png",
    rules: [
      "每月赠送5小时免费时长，每月1日自动重置",
      "免费时长由面对面翻译、同声传译、通话翻译、会议总结共享",
      "付费购买的时长永久有效，不会过期清零",
      "优先消耗免费额度，免费额度用尽后消耗付费时长",
      "套餐包括：1小时/9.9元、5小时/39元、10小时/69元、20小时/119元",
      "支付方式支持：支付宝、微信支付、Apple Pay",
      "首次充值享8折优惠"
    ],
    exceptions: [
      "未登录时充值：弹窗提示需要登录，引导用户登录后再充值",
      "支付失败：显示失败原因（余额不足/网络错误/支付取消），提供重试和切换支付方式",
      "网络不可用：显示\"网络连接失败，请检查网络后重试\"",
      "套餐价格变动：结算时提示\"价格已更新\"，显示最新价格需用户确认",
      "重复支付：检测到重复订单，提示\"订单处理中，请勿重复支付\"",
      "时长到账延迟：支付成功但时长未到账，显示\"时长充值中，请稍候\"，最长5分钟到账"
    ],
    flowSteps: ["从翻译页面点击时长入口或个人中心", "查看当前剩余时长明细", "选择充值套餐", "选择支付方式", "完成支付", "时长即时到账"]
  },
  {
    id: "12",
    name: "耳机固件升级",
    description: "耳机固件OTA升级功能，支持检查更新、下载和安装新固件，获取新功能和问题修复。",
    screenshot: "/prd-screenshots/03-device-detail.png",
    rules: [
      "自动检测新版本固件，有更新时设备卡片显示红点",
      "显示新版本号、更新大小、更新说明",
      "升级前自动检查电量（需>30%）和存储空间",
      "升级过程显示进度条，预计剩余时间",
      "升级期间耳机不可使用，需保持蓝牙连接",
      "支持稳定版和Beta版固件切换（Beta需手动开启）"
    ],
    exceptions: [
      "电量不足：显示\"电量低于30%，请充电后升级\"，升级按钮禁用",
      "网络中断：下载中断后显示\"网络已断开\"，保留下载进度，恢复后可继续",
      "升级失败：显示失败原因，提供\"重试\"和\"恢复出厂固件\"选项",
      "升级中断（蓝牙断开/耳机放入盒中）：提示\"升级中断，设备可能需要重新配对\"",
      "存储空间不足：提示\"空间不足，请在设备管理中清理\"",
      "Beta版不稳定：安装前警告\"Beta版本可能不稳定，是否继续？\""
    ],
    flowSteps: ["收到更新提醒或手动检查", "查看更新说明", "确认电量和网络", "点击开始升级", "等待下载和安装", "重启耳机完成升级"]
  },
  {
    id: "13",
    name: "查找耳机",
    description: "定位丢失耳机的功能，支持播放提示音和显示最后断开位置。",
    screenshot: "/prd-screenshots/03-device-detail.png",
    rules: [
      "在线模式：耳机播放高音量提示音（持续30秒或手动停止）",
      "离线模式：显示最后断开连接的位置（需开启位置权限）",
      "支持分别查找左耳、右耳或同时查找",
      "充电盒内的耳机也可播放提示音",
      "地图显示最后位置和当前距离",
      "支持标记地点和添加备注"
    ],
    exceptions: [
      "耳机离线且无位置记录：显示\"无法获取位置信息，请确保之前已开启位置权限\"",
      "耳机在盒中且盒盖关闭：提示\"耳机在充电盒中，声音可能较小\"",
      "电量耗尽：显示\"耳机电量已耗尽，无法播放提示音\"，仅显示最后位置",
      "位置权限未授权：提示\"开启位置权限以记录设备位置\"，引导设置",
      "最后位置过旧（>7天）：显示\"位置信息可能不准确\"警告"
    ],
    flowSteps: ["进入查找耳机功能", "选择查找左耳/右耳/全部", "耳机播放提示音", "根据声音定位", "或查看地图最后位置"]
  },
  {
    id: "14",
    name: "个人中心",
    description: "用户个人信息中心，展示账号信息、设备统计、翻译时长、账号设置等。",
    screenshot: "/prd-screenshots/07-profile.png",
    rules: [
      "显示用户头像、昵称、会员等级",
      "翻译时长显示：本月剩余/总购买时长",
      "设备统计：已连接设备数、使用天数",
      "功能入口：我的订单、优惠券、会员中心、帮助反馈",
      "设置入口：账号安全、通知设置、深色模式开关、连接三方应用",
      "版本信息和用户协议链接"
    ],
    exceptions: [
      "未登录状态：显示登录/注册按钮，统计数据显示\"--\"，需登录功能标注\"需登录\"",
      "头像加载失败：显示默认头像占位图",
      "会员过期：相关会员入口显示\"已过期\"，引导续费",
      "数据加载失败：显示\"数据加载失败\"，提供刷新按钮",
      "账号异常：显示安全提示横幅，建议修改密码"
    ],
    flowSteps: ["点击\"我的\"进入个人中心", "查看个人信息和统计", "管理翻译时长", "进入各功能设置", "修改个人设置"]
  },
  {
    id: "15",
    name: "健康档案",
    description: "用户健康信息管理，为耳机健康功能（如心率监测、入耳检测）提供基础数据支持。",
    screenshot: "/prd-screenshots/08-health.png",
    rules: [
      "基本信息包括：身高、体重、出生日期、性别",
      "用于耳机心率监测的数据校准",
      "支持信息编辑和历史记录查看",
      "数据仅存储在本地或用户云端，保护隐私",
      "可选择是否同步到三方健康应用"
    ],
    exceptions: [
      "未填写基本信息：部分健康功能精度下降，提示\"完善信息以获得更准确的数据\"",
      "数据输入超出范围：输入时即时校验，提示\"请输入合理数值\"",
      "数据同步冲突：当本地和云端数据不一致时，提示用户选择保留哪份",
      "未登录时：可填写但不会云端同步，登录后可选择同步"
    ],
    flowSteps: ["进入健康档案", "查看或编辑基本信息", "选择数据同步方式", "保存更改"]
  },
  {
    id: "16",
    name: "添加设备",
    description: "新设备配对流程，支持蓝牙自动扫描发现耳机设备，引导用户完成配对。",
    screenshot: "/prd-screenshots/09-add-device.png",
    rules: [
      "自动开启蓝牙并扫描附近设备",
      "耳机需打开充电盒盖进入配对模式",
      "发现的设备显示名称、型号和信号强度",
      "配对提示指导用户操作（含动画演示）",
      "配对成功后自动跳转设备详情并初始化设置"
    ],
    exceptions: [
      "蓝牙权限未授权：弹窗引导用户开启蓝牙权限",
      "扫描无设备：提示\"请打开耳机充电盒盖\"，显示操作指引动画",
      "配对PIN码错误：提示\"配对码错误\"，显示设备默认PIN说明",
      "设备已被其他账号绑定：提示\"设备已绑定其他账号\"，提供解绑指引",
      "配对超时：30秒后提示超时，可重新扫描",
      "同型号设备存在：提示\"已有相同设备，是否继续添加？\""
    ],
    flowSteps: ["点击添加设备", "打开耳机盒盖", "系统扫描发现设备", "选择设备点击配对", "等待配对完成", "进入设备初始化"]
  },
  {
    id: "17",
    name: "登录注册",
    description: "用户认证系统，支持多种登录方式，部分高级功能需登录后使用。",
    screenshot: "/prd-screenshots/10-login.png",
    rules: [
      "支持手机号、邮箱、密码三种登录方式",
      "手机号登录需验证码验证，60秒可重发",
      "第三方登录支持微信、QQ、Apple",
      "登录前需同意用户协议和隐私政策",
      "支持跳过登录（访客模式），基础功能可用，翻译等功能需登录"
    ],
    exceptions: [
      "手机号格式错误：输入时即时校验",
      "验证码错误/过期：提示\"验证码错误或已过期\"",
      "验证码发送频繁：提示\"操作频繁，请X分钟后再试\"",
      "账号不存在：提示\"账号不存在，是否立即注册？\"",
      "密码错误次数过多：账号临时锁定30分钟",
      "第三方授权取消：返回登录页",
      "网络超时：显示\"网络连接超时\""
    ],
    flowSteps: ["打开应用", "选择登录方式", "输入账号信息", "验证身份", "登录成功进入首页"]
  },
  {
    id: "18",
    name: "消息通知",
    description: "系统消息中心，管理设备通知、翻译时长提醒、系统消息等。",
    screenshot: "/prd-screenshots/11-notifications.png",
    rules: [
      "消息分类：全部、未读、设备、翻译、系统",
      "未读消息数量显示红点",
      "支持全部已读和删除操作",
      "重要消息（如电量警告、时长不足）突出显示",
      "消息按时间倒序排列"
    ],
    exceptions: [
      "无消息记录：显示\"暂无消息\"空状态",
      "消息加载失败：显示重试按钮",
      "推送权限未开启：顶部提示开启通知权限",
      "删除消息失败：Toast提示失败"
    ],
    flowSteps: ["点击通知图标", "查看消息列表", "切换分类筛选", "点击查看详情", "处理或删除消息"]
  },
  {
    id: "19",
    name: "发现页",
    description: "内容发现中心，提供耳机使用技巧、音乐推荐、活动资讯等精选内容。",
    screenshot: "/prd-screenshots/13-discover.png",
    rules: [
      "内容分类：推荐、使用技巧、音乐推荐、固件资讯、活动",
      "热门活动展示参与人数和奖品",
      "文章支持点赞、收藏、分享",
      "定期更新内容，显示发布时间"
    ],
    exceptions: [
      "内容加载失败：显示刷新按钮",
      "活动已结束：显示\"已结束\"标签",
      "收藏失败：Toast提示",
      "未登录时：可浏览内容，互动功能需登录"
    ],
    flowSteps: ["进入发现页", "浏览推荐内容", "选择分类查看", "阅读文章或参与活动", "收藏或分享内容"]
  },
  {
    id: "20",
    name: "商城",
    description: "耳机配件及周边商城，提供产品浏览、购买功能。",
    screenshot: "/prd-screenshots/14-shop.png",
    rules: [
      "商品分类：配件、耳套、保护套、充电盒、线缆",
      "商品展示价格、评分、销量",
      "支持商品收藏和加入购物车",
      "服务承诺：包邮、正品保证、7天退换"
    ],
    exceptions: [
      "商品已售罄：显示\"已售罄\"，支持到货提醒",
      "库存不足：加购时提示",
      "价格变动：结算时提示",
      "收藏失败：提示原因",
      "未登录时：可浏览，购买需登录"
    ],
    flowSteps: ["进入商城", "浏览商品分类", "查看商品详情", "加入购物车", "结算购买"]
  },
  {
    id: "21",
    name: "连接三方应用",
    description: "支持连接Apple Music、Spotify等音乐应用和Apple健康等健康应用，实现数据互通。",
    screenshot: "/prd-screenshots/18-profile-updated.png",
    rules: [
      "音乐平台：Apple Music、Spotify、QQ音乐、网易云音乐",
      "健康平台：Apple健康、微信运动",
      "连接方式：账号授权",
      "音乐平台连接后可在耳机端直接控制播放"
    ],
    exceptions: [
      "授权失败：提示重新授权",
      "应用未安装：引导安装",
      "连接过期：需重新授权",
      "三方服务不可用：显示稍后重试",
      "未登录时：功能不可用"
    ],
    flowSteps: ["进入连接设置", "选择应用", "登录授权", "设置同步选项", "完成连接"]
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

  const generateWordDocument = async () => {
    setIsGenerating(true)
    
    try {
      const children: (Paragraph | Table)[] = []
      
      const fetchImageAsArrayBuffer = async (url: string): Promise<ArrayBuffer | null> => {
        try {
          const response = await fetch(url)
          if (!response.ok) return null
          return await response.arrayBuffer()
        } catch {
          return null
        }
      }
      
      children.push(
        new Paragraph({
          text: "Auroai Link PRD 产品需求文档",
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 }
        })
      )
      
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `生成时间: ${new Date().toLocaleString('zh-CN')}`,
              color: "666666",
              size: 20
            })
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 }
        })
      )

      children.push(
        new Paragraph({
          text: "目录",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 400, after: 200 }
        })
      )
      
      features.forEach((feature, index) => {
        children.push(
          new Paragraph({
            children: [
              new TextRun({ text: `${index + 1}. ${feature.name}`, size: 22 })
            ],
            spacing: { after: 100 }
          })
        )
      })

      children.push(
        new Paragraph({
          text: "",
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "CCCCCC" } },
          spacing: { before: 400, after: 400 }
        })
      )

      for (let index = 0; index < features.length; index++) {
        const feature = features[index]
        
        children.push(
          new Paragraph({
            text: `${index + 1}. ${feature.name}`,
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 600, after: 200 }
          })
        )

        children.push(
          new Paragraph({
            text: "功能介绍",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 100 }
          })
        )
        children.push(
          new Paragraph({
            children: [new TextRun({ text: feature.description, size: 22 })],
            spacing: { after: 200 }
          })
        )

        children.push(
          new Paragraph({
            text: "界面截图",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 100 }
          })
        )
        
        const imageBuffer = await fetchImageAsArrayBuffer(feature.screenshot)
        if (imageBuffer) {
          children.push(
            new Paragraph({
              children: [
                new ImageRun({
                  data: imageBuffer,
                  transformation: { width: 180, height: 390 },
                  type: "png"
                })
              ],
              alignment: AlignmentType.CENTER,
              spacing: { after: 200 }
            })
          )
        } else {
          children.push(
            new Paragraph({
              children: [new TextRun({ text: `[截图: ${feature.screenshot}]`, size: 20, color: "999999", italics: true })],
              alignment: AlignmentType.CENTER,
              spacing: { after: 200 }
            })
          )
        }

        children.push(
          new Paragraph({
            text: "用户流程",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 100 }
          })
        )
        
        const flowCells = feature.flowSteps.map((step, i) => {
          const cellChildren = [
            new Paragraph({
              children: [new TextRun({ text: `${i + 1}`, bold: true, size: 20, color: "FFFFFF" })],
              alignment: AlignmentType.CENTER
            }),
            new Paragraph({
              children: [new TextRun({ text: step, size: 18 })],
              alignment: AlignmentType.CENTER
            })
          ]
          return new TableCell({
            children: cellChildren,
            shading: { fill: i === 0 ? "3b82f6" : i === feature.flowSteps.length - 1 ? "22c55e" : "60a5fa" },
            width: { size: 100 / feature.flowSteps.length, type: WidthType.PERCENTAGE }
          })
        })
        
        children.push(
          new Table({
            rows: [new TableRow({ children: flowCells })],
            width: { size: 100, type: WidthType.PERCENTAGE }
          })
        )
        
        children.push(
          new Paragraph({
            children: [
              new TextRun({ text: feature.flowSteps.join("  →  "), size: 20, color: "1e40af" })
            ],
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 200 }
          })
        )

        children.push(
          new Paragraph({
            text: "业务规则",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 100 }
          })
        )
        feature.rules.forEach((rule, i) => {
          children.push(
            new Paragraph({
              children: [
                new TextRun({ text: `${i + 1}. `, bold: true, size: 22, color: "22c55e" }),
                new TextRun({ text: rule, size: 22 })
              ],
              spacing: { after: 80 }
            })
          )
        })

        children.push(
          new Paragraph({
            text: "异常场景处理",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 100 }
          })
        )
        feature.exceptions.forEach((exception, i) => {
          children.push(
            new Paragraph({
              children: [
                new TextRun({ text: `${i + 1}. `, bold: true, size: 22, color: "f59e0b" }),
                new TextRun({ text: exception, size: 22 })
              ],
              spacing: { after: 80 }
            })
          )
        })

        children.push(
          new Paragraph({
            text: "",
            border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: "EEEEEE" } },
            spacing: { before: 300, after: 100 }
          })
        )
      }

      children.push(
        new Paragraph({
          children: [new TextRun({ text: "--- 文档结束 ---", color: "999999", size: 20 })],
          alignment: AlignmentType.CENTER,
          spacing: { before: 600 }
        })
      )

      const doc = new Document({
        sections: [{ properties: {}, children: children }]
      })

      const blob = await Packer.toBlob(doc)
      saveAs(blob, "Auroai_Link_PRD文档.docx")
    } catch (error) {
      console.error("生成文档失败:", error)
      alert("生成文档失败，请重试")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-500" />
              <div>
                <h1 className="text-xl font-bold">Auroai Link PRD</h1>
                <p className="text-sm text-gray-500">产品需求文档 v2.0</p>
              </div>
            </div>
            <Button 
              onClick={generateWordDocument}
              disabled={isGenerating}
              className="gap-2"
            >
              <Download className="w-4 h-4" />
              {isGenerating ? "生成中..." : "下载Word"}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Overview */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>产品概述</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Auroai Link 是一款智能耳机管理应用，专注于无线耳机的连接管理、音频设置和AI翻译功能。
              支持降噪设置、均衡器调节、手势控制等核心功能，并提供面对面翻译、同声传译、通话翻译、会议总结等AI语音服务，
              每月提供5小时免费翻译时长。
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
                <div className="text-2xl font-bold text-purple-600">5h</div>
                <div className="text-sm text-gray-500">月免费翻译</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="space-y-4">
          {features.map((feature, index) => (
            <Card key={feature.id} className="overflow-hidden">
              <button
                onClick={() => toggleFeature(feature.id)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <span className="font-medium">{feature.name}</span>
                </div>
                {expandedFeatures.includes(feature.id) ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              
              {expandedFeatures.includes(feature.id) && (
                <CardContent className="border-t pt-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Left: Screenshot */}
                    <div>
                      <h4 className="font-medium mb-2 text-gray-700">界面截图</h4>
                      <div className="relative aspect-[9/19.5] bg-gray-100 rounded-lg overflow-hidden max-w-[200px]">
                        <Image
                          src={feature.screenshot}
                          alt={feature.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                    
                    {/* Right: Details */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2 text-gray-700">功能介绍</h4>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2 text-gray-700">用户流程</h4>
                        <div className="flex flex-wrap items-center gap-1 text-xs">
                          {feature.flowSteps.map((step, i) => (
                            <span key={i} className="flex items-center">
                              <span className={`px-2 py-1 rounded ${
                                i === 0 ? "bg-blue-100 text-blue-700" :
                                i === feature.flowSteps.length - 1 ? "bg-green-100 text-green-700" :
                                "bg-gray-100 text-gray-700"
                              }`}>
                                {step}
                              </span>
                              {i < feature.flowSteps.length - 1 && (
                                <span className="mx-1 text-gray-400">→</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2 text-gray-700">业务规则</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {feature.rules.map((rule, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-green-500 mt-0.5">✓</span>
                              {rule}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="bg-amber-50 rounded-lg p-3">
                        <h4 className="font-medium mb-2 text-amber-800 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" />
                          异常场景处理
                        </h4>
                        <ul className="text-sm text-amber-900 space-y-1">
                          {feature.exceptions.map((ex, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-amber-500 mt-0.5">⚠</span>
                              {ex}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
