const express = require('express');
const cors = require('cors');
const PORT = Number(process.env.PORT || 19912);
const UPSTREAM = 'https://opencode.ai/zen/v1';

const app = express();
app.use(cors());
app.use(express.json({ limit: '25mb' }));

function cleanHeaders(req) {
  return {
    'content-type': 'application/json',
    'accept': req.headers.accept || 'application/json',
    'x-opencode-client': 'desktop'
  };
}

app.get('/health', (req, res) => {
  res.json({ ok: true, upstream: UPSTREAM });
});

app.get('/v1/models', async (req, res) => {
  try {
    const r = await fetch(UPSTREAM + '/models', { headers: { 'x-opencode-client': 'desktop' } });
    const text = await r.text();
    res.status(r.status).type(r.headers.get('content-type') || 'application/json').send(text);
  } catch (err) {
    res.status(502).json({ error: { message: err.message } });
  }
});

app.post('/v1/chat/completions', async (req, res) => {
  try {
    const body = { ...req.body };
    const r = await fetch(UPSTREAM + '/chat/completions', {
      method: 'POST',
      headers: cleanHeaders(req),
      body: JSON.stringify(body)
    });
    res.status(r.status);
    const ct = r.headers.get('content-type') || 'application/json';
    res.type(ct);
    if (body.stream || ct.includes('text/event-stream')) {
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');
      if (r.body) {
        const reader = r.body.getReader();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(Buffer.from(value));
        }
      }
      res.end();
      return;
    }
    const text = await r.text();
    res.send(text);
  } catch (err) {
    res.status(502).json({ error: { message: err.message } });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: { message: 'Not found' } });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log('opencode-free-proxy on http://127.0.0.1:' + PORT + '/v1');
});
