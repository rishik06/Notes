/**
 * extractTasks — Claude API task extraction with regex fallback
 * Parses a voice transcript into structured task objects.
 */

const CLAUDE_API_KEY = import.meta.env.VITE_CLAUDE_API_KEY;

const EXTRACTION_PROMPT = `Extract all tasks/to-dos from this voice transcript. Return ONLY a valid JSON array, no other text.
Each task: { "title": string, "priority": "high"|"medium"|"low", "category": "Work"|"Personal"|"Health"|"Errands"|"Family", "due": string|null }
Be smart about priority (urgent/ASAP = high, normal = medium, someday = low).
Infer category from context. For due, extract time references like "today", "tomorrow", "Friday", "5pm", etc.
Transcript: `;

export async function extractTasks(transcript) {
  if (!transcript?.trim()) return [];

  // Try Claude API if key is available
  if (CLAUDE_API_KEY) {
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': CLAUDE_API_KEY,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5',
          max_tokens: 1024,
          messages: [{ role: 'user', content: EXTRACTION_PROMPT + transcript }],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data.content?.[0]?.text || '';
        const match = text.match(/\[[\s\S]*\]/);
        if (match) {
          const tasks = JSON.parse(match[0]);
          if (Array.isArray(tasks) && tasks.length > 0) return tasks;
        }
      }
    } catch (e) {
      console.warn('Claude API failed, using fallback:', e);
    }
  }

  // Regex fallback — split by sentence-like patterns and create tasks
  return fallbackExtract(transcript);
}

function fallbackExtract(transcript) {
  const sentences = transcript
    .split(/[.!?]|(?:,\s+(?:and|also|then)\s+)/)
    .map(s => s.trim())
    .filter(s => s.length > 4);

  const taskKeywords = /\b(remind|remember|need to|have to|must|should|call|buy|send|email|schedule|book|finish|complete|review|check|update|write|prepare|pick up|drop off|pay|fix|clean|order)\b/i;
  const highPriorityWords = /\b(urgent|asap|immediately|critical|important|deadline|today|tonight)\b/i;
  const lowPriorityWords = /\b(someday|maybe|eventually|whenever|low priority)\b/i;
  const dueWords = /\b(today|tonight|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|next week|\d{1,2}(am|pm)|\d{1,2}:\d{2})\b/i;

  const categoryMap = [
    { pattern: /\b(call|doctor|gym|health|medicine|appointment)\b/i, category: 'Health' },
    { pattern: /\b(mom|dad|family|kids|wife|husband|parents)\b/i, category: 'Family' },
    { pattern: /\b(meeting|report|email|project|client|deadline|office|work|team|boss)\b/i, category: 'Work' },
    { pattern: /\b(buy|grocery|store|shop|pick up|errand)\b/i, category: 'Errands' },
  ];

  return sentences
    .filter(s => taskKeywords.test(s))
    .slice(0, 5)
    .map(s => {
      let priority = 'medium';
      if (highPriorityWords.test(s)) priority = 'high';
      if (lowPriorityWords.test(s)) priority = 'low';

      let category = 'Personal';
      for (const { pattern, category: cat } of categoryMap) {
        if (pattern.test(s)) { category = cat; break; }
      }

      const dueMatch = s.match(dueWords);
      const due = dueMatch ? dueMatch[0].charAt(0).toUpperCase() + dueMatch[0].slice(1) : null;

      // Capitalise first letter, trim filler words
      const title = s.replace(/^(okay,?\s+|so,?\s+|uh,?\s+|um,?\s+|i need to |i have to |remind me to )/i, '')
        .replace(/\s+/g, ' ').trim();
      const cleaned = title.charAt(0).toUpperCase() + title.slice(1);

      return { title: cleaned, priority, category, due };
    });
}
