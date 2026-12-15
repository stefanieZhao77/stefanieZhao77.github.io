// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-gallery",
          title: "gallery",
          description: "Some of the photos I took during my travels.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "post-我不想再挨个点开-agent-于是给-paseo-做了个工作台",
      
        title: "我不想再挨个点开 Agent，于是给 Paseo 做了个工作台",
      
      description: "我每天会开好几个 Agent。有的在写代码，有的在查资料，还有的是我点进去跟它聊，聊到一半发现，这事可以让它接着做。",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/paseo-agent-workbench/";
        
      },
    },{id: "post-i-got-tired-of-opening-agents-one-by-one-so-i-built-a-workbench-for-paseo",
      
        title: "I Got Tired of Opening Agents One by One, So I Built a...",
      
      description: "Every day I have several Agents running. Some are writing code, some are researching, and with others I open a conversation and talk until I realize: this is something I can let it keep working on.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/paseo-agent-workbench-en/";
        
      },
    },{id: "post-chat-和-codex-额度合到一起后-我把-dots-接进了-slack",
      
        title: "Chat 和 Codex 额度合到一起后，我把 Dots 接进了 Slack",
      
      description: "12月1日开始ChatGPT中chat和codex的额度合并到一起了，但是Dots现在还是没有走额度的，所以我就想怎么能把Dots最大化地利用起来。",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/connecting-dots-to-slack/";
        
      },
    },{id: "post-after-chat-and-codex-started-sharing-an-allowance-i-connected-my-dot-to-slack",
      
        title: "After Chat and Codex Started Sharing an Allowance, I Connected My Dot to...",
      
      description: "Starting December 1, the allowances for Chat and Codex in ChatGPT were combined, but Dots still don&#39;t count against the allowance, so I started thinking about how to make the most of Dots.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/connecting-dots-to-slack-en/";
        
      },
    },{id: "post-ai-agent团队更聪明-为什么你的工作反而可能更难",
      
        title: "AI Agent团队更聪明，为什么你的工作反而可能更难",
      
      description: "假设你负责一个软件项目。以前，两个版本撞了排期，团队成员会来问你先做哪个。如果现在，你的团队可以自主查清依赖、拆好任务，还给了你两套方案。然后问你，要不要为了按时上线，放弃对一部分老用户的兼容？",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/smarter-ai-agent-teams-harder-decisions/";
        
      },
    },{id: "post-ai-agent-teams-are-getting-smarter-why-might-your-work-get-harder",
      
        title: "AI Agent Teams Are Getting Smarter. Why Might Your Work Get Harder?",
      
      description: "Imagine you are responsible for a software project. In the past, when two releases competed for the same slot in the schedule, team members would ask you which to do first. Now imagine your team can independently work out the dependencies, break down the tasks, and give you two options. Then they ask whether, to launch on time, you are willing to give up compatibility for some existing users.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/smarter-ai-agent-teams-harder-decisions-en/";
        
      },
    },{id: "post-codex-沙箱详解-ai-能做什么-权限由谁决定",
      
        title: "Codex 沙箱详解：AI 能做什么，权限由谁决定？",
      
      description: "让 AI 在聊天窗口里告诉你怎么改代码，和让它直接在你的电脑上改，是两回事。后者可以跑测试、读日志、改文件。那你交给它一个项目时，怎么保证它只在你划好的范围里干活？",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/codex-sandbox-permissions/";
        
      },
    },{id: "post-codex-sandbox-explained-what-can-ai-do-and-who-decides-its-permissions",
      
        title: "Codex Sandbox Explained: What Can AI Do, and Who Decides Its Permissions?",
      
      description: "Having AI tell you how to change code in a chat window and having it make those changes directly on your computer are two different things. In the latter case, it can run tests, read logs, and modify files. When you give it a project, how do you ensure it works only within the boundaries you have set?",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/codex-sandbox-permissions-en/";
        
      },
    },{id: "post-让ai直接修改模型权重-weight-space-programming详解",
      
        title: "让AI直接修改模型权重：Weight Space Programming详解",
      
      description: "RSI 是 Recursive Self-Improvement，中文叫“递归自我改进”。关键在于，一轮改进不仅让 AI 更会做某项任务，还让它更擅长完成下一轮改进。上一轮的成果重新进入研发过程，形成反馈。",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/weight-space-programming/";
        
      },
    },{id: "post-letting-ai-directly-modify-model-weights-a-guide-to-weight-space-programming",
      
        title: "Letting AI Directly Modify Model Weights: A Guide to Weight Space Programming",
      
      description: "RSI stands for Recursive Self-Improvement. The key is that an improvement not only makes an AI better at a particular task, but also makes it better at carrying out the next round of improvement. The result of one round re-enters the research and development process, creating feedback.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/weight-space-programming-en/";
        
      },
    },{id: "post-ai写得更快-不意味着人不能继续享受编程",
      
        title: "AI写得更快，不意味着人不能继续享受编程",
      
      description: "AI 能更快地完成一件事，和我是否还愿意亲手做这件事，是两个问题。",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-can-code-faster-still-enjoy-programming/";
        
      },
    },{id: "post-ai-can-code-faster-you-can-still-enjoy-programming",
      
        title: "AI Can Code Faster. You Can Still Enjoy Programming.",
      
      description: "AI can do something faster, but whether I still want to do it myself is a separate question.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-can-code-faster-still-enjoy-programming-en/";
        
      },
    },{id: "post-bringing-jev-local-testing-four-local-models-in-real-world-scenarios",
      
        title: 'Bringing Jev Local — Testing Four Local Models in Real-World Scenarios <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@stefaniezhao414/bringing-jev-local-testing-four-local-models-in-real-world-scenarios-a155dbbf09c3?source=rss-138ac7d61c06------2", "_blank");
        
      },
    },{id: "post-把jev搬到本地-四个本地模型实际场景测评",
      
        title: "把Jev搬到本地 - 四个本地模型实际场景测评",
      
      description: "本地判断模型适合从这种范围清楚的环节开始。决定自动化边界的，仍是模型在哪些判断后会失败，以及失败的兜底策略如何设计。",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/bringing-jev-local-four-models/";
        
      },
    },{id: "post-bringing-jev-local-testing-four-local-models-in-real-world-scenarios",
      
        title: "Bringing Jev Local — Testing Four Local Models in Real-World Scenarios",
      
      description: "Local decision models are suited to starting with this kind of clearly bounded step. What determines the boundary of automation is still which decisions the model fails at, and how the fallback strategy for those failures is designed.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/bringing-jev-local-four-models-en/";
        
      },
    },{id: "post-plan-mode-正在退场",
      
        title: "Plan mode 正在退场",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/plan-mode-is-fading/";
        
      },
    },{id: "post-plan-mode-is-on-its-way-out",
      
        title: "Plan Mode Is on Its Way Out",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/plan-mode-is-fading-en/";
        
      },
    },{id: "post-what-is-jev-what-it-does-and-how-to-use-it",
      
        title: 'What Is Jev? What It Does and How to Use It <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@stefaniezhao414/what-is-jev-what-it-does-and-how-to-use-it-e97bc00c3e55?source=rss-138ac7d61c06------2", "_blank");
        
      },
    },{id: "post-what-is-jev-what-it-does-and-how-to-use-it",
      
        title: "What Is Jev? What It Does and How to Use It",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/what-is-jev-semantic-decision-model-en/";
        
      },
    },{id: "post-最近很火的-jev-到底是什么-一篇讲清它干嘛用和怎么用",
      
        title: "最近很火的 Jev 到底是什么，一篇讲清它干嘛用和怎么用",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/jev-yu-yi-if/";
        
      },
    },{id: "post-一千个-agent-自发站队-ai-也有羊群效应-而且比人更严重",
      
        title: "一千个 Agent 自发站队，AI 也有羊群效应，而且比人更严重",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/thousand-agents-herd/";
        
      },
    },{id: "post-a-thousand-agents-pick-sides-on-their-own-ai-has-a-herd-effect-too-and-it-39-s-worse-than-ours",
      
        title: "A Thousand Agents Pick Sides on Their Own: AI Has a Herd Effect...",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/thousand-agents-herd-en/";
        
      },
    },{id: "post-以后公司雇佣的-是你自己的-agent",
      
        title: "以后公司雇佣的，是你自己的 Agent",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/%E4%BB%A5%E5%90%8E%E5%85%AC%E5%8F%B8%E9%9B%87%E4%BD%A3%E7%9A%84%E6%98%AF%E4%BD%A0%E8%87%AA%E5%B7%B1%E7%9A%84Agent/";
        
      },
    },{id: "post-the-agent-your-company-hires-will-be-your-own",
      
        title: "The Agent Your Company Hires Will Be Your Own",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/the-agent-you-hire-is-your-own-agent-en/";
        
      },
    },{id: "post-ai-agent-时代的测试与验收-从-bdd-说起",
      
        title: "AI Agent 时代的测试与验收，从 BDD 说起",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-agent-testing-acceptance-bdd/";
        
      },
    },{id: "post-testing-and-acceptance-in-the-ai-agent-era-it-starts-with-bdd",
      
        title: "Testing and Acceptance in the AI Agent Era: It Starts with BDD",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-agent-testing-acceptance-bdd-en/";
        
      },
    },{id: "post-少做一点反而更好-pi-极简哲学详解",
      
        title: "少做一点反而更好，Pi 极简哲学详解",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/pi-minimalism/";
        
      },
    },{id: "post-doing-less-is-better-the-minimalist-philosophy-of-pi",
      
        title: "Doing Less Is Better: The Minimalist Philosophy of Pi",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/pi-minimalism-en/";
        
      },
    },{id: "post-别神话-skill-值钱的是背后的工作方式",
      
        title: "别神话 Skill，值钱的是背后的工作方式",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/%E5%88%AB%E7%A5%9E%E8%AF%9D-skill/";
        
      },
    },{id: "post-don-39-t-mythologize-skills-what-matters-is-the-way-of-working-behind-them",
      
        title: "Don&#39;t Mythologize Skills — What Matters Is the Way of Working Behind Them...",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/dont-mythologize-skills-en/";
        
      },
    },{id: "post-from-ai-coding-to-a-merged-pr-how-i-run-an-issue-driven-agent-team",
      
        title: "From AI Coding to a Merged PR: How I Run an Issue-Driven Agent...",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/from-ai-coding-to-a-merged-pr-en/";
        
      },
    },{id: "post-ai-编码-从-agent-团队到-pr",
      
        title: "AI 编码：从 Agent 团队到 PR",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-coding-agent-team-to-pr/";
        
      },
    },{id: "post-企业不需要盲目追求大模型-真正的安全-是把智能装进流程里",
      
        title: "企业不需要盲目追求大模型：真正的安全，是把智能装进流程里",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/enterprise-llm-security/";
        
      },
    },{id: "post-enterprises-don-39-t-need-to-blindly-chase-big-models-real-security-is-embedding-intelligence-into-workflows",
      
        title: "Enterprises Don&#39;t Need to Blindly Chase Big Models: Real Security Is Embedding Intelligence...",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/enterprise-llm-security-en/";
        
      },
    },{id: "post-ai-给你的不是判断力-是自信",
      
        title: "AI 给你的不是判断力，是自信",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-gives-you-confidence-not-judgment/";
        
      },
    },{id: "post-ai-doesn-39-t-give-you-judgment-it-gives-you-confidence",
      
        title: "AI Doesn&#39;t Give You Judgment, It Gives You Confidence",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-gives-you-confidence-not-judgment-en/";
        
      },
    },{id: "post-我是怎么用-paseo-beads-搭了一个会烧-token-的软件开发-agent-team-三",
      
        title: "我是怎么用 Paseo + Beads 搭了一个会烧 token 的软件开发 Agent Team（三）",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/%E6%88%91%E6%98%AF%E6%80%8E%E4%B9%88%E7%94%A8-paseo-beads-%E6%90%AD%E5%BB%BA%E4%BA%86%E4%B8%80%E4%B8%AA%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91-agent-team%E4%B8%89/";
        
      },
    },{id: "post-how-i-built-a-software-development-agent-team-with-paseo-beads-part-3",
      
        title: "How I Built a Software Development Agent Team with Paseo + Beads (Part...",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/how-i-built-a-software-development-agent-team-with-paseo-and-beads-part-3-en/";
        
      },
    },{id: "post-我是怎么用-paseo-beads-搭建了一个软件开发-agent-team-二",
      
        title: "我是怎么用 Paseo + Beads 搭建了一个软件开发 Agent Team（二）",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/%E6%88%91%E6%98%AF%E6%80%8E%E4%B9%88%E7%94%A8-paseo-beads-%E6%90%AD%E5%BB%BA%E4%BA%86%E4%B8%80%E4%B8%AA%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91-agent-team%E4%BA%8C/";
        
      },
    },{id: "post-how-i-built-a-software-development-agent-team-with-paseo-beads-part-2",
      
        title: "How I Built a Software Development Agent Team with Paseo + Beads (Part...",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/how-i-built-a-software-development-agent-team-with-paseo-and-beads-part-2-en/";
        
      },
    },{id: "post-我是怎么用-paseo-beads-搭建了一个软件开发-agent-team-一",
      
        title: "我是怎么用 Paseo + Beads 搭建了一个软件开发 Agent Team（一）",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/%E6%88%91%E6%98%AF%E6%80%8E%E4%B9%88%E7%94%A8-paseo-beads-%E6%90%AD%E5%BB%BA%E4%BA%86%E4%B8%80%E4%B8%AA%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91-agent-team%E4%B8%80/";
        
      },
    },{id: "post-how-i-built-a-software-development-agent-team-with-paseo-beads-part-1",
      
        title: "How I Built a Software Development Agent Team with Paseo + Beads (Part...",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/%E6%88%91%E6%98%AF%E6%80%8E%E4%B9%88%E7%94%A8-paseo-beads-%E6%90%AD%E5%BB%BA%E4%BA%86%E4%B8%80%E4%B8%AA%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91-agent-team%E4%B8%80-en/";
        
      },
    },{id: "post-从-amd-大会看-ai-的下一阶段-把知识沉淀成本地-agent",
      
        title: "从 AMD 大会看 AI 的下一阶段：把知识沉淀成本地 Agent",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/from-amd-conference-to-local-agent/";
        
      },
    },{id: "post-the-next-phase-of-ai-from-the-amd-conference-to-building-local-agents",
      
        title: "The Next Phase of AI: From the AMD Conference to Building Local Agents...",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/from-amd-conference-to-local-agent-en/";
        
      },
    },{id: "post-从工具到能力-saas-的位置正在消失",
      
        title: "从工具到能力：SaaS 的位置正在消失",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/from-tools-to-capabilities-saas-disappearing/";
        
      },
    },{id: "post-from-tools-to-capabilities-why-saas-is-disappearing",
      
        title: "From Tools to Capabilities: Why SaaS Is Disappearing",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/from-tools-to-capabilities-saas-disappearing-en/";
        
      },
    },{id: "post-测试-测试-还是测试",
      
        title: "测试，测试，还是测试",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/testing-testing-more/";
        
      },
    },{id: "post-testing-testing-and-more-testing-a-four-tier-strategy-for-agent-workflows",
      
        title: "Testing, Testing, and More Testing: A Four-Tier Strategy for Agent Workflows",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/four-tier-testing-strategy-for-agent-en/";
        
      },
    },{id: "post-four-tier-testing-en",
      
        title: "Four Tier Testing En",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/four-tier-testing-en/";
        
      },
    },{id: "post-从notebook-navigator-聊聊ai时代设计的重要性",
      
        title: "从Notebook Navigator 聊聊AI时代设计的重要性",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/notebook-navigator-ai/";
        
      },
    },{id: "post-beyond-notebook-navigator-why-tool-design-matters-more-than-ever-in-the-ai-era",
      
        title: "Beyond Notebook Navigator: Why Tool Design Matters More Than Ever in the AI...",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/notebook-navigator-ai-era-en/";
        
      },
    },{id: "post-从-openclaw-的接入方式-看通信模型的选择逻辑",
      
        title: "从 OpenClaw 的接入方式，看通信模型的选择逻辑",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/openclaw-communication-models/";
        
      },
    },{id: "post-understanding-communication-model-choices-through-openclaw-39-s-integration-approaches",
      
        title: "Understanding Communication Model Choices Through OpenClaw&#39;s Integration Approaches",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/openclaw-communication-models-en/";
        
      },
    },{id: "post-ai-时代-如何保护你的大脑",
      
        title: "AI 时代，如何保护你的大脑",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/protecting-your-brain-ai-era/";
        
      },
    },{id: "post-protecting-your-brain-in-the-ai-era",
      
        title: "Protecting Your Brain in the AI Era",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/protecting-your-brain-ai-era-en/";
        
      },
    },{id: "post-how-i-achieved-parallel-multi-task-development-with-git-worktree-skills",
      
        title: "How I Achieved Parallel Multi-Task Development with Git Worktree + Skills",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/parallel-multi-task-development-git-worktree-skills-en/";
        
      },
    },{id: "post-managing-development-projects-with-obsidian",
      
        title: "Managing Development Projects with Obsidian",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/managing-development-projects-with-obsidian-en/";
        
      },
    },{id: "post-harness-当-ai-agent-进入工程体系之后",
      
        title: "Harness：当 AI Agent 进入工程体系之后",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/harness-ai-agent-engineering/";
        
      },
    },{id: "post-harness-when-ai-agents-enter-the-engineering-system",
      
        title: "Harness: When AI Agents Enter the Engineering System",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/harness-ai-agent-engineering-en/";
        
      },
    },{id: "post-创造力不是人类的护城河",
      
        title: "创造力不是人类的护城河",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/creativity-is-not-humanitys-moat/";
        
      },
    },{id: "post-creativity-is-not-humanity-39-s-moat",
      
        title: "Creativity Is Not Humanity&#39;s Moat",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/creativity-is-not-humanitys-moat-en/";
        
      },
    },{id: "post-我是如何用-git-worktree-skill-实现多任务并行开发的",
      
        title: "我是如何用 Git Worktree + Skill 实现多任务并行开发的",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/%E6%88%91%E6%98%AF%E5%A6%82%E4%BD%95%E7%94%A8-git-worktree-skill-%E5%AE%9E%E7%8E%B0%E5%A4%9A%E4%BB%BB%E5%8A%A1%E5%B9%B6%E8%A1%8C%E5%BC%80%E5%8F%91%E7%9A%84/";
        
      },
    },{id: "post-when-ai-becomes-the-entry-point-geo-and-control",
      
        title: "When AI Becomes the Entry Point: GEO and Control",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-geo-control-en/";
        
      },
    },{id: "post-当-ai-成为入口-geo与控制权",
      
        title: "当 AI 成为入口：GEO与控制权",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-geo-control-cn/";
        
      },
    },{id: "post-真正面向agent的软件应该怎么设计",
      
        title: "真正面向Agent的软件应该怎么设计？",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/agent-native-software-design/";
        
      },
    },{id: "post-how-should-agent-native-software-be-designed",
      
        title: "How Should Agent-Native Software Be Designed?",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/agent-native-software-design-en/";
        
      },
    },{id: "post-免费-用iflow结合obsidian记录和复盘",
      
        title: "免费！用iFlow结合Obsidian记录和复盘",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/free-iflow-obsidian-review/";
        
      },
    },{id: "post-free-using-iflow-with-obsidian-for-recording-and-reviewing",
      
        title: "Free! Using iFlow with Obsidian for Recording and Reviewing",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/free-iflow-obsidian-review-en/";
        
      },
    },{id: "post-使用-obsidian-进行开发项目管理",
      
        title: "使用 Obsidian 进行开发项目管理",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/obsidian-project-management/";
        
      },
    },{id: "post-ai-在-c-端落地-与互联网时代相比-还缺什么条件",
      
        title: "AI 在 C 端落地：与互联网时代相比，还缺什么条件？",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-consumer-landing/";
        
      },
    },{id: "post-ai-in-consumer-market-what-39-s-missing-compared-to-the-internet-era",
      
        title: "AI in Consumer Market: What&#39;s Missing Compared to the Internet Era?",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-consumer-landing-en/";
        
      },
    },{id: "post-ai-chat-exporter-把ai-chat对话导入obsidian",
      
        title: "AI Chat Exporter - 把AI chat对话导入Obsidian",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-chat-exporter-obsidian/";
        
      },
    },{id: "post-ai-chat-exporter-import-ai-chat-conversations-to-obsidian",
      
        title: "AI Chat Exporter - Import AI Chat Conversations to Obsidian",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/ai-chat-exporter-obsidian-en/";
        
      },
    },{id: "post-转ai-agent开发之前-先尝试把自己的工作流程理顺",
      
        title: "转AI agent开发之前，先尝试把自己的工作流程理顺",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/before-ai-agent-development-streamline-your-workflow/";
        
      },
    },{id: "post-before-diving-into-ai-agent-development-start-by-streamlining-your-workflow",
      
        title: "Before Diving into AI Agent Development: Start by Streamlining Your Workflow",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/before-ai-agent-development-streamline-your-workflow-en/";
        
      },
    },{id: "post-使用-cli-编程-你需要一个更酷的-terminal",
      
        title: "使用 CLI 编程，你需要一个更酷的 Terminal",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/cli-terminal-wezterm/";
        
      },
    },{id: "post-programming-with-cli-you-need-a-cooler-terminal",
      
        title: "Programming with CLI: You Need a Cooler Terminal",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/cli-terminal-wezterm-en/";
        
      },
    },{id: "post-legal-mock-exam-generation-by-thinking-with-llm",
      
        title: 'Legal Mock Exam Generation by Thinking with LLM <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@stefaniezhao414/legal-mock-exam-generation-by-thinking-with-llm-2360829feb9b?source=rss-138ac7d61c06------2", "_blank");
        
      },
    },{id: "post-overcome-modern-distractions-with-a-smarter-productivity-tool",
      
        title: 'Overcome Modern Distractions with a Smarter Productivity Tool <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@stefaniezhao414/overcome-modern-distractions-with-a-smarter-productivity-tool-c71759de462f?source=rss-138ac7d61c06------2", "_blank");
        
      },
    },{id: "post-converting-a-step-file-to-mujoco-xml-for-physics-simulation-a-practical-guide",
      
        title: 'Converting a STEP File to MuJoCo XML for Physics Simulation: A Practical Guide... <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@stefaniezhao414/converting-a-step-file-to-mujoco-xml-for-physics-simulation-a-practical-guide-e034ce617c55?source=rss-138ac7d61c06------2", "_blank");
        
      },
    },{id: "post-no-planning-no-execution-how-to-plan-a-perfect-week",
      
        title: 'No planning, no execution — How to plan a perfect week <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@stefaniezhao414/no-planning-no-execution-how-to-plan-a-perfect-week-041e9b1698b2?source=rss-138ac7d61c06------2", "_blank");
        
      },
    },{id: "post-beyond-the-code-the-design-of-the-id-anonymization-tool",
      
        title: "Beyond the Code: The Design of the ID Anonymization Tool",
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/id-anonymization-tool/";
        
      },
    },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-digiphenoms",
          title: 'DigiPhenoms',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/DigiPhenoms/";
            },},{id: "projects-an-ai-assistant-for-task-management",
          title: 'An AI Assistant for Task Management',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/IntelliTask/";
            },},{id: "projects-software-defined-mobile-supply-chain",
          title: 'Software-defined mobile supply chain',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Software-defined%20mobile%20supply%20chain%20copy/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73%74%65%66%61%6E%69%65%7A%68%61%6F%34%31%34@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/stefanieZhao77", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/stefaniezhao", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0001-5357-2748", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=opQrorkAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
