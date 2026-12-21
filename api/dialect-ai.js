/**
 * Vercel Serverless Function（Node.js CommonJS）
 * エンドポイント: /api/dialect-ai
 * ------------------------------------------------------------
 * Google Gemini API（無料枠・Google AI Studio）を安全に呼び出すためのプロキシです。
 * Vercel の環境変数 `GEMINI_API_KEY` に無料キーを設定すると自動で有効になります。
 * 外部パッケージ（npm install）不要で動作します。
 */

const ALLOWED_ACTIONS = new Set(["translate", "detect", "analyze"]);
const MAX_TEXT_LENGTH = 500;

function getFreeModelCandidates() {
  const list = [
    process.env.GEMINI_MODEL,
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
  ];
  return Array.from(new Set(list.map((m) => String(m || "").trim()).filter(Boolean)));
}

function extractCandidateText(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return "";
  const primary = parts
    .filter((p) => p && !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("")
    .trim();
  if (primary) return primary;
  return parts
    .filter((p) => p && typeof p.text === "string")
    .map((p) => p.text)
    .join("")
    .trim();
}

function stripJsonCodeFence(rawText) {
  let cleaned = String(rawText || "").trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  }
  return cleaned;
}

function parseJsonResponseSafely(rawText) {
  const cleaned = stripJsonCodeFence(rawText);
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("AIの応答をJSONとして読み取れませんでした。");
  }
}

