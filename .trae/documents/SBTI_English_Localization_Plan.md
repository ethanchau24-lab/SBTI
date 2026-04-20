# SBTI 测试出海项目规划书 (PRD & 技术架构)

## 1. 产品概述
本项目旨在将国内爆火的 SBTI (MBTI类) 人格测试网站进行出海本地化，翻译并重构为纯英文版本。
- **核心模式**：“免费测试 + 付费解锁结果”。
- **目标用户**：通过 Facebook (Meta) 和 X (Twitter) 广告投放引入的海外受众。
- **核心诉求**：极简流畅的交互体验、国际化主流支付接入（Stripe/PayPal）、高转化率的付费墙（Paywall）设计。

## 2. 核心功能

### 2.1 用户角色
| 角色 | 注册方式 | 核心权限 |
|------|---------------------|------------------|
| 访客 | 无需注册直接答题 | 浏览首页、进行测试、查看基础分析（可选） |
| 支付用户 | 邮箱/无缝支付完成 | 查看完整的深度测试结果与解析，并可分享 |

### 2.2 功能模块
1. **落地页 (Landing Page)**: 强视觉冲击力的首屏，强调测试的独特性和准确性，放置明显的 "Start Quiz" 按钮（优化广告落地转化率）。
2. **测试交互页 (Quiz Flow)**: 平滑的过渡动画，带有进度条和直观的答题卡片。
3. **付费引导页 (Paywall)**: 在测试完成后，利用“正在生成你的专属报告...”的加载动画制造期待感，随后展示部分模糊结果，并弹出付费解锁完整报告的提示。
4. **结果页 (Result Page)**: 解锁后展示精美的个性化分析卡片，提供针对 Facebook 和 X 的一键分享功能，促进社交裂变。

### 2.3 页面详情
| 页面名称 | 模块名称 | 功能描述 |
|-----------|-------------|---------------------|
| 首页 (Home) | Hero Section | 动态背景/插画，吸引眼球的标语，行动号召 (CTA) |
| 测试页 (Quiz) | 答题卡片组件 | 单选题交互，选中后自动切换下一题，包含进度条 |
| 付费墙 (Paywall) | 支付引导组件 | 生成中动画，展示支付选项 (Credit Card/PayPal) |
| 结果页 (Result) | 结果展示与分享 | 详细性格维度解析图表，社交媒体分享按钮 |

## 3. 核心流程
```mermaid
graph TD
    A["广告点击 (FB/X)"] --> B["落地页 (Landing Page)"]
    B --> C["开始答题 (Quiz)"]
    C --> D["答题完成 (Generate Report)"]
    D --> E["付费墙 (Paywall)"]
    E --> F{"是否支付?"}
    F -->|是| G["支付成功 (Payment Success)"]
    G --> H["查看完整结果 (Result Page)"]
    F -->|否| I["退出或停留"]
    H --> J["社交媒体分享 (Share to FB/X)"]
```

## 4. 界面设计
### 4.1 设计风格
- **整体基调**：现代、专业且带有一丝神秘感（如深色模式搭配霓虹渐变，或极简主义搭配大面积留白与精美排版）。
- **字体**：使用具设计感的无衬线字体（如 `Inter` 搭配特色标题字体）提升海外用户的信任感。
- **微交互**：答题时的平滑滑动（Slide）、卡片翻转、支付前的骨架屏（Skeleton）加载动画。
- **响应式**：**移动端优先 (Mobile-First)**，因为广告流量绝大多数来自手机端。

## 5. 技术架构设计

```mermaid
graph TD
    subgraph Frontend["前端 (React + Vite)"]
        UI["UI 组件 (Tailwind CSS)"]
        State["状态管理 (Zustand)"]
        StripeElem["Stripe Elements / PayPal JS"]
    end
    subgraph Backend["后端服务 (Node.js/Express 或 Serverless)"]
        API["支付创建接口"]
        Webhook["支付回调验证"]
    end
    subgraph ThirdParty["第三方服务"]
        Stripe["Stripe API"]
        PayPal["PayPal API"]
        MetaPix["Meta Pixel (FB广告)"]
        XPix["X Pixel (推特广告)"]
    end

    UI --> State
    State --> StripeElem
    StripeElem <--> API
    API <--> Stripe
    Stripe --> Webhook
    Frontend -.-> MetaPix
```

### 5.1 技术栈说明
- **前端框架**: React 18 + Vite
- **样式方案**: Tailwind CSS (用于快速构建高响应式和现代感 UI)
- **动画库**: Framer Motion (用于页面切换和答题卡片交互)
- **后端 (支付处理)**: 建议使用轻量级 Node.js 服务 (Express) 或 Vercel Serverless Functions 来安全处理支付意图 (Payment Intent) 和 Webhook。
- **支付集成**: 
  - **Stripe**: 转化率最高的主流信用卡/Apple Pay/Google Pay支付方案。
  - **PayPal**: 覆盖更广泛的海外用户支付习惯。

## 6. 用户配合事项 (Preparation List)
为了顺利推进项目并完成海外广告投放与支付接入，需要您配合准备以下资料：

### 6.1 域名与服务器
- [ ] **国际化域名**：购买一个简短易记的 `.com` 或 `.net` 域名（如通过 GoDaddy 或 Namecheap）。
- [ ] **云服务账号**：注册 Vercel（推荐用于前端托管）或 AWS/DigitalOcean 账号。

### 6.2 支付渠道资质 (核心)
- [ ] **Stripe 账号**：
  - 需要使用海外公司主体或香港主体注册 Stripe。
  - 获取 `Publishable key`（前端用）和 `Secret key`（后端用）。
- [ ] **PayPal 企业账号** (可选，但强烈建议)：
  - 注册 PayPal Business 账号。
  - 获取 `Client ID` 和 `Secret`。

### 6.3 广告与分析工具
- [ ] **Meta (Facebook) Pixel ID**：在 Facebook Ads Manager 中创建 Pixel，用于追踪转化（特别是 "Purchase" 事件）。
- [ ] **X (Twitter) Pixel ID**：在 X Ads 中获取转化追踪代码。
- [ ] **Google Analytics (GA4)**：用于分析用户在各个漏斗环节的流失率。

### 6.4 业务内容
- [ ] **英文版题库与结果**：完整的英文测试题目、选项、计分逻辑，以及所有可能的人格结果解析（英文文案）。
- [ ] **隐私政策与服务条款 (Privacy Policy & TOS)**：海外合规要求，特别是接入支付和广告追踪时必须在页脚提供。
- [ ] **定价策略**：确定解锁报告的价格（例如 $2.99 或 $4.99）。

## 7. 后续实施步骤
1. **环境初始化**：搭建 React 前端脚手架与基础路由。
2. **UI 开发**：完成首页、测试答题页、结果页的静态页面与动画开发。
3. **逻辑开发**：实现答题计分逻辑与结果匹配。
4. **支付接入**：对接 Stripe 与 PayPal，完成付费墙拦截与支付成功回调解锁逻辑。
5. **埋点接入**：集成 FB/X 广告 Pixel 代码。
6. **联调与部署**：绑定正式域名，上线并进行端到端支付测试。
