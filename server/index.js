const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const scheduledTasks = [];
const commandHistory = [];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AI Agent Server is running' });
});

app.post('/api/command', async (req, res) => {
  const { command } = req.body;
  if (!command) return res.status(400).json({ error: 'Command required' });

  const entry = {
    id: Date.now(),
    command,
    timestamp: new Date().toISOString(),
    status: 'processing',
    result: null
  };
  commandHistory.unshift(entry);

  const result = await processCommand(command);
  entry.status = 'completed';
  entry.result = result;

  res.json({ success: true, result, id: entry.id });
});

app.get('/api/commands/history', (req, res) => {
  res.json(commandHistory.slice(0, 20));
});

app.post('/api/schedule', (req, res) => {
  const { platform, content, scheduledTime, taskType } = req.body;
  const task = {
    id: Date.now(),
    platform,
    content,
    scheduledTime,
    taskType,
    status: 'scheduled',
    createdAt: new Date().toISOString()
  };
  scheduledTasks.push(task);
  res.json({ success: true, task });
});

app.get('/api/schedule', (req, res) => {
  res.json(scheduledTasks);
});

app.delete('/api/schedule/:id', (req, res) => {
  const idx = scheduledTasks.findIndex(t => t.id == req.params.id);
  if (idx !== -1) scheduledTasks.splice(idx, 1);
  res.json({ success: true });
});

app.post('/api/research', async (req, res) => {
  const { query } = req.body;
  if (!query) return res.status(400).json({ error: 'Query required' });

  res.json({
    success: true,
    query,
    summary: `Research results for "${query}" — Connect your AI API key to get real AI-powered research results. Currently showing placeholder. Add NVIDIA or OpenAI key in Settings.`,
    sources: [
      { title: 'Google Search', url: `https://www.google.com/search?q=${encodeURIComponent(query)}` },
      { title: 'YouTube Search', url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}` },
      { title: 'Wikipedia', url: `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(query)}` }
    ]
  });
});

async function processCommand(command) {
  const lower = command.toLowerCase();

  if (lower.includes('youtube') && lower.includes('post')) {
    return { action: 'youtube_post', message: 'YouTube post scheduled. Connect YouTube API in Settings to activate.', status: 'needs_setup' };
  }
  if (lower.includes('instagram') || lower.includes('insta')) {
    return { action: 'instagram_post', message: 'Instagram post queued. Connect Instagram API in Settings to activate.', status: 'needs_setup' };
  }
  if (lower.includes('email')) {
    return { action: 'email', message: 'Email action queued. Connect Gmail API in Settings to activate.', status: 'needs_setup' };
  }
  if (lower.includes('video') || lower.includes('heygen')) {
    return { action: 'video_create', message: 'AI Video creation queued. Connect HeyGen API in Settings to activate.', status: 'needs_setup' };
  }
  if (lower.includes('research') || lower.includes('search')) {
    return { action: 'research', message: 'Research task initiated. Connect AI API in Settings for smart results.', status: 'needs_setup' };
  }
  if (lower.includes('deploy') || lower.includes('replit')) {
    return { action: 'deploy', message: 'Deployment task queued. Connect Replit API in Settings to activate.', status: 'needs_setup' };
  }
  if (lower.includes('ads') || lower.includes('ad ')) {
    return { action: 'ads', message: 'Ad campaign queued. Connect Google/Meta Ads API in Settings to activate.', status: 'needs_setup' };
  }

  return { action: 'general', message: `Command received: "${command}". AI will process this once API keys are connected in Settings.`, status: 'needs_setup' };
}

const PORT = 3001;
app.listen(PORT, 'localhost', () => {
  console.log(`AI Agent Server running on port ${PORT}`);
});
