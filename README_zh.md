<div align="center">

<img src="./applications/webui-frontend/public/logo.webp" width="112" alt="QQLore Logo" />

<h1>QQLore</h1>

<p><strong>流式碎片群聊，沉淀为可追溯的结构化知识</strong></p>

<p>
  QQLore 是面向即时通信群聊场景的 Agentic Retrieval 与知识整合引擎。<br />
  系统将碎片化、话题交织的群聊流逐级提炼为带版本关系的<strong>消息 &rarr; 事件 &rarr; 主题</strong>三级知识结构，支持混合召回、纠错式多轮检索与可溯源跨时段问答。
</p>

<p>
  <a href="#快速开始">快速开始</a> &nbsp;&middot;&nbsp;
  <a href="#系统架构">系统架构</a> &nbsp;&middot;&nbsp;
  <a href="#agentic-检索与纠错推理">Agentic 检索</a> &nbsp;&middot;&nbsp;
  <a href="#三级知识体系与离线流水线">知识流水线</a> &nbsp;&middot;&nbsp;
  <a href="#docker-部署">Docker 部署</a> &nbsp;&middot;&nbsp;
  <a href="#api-参考">API 参考</a> &nbsp;&middot;&nbsp;
  <a href="./docs/README.md">文档中心</a> &nbsp;&middot;&nbsp;
  <a href="./docs/ROADMAP.md">路线图</a> &nbsp;&middot;&nbsp;
  <a href="#贡献指南">贡献指南</a>
</p>

<p>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-0969da?style=flat" alt="License: MIT" /></a>
  <a href="https://github.com/Will-hxw/QQLore/releases/tag/v1.0.0"><img src="https://img.shields.io/badge/version-1.0.0-2563eb?style=flat" alt="Version: 1.0.0" /></a>
  <a href="./.nvmrc"><img src="https://img.shields.io/badge/node-%3E%3D20.0.0-334155?style=flat" alt="Node.js >= 20.0.0" /></a>
  <img src="https://img.shields.io/badge/platform-Windows%20x86__64%20%7C%20macOS%20ARM64%20%7C%20Docker-334155?style=flat" alt="Platform Support" />
  <img src="https://img.shields.io/badge/stack-TypeScript%20%C2%B7%20LangGraph%20%C2%B7%20BGE--M3-4f46e5?style=flat" alt="Stack: TypeScript, LangGraph, BGE-M3" />
</p>

<p>
  <a href="./README.md">English</a> &nbsp;|&nbsp; <strong>简体中文</strong>
</p>

</div>

## 为什么选择 QQLore

即时通信群聊数据对传统关键词检索和朴素 RAG 具有天然挑战：

- **碎片化与口语化** — 语义分散在短句、引用回复、图片、语音与合并转发中，按固定 Token 切片会彻底破坏对话因果上下文。
- **多话题交织** — 同一群组中常并行演进多条讨论线程，缺乏显式边界。
- **跨时段关联困难** — 高价值信息散落在不同时间窗口与群组内，传统字面检索无法理解语义，单次向量召回也难以胜任精确统计与话题演化追踪。