function buildPrompts(action, payload) {
  const text = String(payload.text || "").trim();
  const sourceLabel = String(payload.sourceLabel || "不明（自動判定）").trim();
  const targetLabel = String(payload.targetLabel || "標準語（共通語）").trim();
  const targetSubArea = String(payload.targetSubArea || "").trim();
  const targetSubAreas = Array.isArray(payload.targetSubAreas)
    ? payload.targetSubAreas.slice(0, 6)
    : [];
  const intensity = payload.intensity === "strong" ? "strong" : "natural";
  const hints = Array.isArray(payload.hints) ? payload.hints.slice(0, 8) : [];

  if (action === "translate") {
    const isAutoSource =
      Boolean(payload.sourceAuto) || sourceLabel.includes("自動判定");
    const strengthNote =
      intensity === "strong"
        ? "語彙・語尾・音変化を濃いめに表現（意味が読める範囲）。"
        : "会話として自然な範囲で対象地域の語彙・語尾へ変換。";

    const subAreaLine =
      targetSubArea && targetSubArea !== "all"
        ? `県内地区「${targetSubArea}」の特徴を意識。`
        : "";

    const subCompareListLine =
      targetSubAreas.length >= 2
        ? `また同県内の各地区（${targetSubAreas
            .map((s) => `${s.name}:${String(s.note || "").slice(0, 45)}`)
            .join(" / ")}）での言い回しの違いも subAreaComparisons に全地区分出力すること。`
        : "";

    const subCompareJsonLine =
      targetSubAreas.length >= 2
        ? '  "subAreaComparisons": [{"subArea":"上記の地区名","outputText":"その地区での自然な変換文","point":"違いの一言(25字以内)"}],'
        : "";

    const hintsLine =
      hints.length > 0 ? `語彙ヒント: ${hints.join(" / ")}` : "";

    if (isAutoSource) {
      return {
        systemInstruction:
          "日本各地の方言（47都道府県・県内地区・琉球諸語）と標準語に精通した方言翻訳家。入力文の地域を自動判別しつつ指定地域へ自然に変換し、指定JSONのみを返すこと。",
        userPrompt: [
          `入力元: 自動判定（標準語またはいずれかの地域方言）`,
          `変換先: ${targetLabel}`,
          subAreaLine,
          subCompareListLine,
          strengthNote,
          hintsLine,
          `文章: ${text}`,
          "JSONのみ出力:",
          "{",
          '  "outputText": "変換後の自然な文章",',
          '  "intermediateStandard": "標準語での意味",',
          '  "detectedSourcePrefecture": "標準語 または 都道府県名",',
          '  "detectedSourceSubArea": "特定できる場合のみ地区名、なければ空文字",',
          '  "detectedSourceRegionId": "hokkaido|tohoku|kanto|hokuriku|tokai_tosan|kansai|chugoku|shikoku|kyushu|ryukyu",',
          '  "detectedConfidence": "高|中|低",',
          '  "detectedReason": "判定根拠（1文）",',
          '  "changes": [{"from":"元の表現","to":"変換後","label":"説明"}],',
          subCompareJsonLine,
          '  "explanation": "1文の短い解説"',
          "}",
        ]
          .filter(Boolean)
          .join("\n"),
      };
    }

    return {
      systemInstruction:
        "日本各地の方言（47都道府県・県内地区・琉球諸語）に精通した方言翻訳家。意味・敬語度・句読点を保ち指定地域へ自然に変換し、指定JSONのみを返すこと。",
      userPrompt: [
        `入力元: ${sourceLabel}`,
        `変換先: ${targetLabel}`,
        subAreaLine,
        subCompareListLine,
        strengthNote,
        hintsLine,
        `文章: ${text}`,
        "JSONのみ出力:",
        "{",
        '  "outputText": "変換後の自然な文章",',
        '  "intermediateStandard": "標準語での意味",',
        '  "changes": [{"from":"元の表現","to":"変換後","label":"説明"}],',
        subCompareJsonLine,
        '  "explanation": "1文の短い解説"',
        "}",
      ]
        .filter(Boolean)
        .join("\n"),
    };
  }

  if (action === "detect") {
    return {
      systemInstruction: [
        "あなたは日本語方言の識別・言語地理学の専門家です。",
        "入力された日本語の文章・フレーズが、共通語（標準語）か、日本の47都道府県・どの地域の方言かを語彙・文法・語尾・音韻から正確に判定してください。",
        "方言特有の語彙や語尾が見当たらない一般的な標準語の文章であれば、無理に地方へ当てはめず isStandard を true にし、detectedPrefecture は \"標準語\" としてください。",
        "必ず指定されたJSON形式のみを返してください。",
      ].join("\n"),
      userPrompt: [
        `判定対象の文章: ${text}`,
        "",
        "次のJSONオブジェクトのみを返してください:",
        "{",
        '  "isStandard": false,',
        '  "detectedPrefecture": "標準語 または 都道府県名（例: 青森県, 大阪府, 福岡県）",',
        '  "detectedSubArea": "特定できる場合は県内地区名（例: 津軽地区, 博多地区）、不明なら空文字",',
        '  "regionId": "hokkaido | tohoku | kanto | hokuriku | tokai_tosan | kansai | chugoku | shikoku | kyushu | ryukyu のいずれか",',
        '  "confidence": "高 / 中 / 低",',
        '  "reason": "なぜその地域・標準語と判断したかの分かりやすい説明（1〜2文）",',
        '  "clues": ["手がかりになった語彙や語尾1", "手がかり2"]',
        "}",
      ].join("\n"),
    };
  }

  // action === "analyze"
  return {
    systemInstruction: [
      "あなたは日本語方言の専門家です。ユーザーが調べたい方言・フレーズについて、文脈や音韻変化・類語も踏まえて分かりやすく解説してください。",
      "必ず指定されたJSON形式のみを返してください。",
    ].join("\n"),
    userPrompt: [
      `調べたい言葉・文章: ${text}`,
      "",
      "次のJSONオブジェクトのみを返してください:",
      "{",
      '  "standardTranslation": "標準語での意味・訳",',
      '  "regionId": "hokkaido | tohoku | kanto | hokuriku | tokai_tosan | kansai | chugoku | shikoku | kyushu | ryukyu のいずれか",',
      '  "prefecture": "主に使われる都道府県名（特定しにくい場合は代表県1つまたは空文字）",',
      '  "subArea": "特徴的な県内地区名（該当がある場合のみ、無ければ空文字）",',
      '  "confidence": "高 / 中 / 低",',
      '  "explanation": "語源・ニュアンス・似た方言との違いなど分かりやすい解説（2〜3文）"',
      "}",
    ].join("\n"),
  };
}

