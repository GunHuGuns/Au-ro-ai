"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, FileText, ChevronDown, ChevronUp, AlertTriangle } from "lucide-react"
import Image from "next/image"
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, Table, TableRow, TableCell, WidthType, ImageRun } from "docx"
import { saveAs } from "file-saver"

// PRD 功能数据 - 包含异常场景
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
      "底部导航栏固定，包含首页、发现、商城、设备、我的五个入口"
    ],
    exceptions: [
      "网络断开时：显示离线提示横幅，设备状态显示\"无法获取\"，缓存显示最后同步数据",
      "无设备连接时：显示空状态引导页，提供\"添加设备\"按钮和设备推荐",
      "蓝牙关闭时：顶部弹出提示\"蓝牙已关闭\"，提供一键开启按钮",
      "设备电量低于20%时：设备卡片电量文字变红，推送低电量提醒",
      "设备离线超过24小时：显示\"设备长时间未连接\"警告，建议重新配对"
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
      "设备分类包括：手表、耳机、体脂秤、手环",
      "蓝牙状态实时显示，自动扫描附近设备",
      "设备列表按连接状态排序，已连接优先",
      "每个设备卡片显示型号、电量、连接状态"
    ],
    exceptions: [
      "蓝牙未开启：页面顶部显示蓝牙关闭提示，设备列表灰显，提供开启蓝牙按钮",
      "搜索无结果：显示\"未找到相关设备\"，建议检查设备名称或尝试其他关键词",
      "扫描超时（30秒）：显示\"扫描完成，未发现新设备\"，提供重新扫描按钮",
      "设备固件过旧：设备卡片显示\"固件更新\"徽章，点击进入固件升级流程",
      "设备配对失败：弹窗显示失败原因，提供重试和帮助链接"
    ],
    flowSteps: ["进入设备管理页面", "系统检测蓝牙状态", "自动扫描附近设备", "展示设备分类和列表", "用户可搜索或筛选设备"]
  },
  {
    id: "3",
    name: "设备详情",
    description: "单个设备的详细信息页面，包含设备概览、运动数据、健康数据，以及快捷控制功能。",
    screenshot: "/prd-screenshots/03-device-detail.png",
    rules: [
      "顶部Tab支持切换概览、运动、健康三个视图",
      "设备图标和名称居中显示",
      "电量进度条根据剩余电量显示不同颜色（>50%绿色，20-50%黄色，<20%红色）",
      "快捷控制按钮支持：查找手机、音乐控制、来电提醒、勿扰模式",
      "手表功能入口包括：表盘市场、应用管理"
    ],
    exceptions: [
      "设备断开连接：页面顶部显示\"设备已断开\"横幅，功能按钮禁用，显示重新连接按钮",
      "数据同步失败：显示\"数据同步失败\"提示，提供重试按钮，显示最后成功同步时间",
      "设备正在充电：电量区域显示充电动画，预计充满时间",
      "设备存储空间不足：显示存储警告，提供清理建议",
      "功能不支持：不支持的功能按钮灰显，点击提示\"当前设备不支持此功能\""
    ],
    flowSteps: ["从设备列表点击设备", "加载设备详细信息", "显示设备状态和电量", "用户可使用快捷控制", "点击功能入口进入子页面"]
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
    exceptions: [
      "网络不可用：显示离线提示，已下载表盘可正常使用，在线表盘显示\"网络不可用\"",
      "表盘下载失败：显示下载失败原因（网络错误/存储不足/服务器错误），提供重试按钮",
      "设备存储已满：安装按钮变为\"存储不足\"，提示用户删除已有表盘",
      "表盘不兼容：显示\"不支持当前设备\"，按钮禁用",
      "同步超时：显示\"同步超时，请靠近设备重试\"，保持蓝牙连接状态"
    ],
    flowSteps: ["进入表盘市场", "浏览或搜索表盘", "选择喜欢的表盘预览", "点击安装按钮", "表盘自动同步到手表"]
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
    exceptions: [
      "应用安装失败：弹窗显示失败原因，提供重试和反馈入口",
      "系统应用无法卸载：卸载按钮隐藏或显示\"系统应用\"标签",
      "应用更新可用：显示更新徽章，支持一键更新或批量更新",
      "存储空间不足：新应用安装按钮禁用，提示\"存储空间不足，请卸载部分应用\"",
      "应用商店加载失败：显示加载失败页面，提供刷新按钮和离线提示"
    ],
    flowSteps: ["进入应用管理页面", "查看已安装应用列表", "切换到应用商店浏览", "下载或卸载应用", "应用自动同步到设备"]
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
    exceptions: [
      "无运动记录：显示空状态，引导用户开始第一次运动",
      "GPS信号弱：运动开始前提示\"GPS信号弱，轨迹可能不准确\"，允许继续或等待",
      "运动数据同步延迟：显示\"数据同步中...\"，展示最后同步时间",
      "运动中设备断开：自动暂停记录，提示\"设备断开，运动已暂停\"，支持手动继续或结束",
      "运动数据异常：检测到异常数据（如心率>200）标记为\"数据可能不准确\""
    ],
    flowSteps: ["进入运动页面", "选择运动类型", "点击开始运动", "运动中实时记录数据", "结束运动查看统计"]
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
      "深色模式通过开关切换",
      "支持连接三方应用（微信运动、Apple健康等）"
    ],
    exceptions: [
      "未登录状态：显示登录/注册按钮，统计数据显示\"--\"，需登录功能标注\"需登录\"",
      "健康数据加载失败：显示\"数据加载失败\"，提供刷新按钮",
      "三方连接失败：弹窗显示失败原因，提供重试和帮助文档链接",
      "会员过期：相关会员功能入口显示\"已过期\"，点击进入续费页面",
      "账号异常：显示安全提示，建议修改密码或联系客服"
    ],
    flowSteps: ["进入个人中心", "查看个人统计数据", "编辑健康目标", "查看健康报告", "管理账号设置"]
  },
  {
    id: "8",
    name: "健康档案",
    description: "用户健康信息管理，包含���体基本信息、健康状况记录。",
    screenshot: "/prd-screenshots/08-health.png",
    rules: [
      "BMI指数自动计算并显示健康等级",
      "基本信息包括：身高、体重、血型、静息心率、出生日期",
      "健康状况记录：过敏史、用药情况",
      "支持信息编辑和历史记录查看",
      "数据变化自动生成健康趋势图"
    ],
    exceptions: [
      "未填写基本信息：显示信息引导，部分功能（如BMI计算）不可用",
      "数据输入超出范围：输入时即时校验，提示\"请输入合理数值\"（如体重1-500kg）",
      "健康警告：BMI超标时显示红色警告和健康建议",
      "数据同步冲突：当本地和云端数据不一致时，提示用户选择保留哪份数据",
      "隐私数据导出：需二次验证身份，支持导出健康报告PDF"
    ],
    flowSteps: ["进入健康档案", "查看BMI和基本信息", "点击编辑按钮修改", "记录健康状况变化", "查看健康趋势分析"]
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
    exceptions: [
      "蓝牙权限未授权：弹窗引导用户开启蓝牙权限，提供跳转系统设置按钮",
      "蓝牙硬件异常：显示\"蓝牙不可用\"，建议重启手机或检查蓝牙功能",
      "扫描无设备：提示\"确保设备已开机并处于配对模式\"，提供帮助链接",
      "配对PIN码错误：提示\"配对码错误，请重试\"，提供查看配对码帮助",
      "设备已被其他账号绑定：提示\"设备已绑定其他账号\"，提供解绑指引或联系客服"
    ],
    flowSteps: ["点击添加设备按钮", "系统开启蓝牙扫描", "发现附近设备并展示", "用户选择设备点击连接", "完成配对进入设备详情"]
  },
  {
    id: "10",
    name: "登录注册",
    description: "用户认证系统，支持多种登录方式，保障账号安全。",
    screenshot: "/prd-screenshots/10-login.png",
    rules: [
      "支持手机号、邮箱、密码三种登录方式",
      "手机号登录需验证码验证，60秒可重发",
      "第三方登录支持微信、QQ、Apple",
      "登录前需同意用户协议和隐私政策",
      "支持跳过登录（访客模式，功能受限）"
    ],
    exceptions: [
      "手机号格式错误：输入时即时校验，提示\"请输入正确的手机号\"",
      "验证码错误/过期：提示\"验证码错误或已过期\"，支持重新发送",
      "验证码发送频繁：提示\"操作频繁，请X分钟后再试\"",
      "账号不存在：提示\"账号不存在，是否立即注册？\"",
      "密码错误次数过多：账号临时锁定，提示\"密码错误次数过多，请30分钟后重试或找回密码\"",
      "第三方授权取消：返回登录页，不显示错误提示",
      "网络超时：显示\"网络连接超时，请检查网络后重试\""
    ],
    flowSteps: ["打开应用进入登录页", "选择登录方式", "输入账号信息", "验证身份", "登录成功进入首页"]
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
    exceptions: [
      "无消息记录：显示空状态\"暂无消息\"，可下拉刷新",
      "消息加载失败：显示\"加载失败\"，提供重试按钮",
      "推送权限未开启：顶部显示\"开启通知权限，及时接收健康提醒\"横幅",
      "消息同步延迟：显示\"同步中...\"，完成后自动刷新列表",
      "删除消息失败：Toast提示\"删除失败，请重试\""
    ],
    flowSteps: ["点击通知图标进入", "查看未读消息列表", "切换分类筛选消息", "点击消息查看详情", "处理或删除消息"]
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
    exceptions: [
      "网络不可用：显示\"翻译需要网络连接\"，离线时可查看历史记录",
      "语音识别失败：提示\"未识别到语音，请重试\"，建议靠近麦克风说话",
      "翻译服务繁忙：提示\"服务繁忙，请稍后重试\"",
      "不支持的语言对：提示\"暂不支持该语言对翻译\"",
      "麦克风权限未授权：弹窗引导开启麦克风权限"
    ],
    flowSteps: ["进入翻译功能", "选择源语言和目标语言", "点击麦克风开始说话", "系统自动识别并翻译", "显示翻译结果并可朗读"]
  },
  {
    id: "12.5",
    name: "翻译时长充值",
    description: "翻译服务时长管理和充值功能，支持查看剩余时长、套餐购买和多种支付方式。",
    screenshot: "/prd-screenshots/12-translate.png",
    rules: [
      "每月赠送5小时免费翻译时长，每月1日自动重置",
      "付费购买的时长永久有效，不会过期清零",
      "优先消耗免费额度，免费额度用尽后消耗付费时长",
      "套餐包括：1小时/5小时/10小时/20小时",
      "支付方式支持：支付宝、微信支付、Apple Pay"
    ],
    exceptions: [
      "未登录时充值：弹窗提示需要登录，引导用户登录后再充值",
      "额度不足时使用翻译：显示\"时长已用尽\"提示，引导充值页面",
      "支付失败：显示失败原因，提供重试按钮和切换支付方式选项",
      "网络不可用：显示\"网络连接失败，请检查网络后重试\"",
      "套餐价格变动：结算时提示\"价格已更新\"，显示最新价格"
    ],
    flowSteps: ["从翻译页面点击时长入口", "查看当前剩余时长", "选择充值套餐", "选择支付方式", "完成支付后时长到账"]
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
      "社区群组支持���入和互动",
      "文章支持点赞、评论、收藏和分享"
    ],
    exceptions: [
      "内容加载失败：显示\"内容加载失败\"占位图，提供刷新按钮",
      "活动已结束：活动卡片显示\"已结束\"标签，点击可查看结果",
      "活动名额已满：报名按钮变为\"已满员\"，支持加入候补",
      "视频播放失败：显示播放错误提示，提供重试和切换清晰度选项",
      "评论发送失败：Toast提示\"发送失败\"，保留草稿可重试"
    ],
    flowSteps: ["进入发现页面", "浏览推荐内容或选择分类", "点击活动卡片查看详情并参与", "观看视频课程学习", "加入社区群组交流"]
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
    exceptions: [
      "商品已售罄：按钮显示\"已售罄\"，支持\"到货提醒\"",
      "秒杀已结束：倒计时变为\"已结束\"，价格恢复原价",
      "库存不足：加购时提示\"库存仅剩X件\"",
      "价格变动：结算时若价格变化，弹窗提示\"商品价格已更新\"",
      "收藏失败：Toast提示失败原因（如未登录、网络错误）",
      "商品下架：详情页显示\"商品已下架\"，推荐相似商品"
    ],
    flowSteps: ["进入商城首页", "浏览banner活动或选择分类", "查看限时秒杀商品", "浏览热销推荐商品", "点击商品进入详情购买"]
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
    exceptions: [
      "数据加载失败：图表区域显示加载失败占位图，提供刷新按钮",
      "无使用记录：显示引导页\"开始您的第一天吧\"",
      "连续天数中断：显示\"昨日未使用，连续天数已重置\"提示",
      "数据同步中：显示骨架屏加载动画",
      "历史数据缺失：图表缺失月份显示灰色，hover提示\"暂无数据\""
    ],
    flowSteps: ["从个人中心点击累计天数", "查看总天数和连续记录", "浏览月度统计图表", "查看已达成和待达成里程碑"]
  },
  {
    id: "16",
    name: "累计步数统计",
    description: "展示用户累计步数、行走距离、消耗热量，以及每周步数趋势和个人记录。",
    screenshot: "/prd-screenshots/16-stats-steps.png",
    rules: [
      "累计步数以万步为单位显示",
      "累计公里数和累计千卡同步显示",
      "本周步数柱状图区分达标/未达标（达标绿色，未达标灰色）",
      "目标完成百分比可视化展示",
      "个人记录包括：单日最高、单周最高、单月最高"
    ],
    exceptions: [
      "无步数数据：显示\"暂无步数记录\"，引导连接设备或手动记录",
      "设备数据延迟：显示\"数据同步中，可能存在延迟\"",
      "步数数据异常（单日>100000步）：标记为\"数据异常\"，不计入统计",
      "目标未设置：目标完成区域显示\"请先设置每日步数目标\"",
      "数据计算中：统计数字显示加载动画"
    ],
    flowSteps: ["从个人中心点击累计步数", "查看总步数和延伸数据", "浏览本周每日步数图表", "查看目标完成进度", "查看个人历史记录"]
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
    exceptions: [
      "无成就记录：显示\"开始您的成就之旅\"引导页",
      "成就数据加载失败：显示加载失败，提供重试按钮",
      "成就解锁通知延迟：后台检测到解锁后补发通知",
      "等级计算错误：显示提示\"点数正在校准中\"",
      "隐藏成就：未达成时显示\"???\"，达成后揭示具体内容"
    ],
    flowSteps: ["从个人中心点击获得成就", "查看当前等级和总点数", "浏览各分类成就列表", "查看已解锁和待解锁成就", "了解下一等级所需点数"]
  },
  {
    id: "18",
    name: "未登录状态交互",
    description: "未登录用户的功能限制和引导登录的交互设计，保证基本功能可用的同时引导用户登录。",
    screenshot: "/prd-screenshots/18-profile-updated.png",
    rules: [
      "未登录时个人中心显示登录/注册按钮",
      "统计数据显示为占位符\"--\"",
      "需登录功能标注\"需登录\"标签",
      "点击需登录功能弹出登录提示弹窗",
      "设备管理、通知设置等基础功能无需登录可用",
      "连接三方、数据报告、健康档案等核心功能需登录"
    ],
    exceptions: [
      "访客数据丢失风险：首次使用弹窗提醒\"登录后可同步数据到云端\"",
      "功能限制提示：点击受限功能显示具体原因\"登录后可使用此功能\"",
      "登录弹窗取消：关闭弹窗后可继续浏览，不强制登录",
      "会话过期：自动跳转登录页，提示\"登录已过期，请重新登录\"",
      "多端登录冲突：提示\"您的账号已在其他设备登录\"，可选择踢出其他设备"
    ],
    flowSteps: ["未登录用户进入个人中心", "查看基本信息提示登录", "点击需登录功能", "弹出登录提示弹窗", "选择登录或取消继续浏览"]
  },
  {
    id: "19",
    name: "连接三方应用",
    description: "支持连接微信运动、Apple健康、Keep、Strava等第三方健康应用，实现数据互通。",
    screenshot: "/prd-screenshots/18-profile-updated.png",
    rules: [
      "支持平台：微信运动、支付宝、Apple健康、Strava、Keep",
      "连接方式：扫码授权或账号授权",
      "数据同步方向：可设置单向或双向同步",
      "同步频率：实时同步、每小时、每日可选",
      "已连接应用显示最后同步时间和同步状态"
    ],
    exceptions: [
      "授权失败：���示\"授权失败，请重试\"，提供重新授权按钮",
      "授权取消：返回连接列表，不显示错误信息",
      "应用未安装：提示\"请先安装XXX应用\"，提供应用商店跳转",
      "同步冲突：提示\"数据存在冲突\"，让用户选择以哪边数据为准",
      "连接过期：显示\"授权已过期\"，需重新授权",
      "三方服务不可用：显示\"XXX服务暂时不可用，请稍后重试\""
    ],
    flowSteps: ["进入连接三方设置", "选择要连接的应用", "扫码或登录授权", "设置同步选项", "完成连接开始同步"]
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
      
      // 辅助函数：获取截图并转换为 ArrayBuffer
      const fetchImageAsArrayBuffer = async (url: string): Promise<ArrayBuffer | null> => {
        try {
          const response = await fetch(url)
          if (!response.ok) return null
          return await response.arrayBuffer()
        } catch {
          return null
        }
      }
      
      // 标题
      children.push(
        new Paragraph({
          text: "Auroai Link PRD 产品需求文档",
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 }
        })
      )
      
      // 生成时间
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

      // 目录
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

      // 分割线
      children.push(
        new Paragraph({
          text: "",
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "CCCCCC" } },
          spacing: { before: 400, after: 400 }
        })
      )

      // 每个功能模块
      for (let index = 0; index < features.length; index++) {
        const feature = features[index]
        
        // 功能标题
        children.push(
          new Paragraph({
            text: `${index + 1}. ${feature.name}`,
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 600, after: 200 }
          })
        )

        // 功能介绍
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

        // 截图
        children.push(
          new Paragraph({
            text: "界面截图",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 100 }
          })
        )
        
        // 获取截图
        const imageBuffer = await fetchImageAsArrayBuffer(feature.screenshot)
        if (imageBuffer) {
          children.push(
            new Paragraph({
              children: [
                new ImageRun({
                  data: imageBuffer,
                  transformation: {
                    width: 180,
                    height: 390
                  },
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

        // 用户流程（流转链路图）
        children.push(
          new Paragraph({
            text: "用户流程",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 100 }
          })
        )
        
        // 创建流程表格作为流转链路图
        const flowCells = feature.flowSteps.map((step, i) => {
          const cellChildren = [
            new Paragraph({
              children: [
                new TextRun({ text: `${i + 1}`, bold: true, size: 20, color: "FFFFFF" })
              ],
              alignment: AlignmentType.CENTER
            }),
            new Paragraph({
              children: [
                new TextRun({ text: step, size: 18 })
              ],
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
        
        // 流程箭头说明
        children.push(
          new Paragraph({
            children: [
              new TextRun({ 
                text: feature.flowSteps.join("  →  "), 
                size: 20,
                color: "1e40af"
              })
            ],
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 200 }
          })
        )

        // 业务规则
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

        // 异常场景处理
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

        // 分割线
        children.push(
          new Paragraph({
            text: "",
            border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: "EEEEEE" } },
            spacing: { before: 300, after: 100 }
          })
        )
      }

      // 文档结束
      children.push(
        new Paragraph({
          children: [
            new TextRun({ text: "--- 文档结束 ---", color: "999999", size: 20 })
          ],
          alignment: AlignmentType.CENTER,
          spacing: { before: 600 }
        })
      )

      const doc = new Document({
        sections: [{
          properties: {},
          children: children
        }]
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
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 头部 */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-500" />
              <div>
                <h1 className="text-xl font-bold">Auroai Link PRD</h1>
                <p className="text-sm text-gray-500">产品需求文档 v2.0</p>
              </div>
            </div>
            <Button onClick={generateWordDocument} disabled={isGenerating}>
              <Download className="w-4 h-4 mr-2" />
              {isGenerating ? "生成中..." : "下载Word"}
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
              Auroai Link 是一款智能设备管理应用，帮助用户连接和管理各类智能穿戴设备（智能手表、无线耳机、体脂秤、手环等），
              提供设备控制、运动数据追踪、健康档案管理、内容发现、翻译充值、商城购物等功能。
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
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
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
                  <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{feature.description}</p>
                </div>

                {/* 截图 */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">界面截图</h4>
                  <div className="bg-gray-100 rounded-lg overflow-hidden flex justify-center">
                    <Image 
                      src={feature.screenshot} 
                      alt={feature.name}
                      width={200}
                      height={400}
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* 用户流程 */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">用户流程</h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {feature.flowSteps.map((step, i) => (
                      <div key={i} className="flex items-center">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                          {step}
                        </span>
                        {i < feature.flowSteps.length - 1 && (
                          <span className="mx-1 text-gray-400">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 业务规则 */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">业务规则</h4>
                  <ul className="space-y-2">
                    {feature.rules.map((rule, i) => (
                      <li key={i} className="flex items-start gap-2 bg-green-50 p-2 rounded-lg">
                        <span className="text-green-500 mt-0.5">✓</span>
                        <span className="text-gray-700 text-sm">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 异常场景处理 */}
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    异常场景处理
                  </h4>
                  <ul className="space-y-2">
                    {feature.exceptions.map((exception, i) => (
                      <li key={i} className="flex items-start gap-2 bg-amber-50 p-2 rounded-lg">
                        <span className="text-amber-500 mt-0.5">⚠</span>
                        <span className="text-gray-700 text-sm">{exception}</span>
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
