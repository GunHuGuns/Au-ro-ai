import { NextRequest, NextResponse } from 'next/server'

interface Feature {
  id: string
  name: string
  description: string
  screenshot: string
  rules: string[]
  exceptions: string[]
  flowSteps: string[]
}

export async function POST(request: NextRequest) {
  try {
    const { features } = await request.json() as { features: Feature[] }

    // 生成 HTML 内容
    const htmlContent = generateHTML(features)
    
    // 返回 HTML 文件（用户可以用浏览器打印为 PDF）
    return new NextResponse(htmlContent, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Disposition': 'attachment; filename="健康助手PRD文档.html"'
      }
    })
  } catch {
    return NextResponse.json({ error: 'Failed to generate document' }, { status: 500 })
  }
}

function generateHTML(features: Feature[]): string {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>健康助手 PRD 产品需求文档</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { 
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; 
      max-width: 900px; 
      margin: 0 auto; 
      padding: 40px 30px; 
      line-height: 1.8; 
      color: #1f2937; 
      background: #fff;
    }
    
    /* 标题样式 */
    .cover { text-align: center; padding: 60px 0; border-bottom: 3px solid #3b82f6; margin-bottom: 40px; }
    .cover h1 { font-size: 36px; color: #111827; margin-bottom: 10px; }
    .cover .subtitle { font-size: 18px; color: #6b7280; margin-bottom: 20px; }
    .cover .meta { font-size: 14px; color: #9ca3af; }
    
    /* 目录 */
    .toc { background: #f9fafb; padding: 30px; border-radius: 12px; margin-bottom: 40px; }
    .toc h2 { font-size: 20px; color: #111827; margin-bottom: 20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; }
    .toc-list { columns: 2; column-gap: 30px; list-style: none; }
    .toc-list li { padding: 8px 0; border-bottom: 1px dashed #e5e7eb; font-size: 14px; }
    .toc-list li span { color: #3b82f6; font-weight: 600; margin-right: 8px; }
    
    /* 功能模块 */
    .feature { 
      page-break-inside: avoid; 
      margin-bottom: 50px; 
      border: 1px solid #e5e7eb; 
      border-radius: 16px; 
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }
    .feature-header { 
      background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); 
      color: white; 
      padding: 20px 25px; 
    }
    .feature-header h2 { font-size: 20px; display: flex; align-items: center; gap: 12px; }
    .feature-header .num { 
      background: rgba(255,255,255,0.2); 
      width: 32px; 
      height: 32px; 
      border-radius: 50%; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      font-size: 14px; 
    }
    .feature-body { padding: 25px; }
    
    /* 小节 */
    .section { margin-bottom: 25px; }
    .section:last-child { margin-bottom: 0; }
    .section-title { 
      font-size: 14px; 
      font-weight: 600; 
      color: #374151; 
      margin-bottom: 12px; 
      padding-bottom: 8px; 
      border-bottom: 1px solid #f3f4f6;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .section-title::before { content: ""; width: 4px; height: 16px; background: #3b82f6; border-radius: 2px; }
    
    /* 描述 */
    .description { 
      background: #f9fafb; 
      padding: 16px 20px; 
      border-radius: 10px; 
      color: #4b5563;
      font-size: 15px;
    }
    
    /* 流程 */
    .flow { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .flow-step { 
      background: #dbeafe; 
      color: #1e40af; 
      padding: 10px 18px; 
      border-radius: 25px; 
      font-size: 13px; 
      font-weight: 500;
    }
    .flow-arrow { color: #9ca3af; font-size: 18px; }
    
    /* 规则列表 */
    .rules-list { list-style: none; }
    .rules-list li { 
      display: flex; 
      align-items: flex-start; 
      gap: 12px; 
      padding: 12px 16px; 
      background: #f0fdf4; 
      border-radius: 8px; 
      margin-bottom: 8px;
      font-size: 14px;
      color: #166534;
    }
    .rules-list li .icon { 
      width: 22px; 
      height: 22px; 
      background: #22c55e; 
      color: white; 
      border-radius: 50%; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      font-size: 12px; 
      flex-shrink: 0;
    }
    
    /* 异常列表 */
    .exceptions-list { list-style: none; }
    .exceptions-list li { 
      display: flex; 
      align-items: flex-start; 
      gap: 12px; 
      padding: 12px 16px; 
      background: #fef3c7; 
      border-radius: 8px; 
      margin-bottom: 8px;
      font-size: 14px;
      color: #92400e;
    }
    .exceptions-list li .icon { 
      width: 22px; 
      height: 22px; 
      background: #f59e0b; 
      color: white; 
      border-radius: 50%; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      font-size: 12px; 
      flex-shrink: 0;
      font-weight: bold;
    }
    
    /* 页脚 */
    .footer { text-align: center; color: #9ca3af; padding: 40px 0; font-size: 14px; border-top: 1px solid #e5e7eb; margin-top: 40px; }
    
    /* 打印样式 */
    @media print { 
      body { padding: 20px; }
      .feature { page-break-inside: avoid; box-shadow: none; }
      .cover { padding: 40px 0; }
    }
  </style>
</head>
<body>
  <div class="cover">
    <h1>健康助手 PRD</h1>
    <p class="subtitle">产品需求文档 v2.0</p>
    <p class="meta">生成时间: ${new Date().toLocaleString('zh-CN')} | 共 ${features.length} 个功能模块</p>
  </div>
  
  <div class="toc">
    <h2>目录</h2>
    <ul class="toc-list">
      ${features.map((f, i) => `<li><span>${i + 1}</span>${f.name}</li>`).join('\n      ')}
    </ul>
  </div>

  ${features.map((feature, index) => `
  <div class="feature">
    <div class="feature-header">
      <h2><span class="num">${index + 1}</span>${feature.name}</h2>
    </div>
    <div class="feature-body">
      <div class="section">
        <h3 class="section-title">功能介绍</h3>
        <div class="description">${feature.description}</div>
      </div>
      
      <div class="section">
        <h3 class="section-title">用户流程</h3>
        <div class="flow">
          ${feature.flowSteps.map((step, i) => `<span class="flow-step">${step}</span>${i < feature.flowSteps.length - 1 ? '<span class="flow-arrow">→</span>' : ''}`).join('\n          ')}
        </div>
      </div>
      
      <div class="section">
        <h3 class="section-title">业务规则</h3>
        <ul class="rules-list">
          ${feature.rules.map((rule, i) => `<li><span class="icon">${i + 1}</span><span>${rule}</span></li>`).join('\n          ')}
        </ul>
      </div>
      
      <div class="section">
        <h3 class="section-title">异常场景处理</h3>
        <ul class="exceptions-list">
          ${feature.exceptions.map(ex => `<li><span class="icon">!</span><span>${ex}</span></li>`).join('\n          ')}
        </ul>
      </div>
    </div>
  </div>
  `).join('\n')}

  <div class="footer">
    <p>健康助手 PRD 产品需求文档</p>
    <p>使用浏览器打印功能 (Ctrl/Cmd + P) 可将此文档保存为 PDF</p>
  </div>
</body>
</html>`
}
