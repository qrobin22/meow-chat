import dotenv from 'dotenv';
// 优先读 server/.env，回退到项目根 .env（override 防止系统环境变量覆盖）
dotenv.config({ override: true });
dotenv.config({ path: '../.env', override: true });

import express from 'express';
import cors from 'cors';
import multer from 'multer';
import OpenAI from 'openai';
import { breedDatabase, findBreed, type ScanResult, type EvaluationDimension } from './breeds.js';

// ── Config ──────────────────────────────────────────────

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);

app.use(cors());
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
});

const apiKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;
const MODEL = process.env.DEEPSEEK_MODEL || process.env.OPENAI_MODEL || 'deepseek-chat';
const openai = new OpenAI({
  apiKey,
  baseURL: 'https://api.deepseek.com',
});

// ── Prompt 构建 ─────────────────────────────────────────

function buildBreedReference(): string {
  return breedDatabase
    .map((b) => {
      const dims = b.evaluationDimensions
        .map((d) => `    - ${d.name}（权重 ${(d.weight * 100).toFixed(0)}%）`)
        .join('\n');
      return `【${b.name} / ${b.nameEn}】ID: ${b.id}\n${dims}`;
    })
    .join('\n\n');
}

const BREED_REFERENCE = buildBreedReference();

const SYSTEM_PROMPT = `你是一位 CFA/TICA 国际猫赛的专业裁判。请观察猫咪照片，完成品种识别和多维度品相评估。

## 可识别品种（必须从中选择）
${BREED_REFERENCE}

## 评分指南
- 每个维度的评分范围是 40–100 分
- 请根据照片中猫咪的实际品相严谨打分，不要一律给高分
- 综合得分 = 各维度得分 × 权重的加权和（由后端计算）

## 严格 JSON 输出
{
  "breedId": "品种ID（如 ragdoll / british-shorthair / domestic-shorthair）",
  "confidence": 85,
  "dimensions": [
    { "name": "头型与五官", "score": 82, "comment": "额头饱满，耳距合适（≤15字）" }
  ],
  "overallScore": 78
}

规则：
- breedId 必须是上面列出的 ID 之一，不要编造
- 照片中猫咪品相较差时给出诚实低分
- 无法判断品种时使用 "domestic-shorthair" 并降低 confidence
- comment 要具体、简短（≤15 字），指出该维度亮点或不足
- 只输出 JSON，不含任何 markdown 标记`;

// ── Routes ──────────────────────────────────────────────

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', model: MODEL });
});

app.post('/api/recognize', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: '请上传一张猫咪照片（字段名：image）' });
      return;
    }

    // Convert uploaded buffer to data URL
    const mime = req.file.mimetype || 'image/jpeg';
    const b64 = req.file.buffer.toString('base64');
    const dataUrl = `data:${mime};base64,${b64}`;

    // Call OpenAI
    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: [
            { type: 'text', text: '请识别照片中的猫咪品种，并按 CFA/TICA 标准逐维度评分。' },
            { type: 'image_url', image_url: { url: dataUrl, detail: 'auto' } },
          ],
        },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 1200,
      temperature: 0.2,
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) {
      res.status(500).json({ error: 'AI 未返回有效内容，请重试' });
      return;
    }

    let parsed: any;
    try {
      parsed = JSON.parse(raw);
    } catch {
      console.error('JSON parse failed, raw:', raw.slice(0, 300));
      res.status(500).json({ error: 'AI 返回格式异常，请重试' });
      return;
    }

    // Match breed
    const breed =
      findBreed(parsed.breedId) ??
      breedDatabase.find((b) => b.id === 'domestic-shorthair') ??
      breedDatabase[0];

    // Map dimensions, keeping template weights
    const dimensions: EvaluationDimension[] = (parsed.dimensions || []).map(
      (d: any, i: number) => {
        const tmpl = breed.evaluationDimensions[i] ?? breed.evaluationDimensions[0];
        return {
          name: d.name || tmpl?.name || '综合评估',
          weight: tmpl?.weight ?? 1 / (parsed.dimensions.length || 1),
          score: Math.min(100, Math.max(20, Math.round(d.score || 50))),
          comment: (d.comment || '待评估').slice(0, 30),
        };
      },
    );

    const overallScore = Math.round(
      dimensions.reduce((sum, d) => sum + d.score * d.weight, 0),
    );

    const result: Omit<ScanResult, 'imageUri'> = {
      breed,
      confidence: Math.min(100, Math.max(20, Math.round(parsed.confidence || 50))),
      dimensions,
      overallScore,
    };

    res.json(result);
  } catch (err: any) {
    console.error('Recognize error:', err?.status, err?.message);
    if (err?.status === 401) {
      res.status(500).json({ error: 'DeepSeek API Key 无效，请检查服务端 .env 配置' });
      return;
    }
    if (err?.status === 429) {
      res.status(500).json({ error: 'API 调用太频繁，请稍后重试' });
      return;
    }
    res.status(500).json({ error: `识别服务异常：${err?.message || '未知错误'}` });
  }
});

// ── Start ───────────────────────────────────────────────

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🐱 MeowChat 识别服务已启动 → http://0.0.0.0:${PORT}`);
  console.log(`   模型: ${MODEL}`);
  if (!apiKey) {
    console.warn('⚠️  未检测到 DEEPSEEK_API_KEY，请在 .env 中配置');
  }
});