QQLore 通过**双平面架构**解决这一问题：离线侧通过**消息 &rarr; 事件 &rarr; 主题**三级知识蒸馏与增量更新机制过滤噪声、固化上下文；在线侧通过 **Agentic &amp; Corrective Retrieval** 引擎结合混合召回、重排与结构化查询，输出可溯源至原始消息的回答与摘要。

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>四阶段混合检索链路</h3>
      <p>
        <strong>查询规划 &rarr; 混合召回 &rarr; 相关性重排 &rarr; 上下文构建。</strong>
        由 Agent 识别时间、群组与话题约束，并行执行 <strong>BM25</strong> 与 <strong>BGE-M3 稠密/稀疏召回</strong>，经 <strong>RRF 融合</strong>与 <strong>Reranker 重排</strong>后按时间线与话题聚合跨时段证据。
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>纠错式 Agent 推理</h3>
      <p>
        将语义检索、结构化只读 SQL 筛选、话题追踪与摘要生成封装为 <strong>LangGraph</strong> 工具，引入<strong>证据充分性判定</strong>与 <strong>Corrective Retrieval</strong>；证据不足或冲突时自主改写查询补充检索，生成带原始消息定位的可追溯回答。
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>三级知识组织与增量更新</h3>
      <p>
        原始消息经多模态文本化（OCR/Vision 与 ASR）与会话封口切片后提炼为结构化主题，依托关系与版本存储（<strong>PostgreSQL</strong> / 本地零配置 SQLite）及混合向量索引（<strong>Qdrant</strong> / <code>sqlite-vec</code>），通过周期性增量任务持续同步。
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>情报简报、兴趣排序与流式 WebUI</h3>
      <p>
        基于正负兴趣词向量对比计算确定性兴趣分数（<code>scoreV1</code>），定时生成<strong>半日报、周报、月报</strong>情报简报；React 18 前端提供流式 SSE Agent 工具轨迹、可交互引用卡片与可视化配置面板。
      </p>
    </td>
  </tr>
</table>

---

## 系统架构

QQLore 采用基于 `pnpm` 的 **TypeScript 微服务 Monorepo 架构**：各服务运行在独立进程中，通过强类型契约（`tRPC`、REST/SSE 与 MongoDB `Agenda` 任务队列）协作，公共服务由 `TSyringe` 统一注入。

<p align="center">
  <img src="./QQLore架构参考图.png" alt="QQLore 系统架构图" width="92%" />
  <br />
  <em>QQLore 分层架构参考图 —— 从多数据源接入、预处理切片到 AI 知识加工与在线消费。</em>
</p>

### 微服务拓扑

| 服务 | 默认端口 | 核心职责 |
| --- | --- | --- |
| `data-provider` | — | 宿主机 QQNT 本地数据库接入（SQLCipher/VFS 插件 `win_x86` / `mac_arm64`）、递归 Protobuf 解析与游标补偿 |
| `preprocessing` | — | 消息清洗、引用链还原、多模态文本拼装及有状态会话切片（`AccumulativeSplitter` / `TimeoutSplitter`） |
| `ai-model` | `7979` | 图片理解与语音转写、结构化话题抽取、BGE-M3 向量索引、兴趣评分、周期报告、RAG RPC 与 LangGraph Agent |
| `orchestrator` | — | 基于 MongoDB Agenda 的串行流水线编排器与独立周期报告调度器 |
| `webui-backend` | `3002` | Express 5 REST/SSE 网关，提供 Zod 参数校验、AI RPC 转发、阅读/收藏状态管理与可视化配置接口 |
| `webui-frontend` | `3011` | 完全内聚的 React 18 + Vite + HeroUI 单页应用，承载最新话题、报告中心、语义搜索、RAG 问答与 Agent 对话 |
| `webui-forwarder` | — | 可选 ngrok 反向代理隧道工具，用于公网或移动端演示 |
| `db-cli` | — | 交互式数据库运维 CLI（SQL 执行、迁移、配置查看、QQ 号查询） |

---

## Agentic 检索与纠错推理

```mermaid
flowchart TD
    Q["用户查询"] --> Plan["1. 查询规划<br/>(意图识别 + 时间 / 群组 / 话题约束)"]
    Plan --> Choice{"Agent 工具路由"}

    Choice -->|"自然语言语义探索"| Hybrid["2. 并行混合召回<br/>BM25 词法 + BGE-M3 稠密 / 稀疏"]
    Choice -->|"精确统计 / 条件过滤"| SQL["结构化 SQL 筛选<br/>(只读 SELECT 护栏)"]
    Choice -->|"跨时段话题演化"| Track["话题追踪 / 摘要生成工具"]

    Hybrid --> Rank["3. RRF 融合 + Reranker 重排"]
    Rank --> Context["4. 上下文构建<br/>(按时间线与话题组织跨时段证据)"]
    SQL --> Context
    Track --> Context

    Context --> Judge{"证据充分性与<br/>冲突校验"}
    Judge -->|"证据不足或存在冲突<br/>(未达轮数上限)"| Rewrite["Corrective Retrieval<br/>(改写查询 / 调整约束补充检索)"]
    Rewrite --> Choice
    Judge -->|"证据充分"| Answer["可追溯回答与摘要<br/>(附带原始消息与话题定位引用)"]
```

