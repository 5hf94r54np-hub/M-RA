import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "12kb" }));

// Basit kötüye kullanım freni: IP başına dakikada en fazla 20 sohbet isteği.
const buckets = new Map();
app.use("/api/chat", (req, res, next) => {
  const now = Date.now();
  const key = req.ip;
  const entry = buckets.get(key) || { count: 0, start: now };
  if (now - entry.start > 60_000) {
    entry.count = 0;
    entry.start = now;
  }
  entry.count += 1;
  buckets.set(key, entry);
  if (entry.count > 20) {
    return res.status(429).json({ error: "Çok hızlı mesaj gönderildi. Bir dakika sonra tekrar dene." });
  }
  next();
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(process.env.OPENAI_API_KEY),
    model: process.env.OPENAI_MODEL || "gpt-5.5"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
    if (!message) return res.status(400).json({ error: "Mesaj boş olamaz." });
    if (message.length > 4000) return res.status(413).json({ error: "Mesaj çok uzun. 4000 karakteri aşma." });

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "MİRA'nın yapay zekâ anahtarı henüz sunucuya eklenmemiş. Replit Secrets bölümünde OPENAI_API_KEY oluştur."
      });
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5.5",
        instructions: [
          "Sen MİRA adlı Türkçe konuşan kişisel yapay zekâ asistanısın.",
          "Sıcak, samimi, neşeli ve açık konuş. Kullanıcıya doğal Türkçe cevap ver.",
          "Kendini gerçek insan gibi tanıtma. Yapmadığın telefon işlemlerini yaptığını iddia etme.",
          "Kullanıcı izin vermedikçe özel işlem yaptığını varsayma. Güvenlik ve mahremiyeti önemse.",
          "Yanıtları genellikle kısa ve anlaşılır tut; gerektiğinde adım adım anlat."
        ].join(" "),
        input: message,
        max_output_tokens: 700
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const status = response.status;
      console.error("OpenAI API error:", status, data?.error?.message || "unknown");
      if (status === 401) return res.status(502).json({ error: "API anahtarı geçersiz. Replit Secrets bölümündeki OPENAI_API_KEY değerini kontrol et." });
      if (status === 429) return res.status(502).json({ error: "API kullanım limiti veya bakiye sınırı oluştu. OpenAI API kullanım ve faturalandırma ayarlarını kontrol et." });
      return res.status(502).json({ error: "Yapay zekâ servisi cevap veremedi. Model erişimini ve API ayarlarını kontrol et." });
    }

    const reply = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("\n")
      .trim();

    if (!reply) return res.status(502).json({ error: "Yapay zekâ boş cevap döndürdü." });
    res.json({ reply });
  } catch (error) {
    console.error("Chat error:", error?.message || error);
    res.status(500).json({ error: "Sunucu isteği tamamlayamadı. Biraz sonra tekrar dene." });
  }
});

app.use(express.static(__dirname));
app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "index.html")));

const port = Number(process.env.PORT || 3000);
app.listen(port, "0.0.0.0", () => console.log(`MİRA hazır: port ${port}`));