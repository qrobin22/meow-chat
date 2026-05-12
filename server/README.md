# MeowChat 猫咪识别服务

基于 OpenAI GPT-4o 视觉能力的猫咪品种识别后端服务。

## 快速开始

### 1. 配置 API Key

```bash
cd server
cp .env.example .env
```

编辑 `.env`，填入你的 OpenAI API Key：

```
OPENAI_API_KEY=sk-your-real-key-here
OPENAI_MODEL=gpt-4o        # 可选，默认 gpt-4o
PORT=3000                   # 可选，默认 3000
```

> 如果没有 OpenAI API Key，去 https://platform.openai.com/api-keys 创建。

### 2. 安装依赖 & 启动

```bash
cd server
npm install
npm run dev
```

看到以下输出即启动成功：

```
🐱 MeowChat 识别服务已启动 → http://0.0.0.0:3000
   模型: gpt-4o
```

### 3. 前端配置

编辑 `app/scan.tsx`，将 `API_BASE` 改为你电脑的局域网 IP：

```typescript
const API_BASE = __DEV__
  ? 'http://192.168.1.100:3000'   // 改为你的局域网 IP
  : 'https://your-server.com';
```

- **iOS 模拟器**：用 `http://localhost:3000`
- **Android 模拟器**：用 `http://10.0.2.2:3000`
- **真机**：用电脑的局域网 IP（手机和电脑同一 WiFi）

### 4. 运行 App

```bash
cd ../
npm start
```

## API 接口

### POST /api/recognize

上传猫咪照片，返回品种识别和品相评估结果。

**请求**：
- Method: `POST`
- Content-Type: `multipart/form-data`
- 字段：`image` — 猫咪照片文件（JPEG/PNG，≤10MB）

**成功响应 (200)**：

```json
{
  "breed": {
    "id": "ragdoll",
    "name": "布偶猫",
    "nameEn": "Ragdoll",
    "description": "布偶猫是体型最大的...",
    "features": ["蓝色杏仁形大眼", ...],
    "temperament": "性格极其温顺...",
    "origin": "美国",
    "avgWeight": "4.5-9kg",
    "colors": ["海豹双色", ...],
    "emoji": "🐱",
    "evaluationDimensions": [...]
  },
  "confidence": 85,
  "dimensions": [
    { "name": "头型与五官", "weight": 0.25, "score": 82, "comment": "额头饱满..." },
    ...
  ],
  "overallScore": 78
}
```

**错误响应**：

| 状态码 | 说明 |
|--------|------|
| 400 | 未上传图片 |
| 500 | 服务端异常（API Key 无效 / 调用超频 / JSON 解析失败） |

### GET /api/health

健康检查。

```json
{ "status": "ok", "model": "gpt-4o" }
```

## 模型选择

| 模型 | 精度 | 速度 | 成本/张 |
|------|------|------|---------|
| `gpt-4o` | 最高 | ~3-5s | ~$0.02 |
| `gpt-4o-mini` | 良好 | ~1-2s | ~$0.002 |

在 `.env` 中修改 `OPENAI_MODEL` 即可切换。

## 目录结构

```
server/
├── .env.example          # 环境变量模板
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── index.ts          # Express 服务主入口
    └── breeds.ts         # 品种数据库（15个品种）
```

## 原理

1. 前端将猫咪照片通过 multipart 上传到 `/api/recognize`
2. 服务端将图片转为 base64，连同品种数据库和 CFA/TICA 评分标准构建 prompt
3. 调用 OpenAI GPT-4o 视觉 API，要求返回结构化 JSON
4. 服务端校验结果，从品种数据库补全详细信息
5. 返回完整的 `ScanResult` 给前端渲染