### 三种在线知识访问模式

| 维度 | 语义搜索 | Multi-Query RAG 问答 | 智能 Agent |
| --- | --- | --- | --- |
| **核心目标** | 快速语义回忆与证据浏览 | 基于召回话题生成带引用综合回答 | 自主多轮检索规划、精确统计与演化追踪 |
| **查询规划** | 直接向量化查询 | 可选多角度查询扩写 | 约束抽取、动态工具路由与纠错式改写 |
| **检索底座** | 话题向量索引（BGE-M3） | 多查询并行召回与去重融合 | 混合 RAG + 原始消息只读 SQL + 话题工具 |
| **迭代机制** | 单轮排序返回 | 多查询融合与上下文注入 | 证据充分性校验与 Corrective Retrieval 循环 |
| **可追溯性** | 相关度排序的话题卡片 | 行内 `[话题N]` 引用与证据卡片 | 实时 SSE 工具调用轨迹、SQL 行与来源引用 |
| **状态持久化** | URL 查询参数 | 持久化问答历史与置顶 | LangGraph Checkpointer + UI 会话记录 |

---

## 三级知识体系与离线流水线

```text
  第一层：消息 (Message)
    │  QQNT Protobuf / 引用关系 / 图片 OCR 与视觉理解 / 语音 ASR 转写
    ▼
  第二层：事件会话 (Event / Session)
    │  AccumulativeSplitter（字数/条数容量，LevelDB 持久化）或 TimeoutSplitter（超时分段）
    ▼
  第三层：主题知识单元 (Topic)
       ├── 标题、贡献者与结构化摘要
       ├── 匿名化实体后的 BGE-M3 稠密/稀疏向量表示 (1024d)
       ├── 确定性兴趣度评分 (scoreV1 ∈ [-1, 1])
       └── 血缘版本关系与半日报 / 周报 / 月报索引引用
```

- **已处理会话不可追加**：会话一旦进入摘要生命周期（`processing` &rarr; `success` / `empty`）即被封口，保障既有话题、向量与报告引用的一致性。
- **存储与索引架构**：以 **PostgreSQL**（本地默认提供零配置 **SQLite WAL** 模式）维护消息、事件、主题及版本关系，以 **Qdrant**（本地默认提供嵌入式 **`sqlite-vec`**）承载稠密与稀疏向量索引，配合 **LevelDB** 持久化会话容量与 **MongoDB Agenda** 实现跨进程任务锁。
- **串行增量编排**：`orchestrator` 按严格阶段顺序驱动 `ProvideData` &rarr; `ImageUnderstanding` &rarr; `Preprocess` &rarr; `AudioTranscription` &rarr; `AISummarize` &rarr; `GenerateEmbedding` &rarr; `InterestScore` &rarr; `LLMInterestEvaluationAndNotification`，并独立调度半日报、滚动 7 天周报与滚动 30 天月报。

---

## 快速开始

### 环境前提

需安装 **Node.js `>= 20.0.0`**（`.nvmrc` 基准 `v24.5.0`；Windows 若编译 native 模块建议 `v22 LTS`）、**pnpm `10.15.0`**、**MongoDB `>= 7.0`** 与 **Ollama**。

