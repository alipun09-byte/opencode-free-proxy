# OpenCode Free Proxy 🤖

> **Reverse proxy for OpenCode Free AI models** — 6 free models via localhost:19912

---

## 📋 What is this?

OpenCode Free Proxy is a simple Node.js reverse proxy that forwards requests to OpenCode's free AI models endpoint. It runs on `localhost:19912` and provides OpenAI-compatible API.

### Free Models Available

| Model | Description |
|-------|-------------|
| `deepseek-v4-flash-free` | Fast DeepSeek model |
| `mimo-v2.5-free` | Xiaomi Mimo reasoning model |
| `qwen3.6-plus-free` | Qwen model |
| `minimax-m3-free` | MiniMax model |
| `nemotron-3-ultra-free` | NVIDIA Nemotron |
| `north-mini-code-free` | Code-focused model |

---

## 🚀 Installation

```bash
cd ~/opencode-free-proxy
npm install
```

## 🚀 Running

```bash
# Start the proxy
node index.js

# Or with PM2 (recommended for production)
pm2 start index.js --name opencode-free-proxy
pm2 save
```

The proxy runs on `http://localhost:19912/v1`

---

## 📡 API Usage

### List Models
```bash
curl http://localhost:19912/v1/models
```

### Chat Completion (OpenAI-compatible)
```bash
curl http://localhost:19912/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-v4-flash-free",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

### With Python
```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:19912/v1",
    api_key="sk-dummy"  # any key works
)

response = client.chat.completions.create(
    model="deepseek-v4-flash-free",
    messages=[{"role": "user", "content": "Hello!"}]
)

print(response.choices[0].message.content)
```

---

## 🔧 Configuration

### Environment Variables
```bash
PORT=19912
OPENCODE_API_KEY=your-opencode-key  # optional, defaults to public endpoint
```

### Hermes Config
Add to `~/.hermes/config.yaml`:

```yaml
providers:
  opencode_free:
    provider: openai
    api_key: sk-dummy
    base_url: http://127.0.0.1:19912/v1
    models: '["deepseek-v4-flash-free","mimo-v2.5-free","minimax-m3-free","nemotron-3-ultra-free"]'
```

---

## 📊 Architecture

```
User Request → localhost:19912/v1 → OpenCode API (opencode.ai/zen/v1)
                                      ↓
                              Response returned to user
```

---

## ⚠️ Limitations

- Rate limits apply (per OpenCode's free tier)
- Models may change without notice
- Not for production use — development/testing only

---

## 📝 License

MIT License