async function readRequestBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
    return req.body.trim() ? JSON.parse(req.body) : {};
  }
  if (typeof req.on !== "function") {
    return {};
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

async function callGeminiWithFallback(
  apiKey,
  systemInstruction,
  userPrompt,
  maxOutputTokens = 450
) {
  const models = getFreeModelCandidates();
  let lastStatus = 502;
  let lastMessage = "Gemini API の呼び出しに失敗しました。";
  const attemptErrors = [];

  for (const model of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const generationConfig = {
      responseMimeType: "application/json",
      maxOutputTokens,
    };
    if (model.startsWith("gemini-3")) {
      generationConfig.thinkingConfig = { thinkingLevel: "MINIMAL" };
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig,
      }),
    });

    if (!response.ok) {
      lastStatus = response.status;
      let errDetail = "";
      try {
        const errJson = await response.json();
        errDetail = errJson?.error?.message || "";
      } catch {
        errDetail = await response.text().catch(() => "");
      }
      lastMessage = errDetail || `HTTP ${response.status}`;
      attemptErrors.push(`[${model}] ${lastMessage}`);

      if ([404, 429, 503].includes(response.status)) {
        continue;
      }
      const err = new Error(lastMessage);
      err.statusCode = response.status;
      throw err;
    }

    const data = await response.json();
    const rawText = extractCandidateText(data);
    if (!rawText) {
      lastStatus = 502;
      lastMessage = "AIから有効なテキスト応答が得られませんでした。";
      attemptErrors.push(`[${model}] ${lastMessage}`);
      continue;
    }

    const parsed = parseJsonResponseSafely(rawText);
    return { parsed, modelUsed: model };
  }

  const fallbackErr = new Error(attemptErrors.join(" / ") || lastMessage);
  fallbackErr.statusCode = lastStatus;
  throw fallbackErr;
}

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "GET") {
    const configured = Boolean(String(process.env.GEMINI_API_KEY || "").trim());
    return res.status(200).json({
      configured,
      provider: "gemini-free-tier",
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = String(process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) {
    return res.status(503).json({
      error: "サーバー側の GEMINI_API_KEY が未設定です。",
      configured: false,
    });
  }

  let body;
  try {
    body = await readRequestBody(req);
  } catch {
    return res.status(400).json({ error: "リクエストJSONの形式が正しくありません。" });
  }

  const action = String(body?.action || "").trim();
  const text = String(body?.text || "").trim();

  if (!ALLOWED_ACTIONS.has(action)) {
    return res.status(400).json({ error: "無効な action が指定されました。" });
  }
  if (!text) {
    return res.status(400).json({ error: "入力テキストが空です。" });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return res.status(400).json({
      error: `入力テキストは ${MAX_TEXT_LENGTH} 文字以内にしてください。`,
    });
  }

  try {
    const { systemInstruction, userPrompt } = buildPrompts(action, body);
    const hasSubCompare =
      action === "translate" &&
      Array.isArray(body?.targetSubAreas) &&
      body.targetSubAreas.length >= 2;
    const { parsed, modelUsed } = await callGeminiWithFallback(
      apiKey,
      systemInstruction,
      userPrompt,
      hasSubCompare ? 760 : 450
    );
    return res.status(200).json({
      ...parsed,
      modelUsed,
      provider: "gemini-free-tier",
    });
  } catch (err) {
    const status =
      err?.statusCode && err.statusCode >= 400 && err.statusCode < 600
        ? err.statusCode
        : 502;
    return res.status(status).json({
      error: err?.message || "Gemini API 呼び出し中にエラーが発生しました。",
    });
  }
};