```bash
# 1. 克隆仓库
git clone https://github.com/Will-hxw/QQLore.git
cd QQLore

# 2. 在仓库根目录安装依赖（严禁在子项目目录单独执行）
pnpm install

# 3. 从模板创建配置文件并填入 LLM API Key 等配置
cp QQLore_config.example.json QQLore_config.json

# 4. 拉取 BGE-M3 向量模型
ollama pull bge-m3

# 5. 一键启动全部服务
# Windows:
run.bat

# macOS / Linux:
bash run.sh
```

启动后访问 WebUI：**[`http://localhost:3011`](http://localhost:3011)**；后端诊断接口：**[`http://localhost:3002/api/setup-status`](http://localhost:3002/api/setup-status)**。

| 启动命令 | 包含服务 | 适用场景 |
| --- | --- | --- |
| `pnpm dev:all` | 全部 6 个核心服务 | 完整本地开发环境 |
| `pnpm dev:backend` | `orchestrator`, `preprocessing`, `ai-model`, `data-provider`, `webui-backend` | 仅后端与流水线开发 |
| `pnpm dev:webui` | `ai-model`, `webui-backend`, `webui-frontend` | 前端、RAG 与 Agent 开发（跳过 `data-provider`） |
| `pnpm dev:config` | `webui-backend`（配置模式）, `webui-frontend` | 可视化配置面板 |
| `pnpm dev:public-preview` | 全栈 + 静态预览 + ngrok 隧道 | 外部或移动端演示 |

---

## Docker 部署

```bash
# 1. 复制 Docker 配置模板并填入 LLM API Key
cp docker/config/QQLore_config.docker.example.json docker/config/QQLore_config.json

# 2. 启动全部容器（前端 :8080，后端 :3002）
docker compose up -d

# 可选：启用内置 Ollama 容器
docker compose --profile ollama up -d
docker exec -it QQLore-ollama ollama pull bge-m3
```

> [!IMPORTANT]
> **`data-provider` 仅支持宿主机运行**：由于需要读取宿主机 QQNT 加密数据库与平台特定 VFS 插件（`.dll` / `.dylib`），Docker 模式下请在宿主机根目录执行：
>
> ```powershell
> $env:QQLore_CONFIG_PATH="D:\path\to\QQLore\docker\config\QQLore_config.json"
> $env:QQLore_MONGODB_URL="mongodb://localhost:27017/QQLore"
> pnpm --filter data-provider dev
> ```

---

## API 参考

核心端点（默认端口 `:3002`，详见英文主文档 [README.md](./README.md#api-reference)）：

- **检索与 Agent**：`POST /api/search`、`POST /api/ask`、`POST /api/agent/ask`、`POST /api/agent/ask/stream`（SSE）
- **话题与报告**：`POST /api/latest-topics`、`POST /api/reports`、`GET /api/ai-digest-result-by-topic-id`、`POST /api/topic/favorite/mark`
- **群组与诊断**：`GET /health`、`GET /api/setup-status`、`GET /api/group-details`、`GET /api/chat-messages-by-group-id`
- **配置面板**：`GET /api/config/schema`、`GET /api/config/current`、`GET/POST /api/config/base`、`GET/POST /api/config/override`、`POST /api/config/validate`

---

## 安全、隐私与贡献指南

- **安全披露与边界**：请阅读 [`SECURITY.md`](./SECURITY.md)，安全漏洞请通过 GitHub Security Advisories 私密提交。
- **参与贡献**：请阅读 [`CONTRIBUTING.md`](./CONTRIBUTING.md) 与 [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md)，遵循 Conventional Commits 与 monorepo 根目录 `pnpm install` 规范。
- **深入架构与规划**：阅读 [文档中心](./docs/README.md)、[公开路线图](./docs/ROADMAP.md)、[更新日志](./CHANGELOG.md) 以及源码级白皮书 [`docs/QQLore核心技术架构与数据流.md`](./docs/QQLore核心技术架构与数据流.md)。

---

## 许可证

基于 [MIT License](./LICENSE) 开源。&copy; 2025-present QQLore Contributors.
