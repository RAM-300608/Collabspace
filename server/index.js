
import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_ORIGIN || '*' }
});

app.use(cors());
app.use(express.json({ limit: '1mb' }));

const rooms = new Map();

const roomState = (id) => {
  if (!rooms.has(id)) {
    rooms.set(id, {
      strokes: [],
      code: '// Start collaborating here\nconsole.log("Hello, CollabSpace!");',
      language: 'javascript',
      messages: [],
      users: new Map()
    });
  }
  return rooms.get(id);
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'CollabSpace server' });
});

// Judge0 code execution
app.post('/api/execute', async (req, res) => {
  const base = process.env.JUDGE0_URL;

  if (!base) {
    return res.status(503).json({
      error: 'Judge0 URL is not configured.'
    });
  }

  const { source_code, language_id, stdin = '' } = req.body || {};

  if (
    typeof source_code !== 'string' ||
    !Number.isInteger(language_id) ||
    typeof stdin !== 'string'
  ) {
    return res.status(400).json({
      error: 'Invalid source_code, language_id or stdin.'
    });
  }

  const headers = { 'Content-Type': 'application/json' };

  if (process.env.JUDGE0_AUTH_TOKEN) {
    headers['X-Auth-Token'] = process.env.JUDGE0_AUTH_TOKEN;
  }

  try {
    const submit = await fetch(
      `${base.replace(/\/$/, '')}/submissions?base64_encoded=false&wait=false`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({ source_code, language_id, stdin })
      }
    );

    const submission = await submit.json();

    if (!submit.ok || !submission.token) {
      return res.status(submit.status || 502).json(submission);
    }

    // Check execution status until it finishes.
    const token = submission.token;
    let result = null;

    for (let attempt = 0; attempt < 15; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const check = await fetch(
        `${base.replace(/\/$/, '')}/submissions/${token}?base64_encoded=false`,
        { headers }
      );

      result = await check.json();

      if (!check.ok) {
        return res.status(check.status).json(result);
      }

      // Status 1 = In Queue; 2 = Processing.
      if (result.status && result.status.id > 2) {
        return res.json(result);
      }
    }

    return res.json({
      ...result,
      message: 'Execution is taking longer than expected. Please try again.'
    });

  } catch (error) {
    console.error('Judge0 connection error:', error);

    return res.status(502).json({
      error: 'Could not connect to Judge0.',
      detail: error.message
    });
  }
});

// Room collaboration
io.on('connection', (socket) => {
  socket.on('room:join', ({ roomId, name }) => {
    if (!roomId) return;

    const room = roomState(roomId);
    socket.join(roomId);
    socket.data.roomId = roomId;
    socket.data.name = (name || 'Guest').slice(0, 24);

    room.users.set(socket.id, {
      id: socket.id,
      name: socket.data.name
    });

    socket.emit('room:state', {
      strokes: room.strokes,
      code: room.code,
      language: room.language,
      messages: room.messages.slice(-40)
    });

    io.to(roomId).emit('room:users', [...room.users.values()]);

    socket.to(roomId).emit('chat:system', {
      id: Date.now(),
      text: `${socket.data.name} joined the room`
    });
  });

  socket.on('board:stroke', (stroke) => {
    const id = socket.data.roomId;
    if (!id) return;

    const room = roomState(id);
    room.strokes.push(stroke);
    socket.to(id).emit('board:stroke', stroke);
  });

  socket.on('board:clear', () => {
    const id = socket.data.roomId;
    if (!id) return;

    roomState(id).strokes = [];
    io.to(id).emit('board:clear');
  });

  socket.on('code:update', ({ code, language }) => {
    const id = socket.data.roomId;
    if (!id) return;

    const room = roomState(id);
    room.code = code;
    room.language = language;

    socket.to(id).emit('code:update', { code, language });
  });

  socket.on('chat:message', (text) => {
    const id = socket.data.roomId;
    if (!id || typeof text !== 'string' || !text.trim()) return;

    const message = {
      id: Date.now() + Math.random(),
      name: socket.data.name || 'Guest',
      text: text.trim().slice(0, 500),
      time: new Date().toISOString()
    };

    const room = roomState(id);
    room.messages.push(message);
    room.messages = room.messages.slice(-100);

    io.to(id).emit('chat:message', message);
  });

  socket.on('disconnect', () => {
    const id = socket.data.roomId;
    if (!id) return;

    const room = roomState(id);
    room.users.delete(socket.id);

    io.to(id).emit('room:users', [...room.users.values()]);
  });
});

const port = Number(process.env.PORT || 4000);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '../dist');

app.use(express.static(distPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();

  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next(err);
  });
});

server.listen(port, () => {
  console.log(`CollabSpace server running at http://localhost:${port}`);
});
