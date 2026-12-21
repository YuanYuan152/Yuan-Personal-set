"use strict";

/*
 * All visible copy for 和媛媛.
 * The year-end review PDF writes 和媛媛 and has no Latin spelling.
 * He Yuanyuan is standard Mandarin pinyin of those characters
 * (surname 和 Hé, given name 媛媛 Yuanyuan), in Chinese name order.
 * It is not an English name printed in the PDF.
 *
 * Edit zh and en together and keep the same shape.
 * Unknown facts stay 「待补充」 / "To be added".
 *
 * Life albums live under life.albums; edit image paths in both languages.
 * To add an internship later, push one object into internships.items
 * in BOTH languages:
 *
 * {
 *   org: "",
 *   unit: "",          // optional second line, such as a team
 *   time: "",
 *   credential: "",    // role or title; use 待补充 / "To be added" if unknown
 *   place: "",
 *   summary: "",
 *   highlights: [],    // optional bullets
 *   plans: [],         // optional bullets
 *   projects: [        // optional; omit or leave [] if there are none
 *     { name: "", scope: "", summary: "", points: [] }
 *   ]
 * }
 *
 * Work uses the same object shape. Do not add a school, employer,
 * date, or achievement until it is confirmed.
 */
window.SITE = {
  zh: {
    meta: {
      title: "和媛媛 · 求职作品集",
      description: "我的求职作品集。",
      langStatus: "已切换为中文"
    },
    brand: "和媛媛",
    ui: {
      skip: "跳到主要内容",
      navLabel: "页面导航",
      menu: "菜单",
      close: "关闭",
      langLabel: "语言",
      langZh: "中文",
      langEn: "EN",
      expand: "展开详情",
      collapse: "收起详情",
      backToTop: "回到顶部",
      empty: "待补充"
    },
    nav: {
      about: "关于",
      work: "工作",
      education: "教育",
      internships: "实习",
      life: "生活",
      contact: "联系"
    },
    hero: {
      kicker: "算法工程师",
      name: "和媛媛",
      nameSecondary: "He Yuanyuan",
      lede: "工作经历",
      primaryCta: "查看工作",
      secondaryCta: "联系",
      dossierTitle: "档案",
      facts: [
        { label: "姓名", value: "和媛媛" },
        { label: "拼音", value: "He Yuanyuan" },
        { label: "所在地", value: "上海" }
      ]
    },
    about: {
      index: "01",
      title: "关于",
      paragraphs: [
        "2026 年 1 月 21 日，我在数智方案事业部做了年终述职。当时我的部门是 WISE DCP（数字信贷平台），团队是 Prome。",
        "当时我所在的 Prome 团队主要开发 AI 信贷报告助手，帮助信贷业务部门智能总结客户资料，生成公司背景报告（Company Background）、行业分析报告（Peer Analysis）、气候风险报告（Climate Risk）和财务分析报告（Financial Analysis）。业务分为非中国区和中国区。",
        "我参与了多个项目，负责过开发、测试和前端，并经历过一个项目从需求到落地的过程。这些项目是非中国区的 ADR Other App，以及中国区的阿里 Autodoc 和 CN-POC。"
      ]
    },
    work: {
      index: "02",
      title: "工作",
      items: [
        {
          org: "咨询中心来访预约小程序",
          unit: "上海连心教育科技有限公司",
          time: "2026/6/8–至今",
          summary: "面向来访者的微信小程序，是咨询中心的来访者入口。预约在支付成功后生效，同时更新排期占用并生成咨询单；取消和退款按业务规则处理。",
          detail: {
            role: "全栈工程师",
            place: "上海",
            stack: "Vue 3、TypeScript、uni-app、Pinia、微信小程序；Python、FastAPI、SQLAlchemy、JWT；SQL Server；微信支付（统一下单与异步回调）。",
            did: [
              "我参与了来访预约主链路：选时段、下单、支付生效、订单与咨询记录。",
              "我参与了支付回调履约，保证支付成功后排期占用和咨询单一致，并且可以重复安全处理。",
              "我参与的取消和退款规则在服务端。",
              "我参与了微信登录和业务 Token 鉴权。"
            ],
            learned: [
              "我把交易按「何时生效」来建模。",
              "异步支付回调要能幂等，状态也要一致。",
              "可约、已约、取消、退款这些规则，前后端要用同一套口径。"
            ]
          }
        },
        {
          org: "咨询业务后台管理系统",
          unit: "上海连心教育科技有限公司",
          time: "2026/6/8–至今",
          summary: "机构内部的 Web 后台，和小程序共用业务后端。角色从咨询助理到咨询主任再到管理员，高级别可以为低级别赋权，同级不能互相管理。咨询师有个人工作台，和管理岗分开。",
          detail: {
            role: "全栈工程师",
            place: "上海",
            stack: "Next.js、React、TypeScript、Tailwind CSS；Python、FastAPI；RBAC；SQL Server。",
            did: [
              "我参与了多角色权限和信息架构。",
              "我参与了代理预约、审核流和消息待办。",
              "我参与了量表管理和结果查看。",
              "我参与了内容运营、排期，以及来访和咨询师管理，让小程序和后台的数据是一体的。"
            ],
            learned: [
              "后台的核心是权限和工作流。",
              "高风险配置收到更高的角色上。",
              "同一套后端可以同时服务小程序和 Web。"
            ]
          }
        },
        {
          org: "线上 EAP 系统",
          unit: "上海连心教育科技有限公司",
          time: "2026/6/8–至今",
          summary: "线上 EAP / 心理服务网站，有心理内容、问答、音画、咨询入口、专业量表、趣味测评和报告。与小程序共用账号和后端。提交答案后计分生成报告，并固化提交时的版本。",
          detail: {
            role: "全栈工程师",
            place: "上海",
            stack: "Next.js、React、TypeScript、Tailwind、Zustand、Zod；FastAPI；SQL Server；量表草稿与发布版本化；报告表按环境受控迁移。",
            did: [
              "我参与了声明式量表配置和多种计分。",
              "我参与了发布校验，包括题目引用、分值区间和计分可达性。",
              "我参与了版本化发布和报告固化，历史报告绑定提交时的版本。",
              "我参与了 Web 和共用后端的对接，把内容、测评和咨询入口串在一起。",
            ],
            learned: [
              "配置驱动时，我用协议和校验来保证结果正确。",
              "版本不能原地覆盖，报告按提交时的快照留存。",
              "内容站和规则引擎的边界要清楚。"
            ]
          }
        },
        {
          org: "定制化 EAP 系统",
          unit: "上海连心教育科技有限公司",
          time: "2026/6/8–至今",
          summary: "给企业客户做的定制 EAP 站点。在统一测评之上做企业专属展示、服务介绍和 onboarding。同一套代码多环境并行，按企业和环境隔离。定制站做体验和入口，测评和账号复用主站 API。",
          detail: {
            role: "全栈工程师",
            place: "上海",
            stack: "Next.js、React、TypeScript、Tailwind；分环境变量与独立构建；复用主站 FastAPI；Nginx 子域分流、多实例。子域和环境变量区分 local、dev、test、prod。",
            did: [
              "我参与了品牌页面、服务入口和企业专属链接。",
              "我参与了多环境部署和配置隔离。",
              "我参与了定制前端和统一测评内核的拆分。",
              "我参与了企业链接和后台配置的对齐。",
            ],
            learned: [
              "稳定内核，加上可配置的外壳。",
              "多环境要有配置纪律，也要管好域名。",
              "复用已有能力可以更快交付。"
            ]
          }
        },
        {
          org: "数智方案事业部",
          unit: "WISE DCP · Prome",
          time: "述职 · 2026-01-21",
          credential: "待补充",
          place: "待补充",
          summary: "做这次年终述职时，我的部门是 WISE DCP（数字信贷平台），团队是 Prome。我们的 AI 信贷报告助手面向信贷业务，覆盖非中国区与中国区。我当时写下的下一步是继续在汇丰参与 AI 项目。",
          highlights: [
            "我参与了多个项目，负责过开发、测试和前端。",
            "我的编码能力有提升，编码习惯也比以前更规范。",
            "我的团队协作有提升，也更能适应变化、处理遇到的挑战。",
            "我学习了 Microsoft Power Apps 前端。",
            "我经历了一个项目从需求到落地的完整过程，并了解了汇丰内部开发团队的组织架构。"
          ],
          plans: [
            "我会继续在汇丰参与 AI 项目，多了解其他成员的工作，培养整体思维。",
            "汇丰财务分析（Financial Analysis）会在 2026 年做多智能体开发，完成后我可以和军团成员分享。",
            "我会继续学习 AI 论文、新技术和开源项目，不把学习限在当前工作里。",
            "我建议军团内部每月或每两月做一次分享，由不同项目的成员讲当前项目和难点。"
          ],
          projects: [
            {
              name: "ADR Other App",
              scope: "非中国区 · 主线项目",
              summary: "Other App 是 ADR Other App 的前身，也是 Prome 最初的流程：用户上传文档，OCR 解析，做 chunk 切割和 embedding，按 chunk 与 prompt 的 cosine 相似度匹配，再由 LLM 总结成报告。业务部门的 Relationship Manager 在界面上看不到易读依据。ADR Other App 让总结报告的每一句都带索引，点击可以查看所用原文片段和页码。",
              points: [
                "我优化了 ADR 的切割方式，处理切割不稳定、句子被切不完整的问题，并优化了 prompt，让大模型评分更准。",
                "我制定了 coverage 和 faithfulness 两项指标，用来看模型和 ADR 服务有没有达到预期。",
                "我测试了 POC 和 DEV 环境的数据，检查质量是否达标。",
                "我负责 Power Apps 前端的 UI 修改和 Bug 修复。这些 UI 改动已经成功推到生产环境。",
                "我和 QA 一起在 SIT 测试了不同版本的 ADR App，并从使用者角度提出了改进，例如当时 markdown 格式的财务表格。",
                "我汇报时，这次优化刚做完，项目还在 SIT，即将推到生产环境。报告里的句子可以按索引溯源，配套前端也已开发完。"
              ]
            },
            {
              name: "阿里 Autodoc",
              scope: "中国区",
              summary: "使用阿里云的 Autodoc，底层是 OCR + Rag Flow。汇丰团队负责测评。",
              points: [
                "我在 UI 和 API 两侧测试了 Autodoc，并对结果做了召回。",
                "我做大模型输出测试时，指标包括 context relevance、groundedness 和 answer relevance。",
                "我们先测了两轮。之后由阿里在自己的环境里产出结果，再交给汇丰检查，我们按结果继续反馈。",
                "优化后又有过两轮结果和两轮反馈。我汇报时，我们还在和阿里一起优化。"
              ]
            },
            {
              name: "CN-POC",
              scope: "中国区",
              summary: "基于算力中心的 DeepSeek 和 BGE-M3，用 LangChain 做完最初版本。",
              points: [
                "我负责向量数据库和关系数据库的开发，以及数据库接口设计。",
                "我在本地把 POC 服务跑起来，输出后做回归测试，查看模型输出质量。",
                "初次开发和测试之后，因为优先级不高，我们还没有继续优化。我汇报时，输出质量还没有达标，需要之后由团队再安排。"
              ]
            }
          ]
        }
      ]
    },
    education: {
      index: "03",
      title: "教育",
      items: [
        {
          org: "深圳大学与法国南特高等商学院联合办学",
          unit: "金融科技学院",
          time: "2023.09–2025.07",
          credential: "硕士研究生",
          place: "深圳",
          image: "assets/education/masters.jpg",
          imageAlt: "研究生毕业照",
          summary: "成绩排名前 5%。主修人工智能与机器学习、Python、区块链、统计学、Access、计量金融学、国际会计。",
          highlights: [
            "2024 深圳国际金融科技大赛前十强。",
            "获深圳大学学业奖学金。"
          ]
        },
        {
          org: "云南财经大学",
          unit: "会计学院",
          time: "2018.09–2022.06",
          credential: "本科",
          place: "昆明",
          image: "assets/education/undergrad.jpg",
          imageAlt: "本科毕业照",
          summary: "成绩排名前 15%。主修财务会计系统、中（高）级财务管理、审计学、中级财务会计、管理会计、财务管理。",
          highlights: [
            "获云南财经大学奖学金。",
            "第十五届挑战杯铜奖。",
            "参与会计学院学生会办公室。"
          ]
        }
      ]
    },
    internships: {
      index: "04",
      title: "实习",
      items: [
        {
          org: "上海永凡信息科技有限公司",
          unit: "",
          time: "2025.03–2025.04",
          credential: "AI 全栈开发师",
          place: "上海",
          summary: "根据车企用户开发需求，基于 MCP 协议和 Dify 修改 VS Code 自动化编程助手 Continue 插件，并编写 MCP server 对接云服务器与 RAG 工作流。",
          highlights: [
            "我改写了 Continue 插件的 prompt 模板。",
            "我编写 MCP server 连接云服务器接口，在云服务器中用 Dify 建立 RAG 工作流，利用用例库检索信号库和操作库。",
            "这些改动增强了大模型在垂域场景下的准确度和能力。"
          ]
        },
        {
          org: "顺丰速运 · 丰图科技有限公司",
          unit: "深圳",
          time: "2024.05–2024.08",
          credential: "财务助理",
          place: "深圳",
          summary: "负责顺象加油平台相关流水录入、报销审核、油站合约审批、库存盘点与进项税台账管理。",
          highlights: [
            "我录入总公司下属资质公司在顺象加油平台的银行流水至好会计系统。",
            "我审核浙江丰行慧运公司 OA 系统全体员工出差等报销，确保合规与流程顺利。",
            "作为财务 BP，我审批进驻顺象加油平台的油站合约，让业务、法务、财务形成闭环。",
            "我负责季度末仓库库存盘点，并管理进项税台账。"
          ]
        },
        {
          org: "信永中和会计师事务所",
          unit: "八大",
          time: "2022.03–2022.08",
          credential: "财务助理",
          place: "待补充",
          summary: "在审计部参与彝良县天成矿业有限公司尽职调查，负责固定资产盘点、往来款项函证，并全程参与审计流程。",
          highlights: [
            "我负责固定资产盘点以及往来款项函证信息的核实。",
            "我向项目组负责人确认错报金额的金额和性质是否大于明显微小错报临界值。",
            "我全程参与了审计工作流程与步骤。"
          ]
        }
      ]
    },
    life: {
      index: "05",
      title: "生活",
      prev: "上一张",
      next: "下一张",
      albums: [
        {
          id: "travel",
          title: "喜欢旅行",
          images: [
            "assets/life/life-02.jpg",
            "assets/life/life-03.jpg",
            "assets/life/life-04.jpg",
            "assets/life/life-05.jpg",
            "assets/life/life-08.jpg",
            "assets/life/life-10.jpg",
            "assets/life/life-12.jpg",
            "assets/life/life-11.jpg",
            "assets/life/life-13.jpg"
          ]
        },
        {
          id: "photo",
          title: "喜欢摄影",
          images: [
            "assets/life/life-05.jpg"
          ]
        },
        {
          id: "hike",
          title: "喜欢徒步",
          images: [
            "assets/life/life-01.jpg",
            "assets/life/life-06.jpg",
            "assets/life/life-07.jpg",
            "assets/life/life-09.jpg"
          ]
        }
      ]
    },
    contact: {
      index: "06",
      title: "联系",
      lede: "欢迎通过邮箱或电话联系我。",
      channels: [
        { label: "邮箱", value: "1142276020@qq.com" },
        { label: "电话", value: "+86 15240986387" },
        { label: "籍贯", value: "云南省丽江市" },
        { label: "LinkedIn", value: "待补充" }
      ]
    },
    fields: {
      degree: "学历",
      role: "职位",
      place: "地点",
      summary: "概述",
      highlights: "要点",
      gains: "我的收获",
      plans: "2026 年计划",
      projects: "参与项目",
      stack: "技术栈",
      did: "我做的",
      learned: "我学到的"
    },
    footer: {
      note: "和媛媛 · 求职作品集"
    }
  },
  en: {
    meta: {
      title: "He Yuanyuan · Professional portfolio",
      description: "My professional portfolio.",
      langStatus: "Switched to English"
    },
    brand: "He Yuanyuan",
    ui: {
      skip: "Skip to content",
      navLabel: "Primary",
      menu: "Menu",
      close: "Close",
      langLabel: "Language",
      langZh: "中文",
      langEn: "EN",
      expand: "Show details",
      collapse: "Hide details",
      backToTop: "Back to top",
      empty: "To be added"
    },
    nav: {
      about: "About",
      work: "Work",
      education: "Education",
      internships: "Internships",
      life: "Life",
      contact: "Contact"
    },
    hero: {
      kicker: "Algorithm engineer",
      name: "He Yuanyuan",
      nameSecondary: "和媛媛",
      lede: "Work",
      primaryCta: "View work",
      secondaryCta: "Contact",
      dossierTitle: "Profile",
      facts: [
        { label: "Name", value: "和媛媛" },
        { label: "Pinyin", value: "He Yuanyuan" },
        { label: "Location", value: "Shanghai" }
      ]
    },
    about: {
      index: "01",
      title: "About",
      paragraphs: [
        "On 21 January 2026, I gave my year-end review for the Digital Intelligence Solutions division (数智方案事业部). At that time my department was WISE DCP, the digital credit platform, and my team was Prome.",
        "The Prome team I was on builds an AI credit-report assistant. It helps the credit business summarize client materials into a company background report, a peer analysis, a climate risk report, and a financial analysis, for both non-China and China business.",
        "I took part in several projects. I was responsible for development, testing, and front-end work, and I followed one project from requirements through to launch. They are ADR Other App for non-China business, and Alibaba Autodoc and CN-POC for China business."
      ]
    },
    work: {
      index: "02",
      title: "Work",
      items: [
        {
          org: "Visitor booking mini program",
          unit: "上海连心教育科技有限公司",
          time: "2026/6/8–present",
          summary: "A WeChat mini program for visitors, the counseling center's client entry. A booking takes effect after payment succeeds, which updates schedule occupancy and creates a consultation record. Cancellation and refunds follow the business rules.",
          detail: {
            role: "Full-stack engineer",
            place: "Shanghai",
            stack: "Vue 3, TypeScript, uni-app, Pinia, WeChat mini program; Python, FastAPI, SQLAlchemy, JWT; SQL Server; WeChat Pay (unified order and async callback).",
            did: [
              "I took part in the visitor booking path: choose a slot, place the order, make the payment take effect, and keep orders and consultation records.",
              "I took part in payment-callback fulfillment so that, after a successful payment, schedule occupancy and the consultation record stay consistent, and the callback can be processed safely more than once.",
              "I took part in putting the cancellation and refund rules on the server.",
              "I took part in WeChat login and business-token authentication."
            ],
            learned: [
              "I model a transaction around when it takes effect.",
              "An async payment callback needs to be idempotent, and the state has to stay consistent.",
              "Available, booked, cancelled, and refunded have to use the same rules on the client and the server."
            ]
          }
        },
        {
          org: "Counseling admin console",
          unit: "上海连心教育科技有限公司",
          time: "2026/6/8–present",
          summary: "An internal web admin that shares the business backend with the mini program. Roles step up from counseling assistant to counseling director to administrator. A higher role can grant access to a lower one, and peers cannot manage each other. Counselors have a personal workspace, separate from the management roles.",
          detail: {
            role: "Full-stack engineer",
            place: "Shanghai",
            stack: "Next.js, React, TypeScript, Tailwind CSS; Python, FastAPI; RBAC; SQL Server.",
            did: [
              "I took part in the multi-role permissions and the information architecture.",
              "I took part in proxy booking, review flows, and message to-dos.",
              "I took part in scale management and result viewing.",
              "I took part in content operations, scheduling, and visitor and counselor management, so the mini program and the admin share one set of data."
            ],
            learned: [
              "The core of an admin console is permissions and workflow.",
              "High-risk configuration belongs with the higher role.",
              "One backend can serve both the mini program and the web."
            ]
          }
        },
        {
          org: "Online EAP system",
          unit: "上海连心教育科技有限公司",
          time: "2026/6/8–present",
          summary: "An online EAP and mental-health site, with mental-health content, Q&A, audio and images, a counseling entry, professional scales, lighter assessments, and reports. It shares accounts and the backend with the mini program. After answers are submitted, scoring creates a report and locks the version from that submission.",
          detail: {
            role: "Full-stack engineer",
            place: "Shanghai",
            stack: "Next.js, React, TypeScript, Tailwind, Zustand, Zod; FastAPI; SQL Server; draft and published versions for scales; report tables migrated under environment control.",
            did: [
              "I took part in declarative scale configuration and more than one way of scoring.",
              "I took part in publish checks, including question references, score ranges, and whether a score can be reached.",
              "I took part in versioned publishing and frozen reports, so a past report stays tied to the version at submission.",
              "I took part in connecting the web app to the shared backend, and in linking content, assessment, and the counseling entry."
            ],
            learned: [
              "When behavior is driven by configuration, I use a protocol and checks to keep the result correct.",
              "A version should not be overwritten in place, and a report should keep the snapshot from submission.",
              "The content site and the rules engine need a clear boundary."
            ]
          }
        },
        {
          org: "Custom EAP system",
          unit: "上海连心教育科技有限公司",
          time: "2026/6/8–present",
          summary: "Custom EAP sites for enterprise clients. On top of the shared assessment, each one has its own presentation, service introduction, and onboarding. One codebase runs in several environments at once, isolated by enterprise and environment. The custom site handles the experience and the entry; assessment and accounts reuse the main site's API.",
          detail: {
            role: "Full-stack engineer",
            place: "Shanghai",
            stack: "Next.js, React, TypeScript, Tailwind; per-environment variables and separate builds; the main site's FastAPI, reused; Nginx subdomain routing and multiple instances. Subdomains and environment variables separate local, dev, test, and prod.",
            did: [
              "I took part in the brand pages, service entries, and enterprise-specific links.",
              "I took part in multi-environment deployment and configuration isolation.",
              "I took part in splitting the custom front end from the shared assessment core.",
              "I took part in aligning the enterprise links with the admin configuration."
            ],
            learned: [
              "A stable core, plus a shell that can be configured.",
              "Several environments need discipline in configuration, and the domains have to be governed.",
              "Reusing what already exists makes delivery faster."
            ]
          }
        },
        {
          org: "数智方案事业部",
          unit: "WISE DCP · Prome",
          time: "Review · 2026-01-21",
          credential: "To be added",
          place: "To be added",
          summary: "At the time of that year-end review, my department was WISE DCP, the digital credit platform, on the Prome team. Our assistant serves credit business in both non-China and China. The next step I wrote down then was to keep taking part in AI projects at HSBC (汇丰).",
          highlights: [
            "I took part in several projects, and I was responsible for development, testing, and front-end work.",
            "My coding ability improved, and my coding habits became more consistent than before.",
            "My teamwork improved, and I got better at adapting to change and working through challenges.",
            "I learned Microsoft Power Apps for front-end work.",
            "I followed one project from requirements through to launch, and I learned how HSBC's internal development teams are organized."
          ],
          plans: [
            "I will keep joining AI projects at HSBC, learn what other members are working on, and build a wider view of the work.",
            "HSBC financial analysis is planned to move into multi-agent development in 2026. Once it is built, I can share it with members of the 军团.",
            "I will keep studying AI papers, new techniques, and open-source projects, beyond my current work.",
            "I suggested a sharing session inside the 军团 once a month or every two months, with people from different projects presenting the current work and its hard parts."
          ],
          projects: [
            {
              name: "ADR Other App",
              scope: "Non-CN · main project",
              summary: "Other App came before ADR Other App and was Prome's first flow: upload a document, parse it with OCR, chunk and embed it, match chunks to prompts by cosine similarity, then have an LLM write the report. Relationship managers could not see a readable basis for the result in the interface. ADR Other App puts an index on every sentence of the summary, and a click shows the source passage and page.",
              points: [
                "I improved ADR chunking so the output was more stable and sentences were less often cut apart, and I tuned prompts so model scores were more precise.",
                "I set coverage and faithfulness as the measures for whether the model and the ADR service met expectations.",
                "I tested data in the POC and DEV environments and checked whether the quality was sufficient.",
                "I owned the Power Apps UI changes and bug fixes. Those UI changes had been pushed to production.",
                "I tested ADR App versions in SIT with QA, and I suggested improvements from a user's point of view, including the markdown financial tables at the time.",
                "When I reported this, the optimization had just finished and the work was in SIT, about to go to production. Sentences in the report could be traced from the index, and the matching front-end was built."
              ]
            },
            {
              name: "Alibaba Autodoc",
              scope: "China",
              summary: "Uses Alibaba Cloud Autodoc. The product underneath is OCR plus Rag Flow. The HSBC team is responsible for the evaluation.",
              points: [
                "I tested Autodoc on both the UI and the API, and I ran recall on the results.",
                "For model output, I used context relevance, groundedness, and answer relevance.",
                "We completed two rounds of testing. Later, Alibaba produced results in its own environment, HSBC checked them, and we kept giving feedback.",
                "After further optimization there were two more rounds of results and two rounds of feedback. When I reported this, that work with Alibaba was still going on."
              ]
            },
            {
              name: "CN-POC",
              scope: "China",
              summary: "A first version built with LangChain on the computing center's DeepSeek and BGE-M3.",
              points: [
                "I built the vector database and the relational database, and I designed the database interfaces.",
                "I started the POC service locally, then ran regression tests and reviewed the quality of the model output.",
                "After the first build and test, we did not continue because the priority was not high. When I reported this, output quality was still short of the bar and needed a later round scheduled by the team."
              ]
            }
          ]
        }
      ]
    },
    education: {
      index: "03",
      title: "Education",
      items: [
        {
          org: "Shenzhen University · Audencia Business School joint program",
          unit: "School of FinTech",
          time: "2023.09–2025.07",
          credential: "Master's",
          place: "Shenzhen",
          image: "assets/education/masters.jpg",
          imageAlt: "Master's graduation photo",
          summary: "Ranked in the top 5%. Core courses include AI and machine learning, Python, blockchain, statistics, Access, quantitative finance, and international accounting.",
          highlights: [
            "Top 10 in the 2024 Shenzhen International FinTech Competition.",
            "Received a Shenzhen University academic scholarship."
          ]
        },
        {
          org: "Yunnan University of Finance and Economics",
          unit: "School of Accounting",
          time: "2018.09–2022.06",
          credential: "Bachelor's",
          place: "Kunming",
          image: "assets/education/undergrad.jpg",
          imageAlt: "Undergraduate graduation photo",
          summary: "Ranked in the top 15%. Core courses include financial accounting systems, intermediate and advanced financial management, auditing, intermediate financial accounting, management accounting, and financial management.",
          highlights: [
            "Received a Yunnan University of Finance and Economics scholarship.",
            "Bronze award in the 15th Challenge Cup.",
            "Worked in the student union office of the School of Accounting."
          ]
        }
      ]
    },
    internships: {
      index: "04",
      title: "Internships",
      items: [
        {
          org: "Shanghai Yongfan Information Technology Co., Ltd.",
          unit: "",
          time: "2025.03–2025.04",
          credential: "AI full-stack developer",
          place: "Shanghai",
          summary: "For automotive clients, I adapted the VS Code Continue coding assistant with the MCP protocol and Dify, and built an MCP server that connects to cloud APIs and a RAG workflow.",
          highlights: [
            "I rewrote the Continue plugin prompt templates.",
            "I wrote an MCP server that connects to cloud APIs, set up a Dify RAG workflow on the server, and used a case library to retrieve signal and operation libraries.",
            "These changes improved the model's accuracy and capability in a vertical domain."
          ]
        },
        {
          org: "SF Express · Fengtu Technology",
          unit: "Shenzhen",
          time: "2024.05–2024.08",
          credential: "Finance assistant",
          place: "Shenzhen",
          summary: "I handled bank-statement entry for the Shunxiang fueling platform, expense review, station-contract approval, inventory counts, and input-VAT ledgers.",
          highlights: [
            "I entered bank statements from group affiliates on the Shunxiang fueling platform into the Hao Accounting system.",
            "I reviewed travel and other expense claims in the OA system for Zhejiang Fengxing Huiyun, a SF subsidiary, to keep the process compliant.",
            "As a finance BP, I approved station contracts for the Shunxiang fueling platform so business, legal, and finance formed a closed loop.",
            "I ran quarter-end warehouse inventory counts and managed the input-VAT ledger."
          ]
        },
        {
          org: "ShineWing Certified Public Accountants",
          unit: "Big Eight",
          time: "2022.03–2022.08",
          credential: "Finance assistant",
          place: "To be added",
          summary: "In the audit team, I took part in due diligence for Yiliang Tiancheng Mining Co., Ltd., covering fixed-asset counts, confirmation of receivables and payables, and the full audit process.",
          highlights: [
            "I handled fixed-asset counts and verified confirmation information for receivables and payables.",
            "I checked with the engagement lead whether the amount and nature of misstatements exceeded the clearly trivial threshold.",
            "I took part in the full audit workflow."
          ]
        }
      ]
    },
    life: {
      index: "05",
      title: "Life",
      prev: "Previous",
      next: "Next",
      albums: [
        {
          id: "travel",
          title: "Travel",
          images: [
            "assets/life/life-02.jpg",
            "assets/life/life-03.jpg",
            "assets/life/life-04.jpg",
            "assets/life/life-05.jpg",
            "assets/life/life-08.jpg",
            "assets/life/life-10.jpg",
            "assets/life/life-12.jpg",
            "assets/life/life-11.jpg",
            "assets/life/life-13.jpg"
          ]
        },
        {
          id: "photo",
          title: "Photography",
          images: [
            "assets/life/life-05.jpg"
          ]
        },
        {
          id: "hike",
          title: "Hiking",
          images: [
            "assets/life/life-01.jpg",
            "assets/life/life-06.jpg",
            "assets/life/life-07.jpg",
            "assets/life/life-09.jpg"
          ]
        }
      ]
    },
    contact: {
      index: "06",
      title: "Contact",
      lede: "You can reach me by email or phone.",
      channels: [
        { label: "Email", value: "1142276020@qq.com" },
        { label: "Phone", value: "+86 15240986387" },
        { label: "Hometown", value: "Lijiang, Yunnan" },
        { label: "LinkedIn", value: "To be added" }
      ]
    },
    fields: {
      degree: "Degree",
      role: "Role",
      place: "Location",
      summary: "Summary",
      highlights: "Highlights",
      gains: "What I gained",
      plans: "Plans for 2026",
      projects: "Projects",
      stack: "Stack",
      did: "What I did",
      learned: "What I learned"
    },
    footer: {
      note: "He Yuanyuan · Professional portfolio"
    }
  }
};
