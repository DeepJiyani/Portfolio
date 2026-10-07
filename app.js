// PROJECT DATA
const pData = {
  notekar: {
    title: 'NoteKar',
    cat: 'CONVERSATIONAL COMMERCE / ERP',
    image: 'assets/proj-notekar.jpg',
    desc: 'NoteKar is an AI-powered WhatsApp bookkeeping and enterprise automation system that turns natural-language text, voice, and image-based inputs into structured business operations. It connects conversational input with backend workflows and ERP data.',
    flow: [
      'WhatsApp text / voice / image',
      'FastAPI backend',
      'Input processing / OCR',
      'Local Qwen LLM',
      'Structured intent & data',
      'Frappe / ERPNext',
      'Business operation / response'
    ],
    specs: [
      'Conversational workflows for bookkeeping, customer, inventory, reminder, and other business operations.',
      'Local Qwen-based LLM processing for intent recognition, conversational context, and structured outputs.',
      'OCR-based content extraction from images, allowing relevant information from image inputs to be extracted and incorporated into the workflow.',
      'Backend integration with Frappe / ERPNext, with Redis supporting conversational state and MariaDB supporting persistent ERP data.'
    ],
    tags: [
      'Python',
      'FastAPI',
      'Local Qwen Model / Local LLM',
      'Frappe / ERPNext',
      'Flutter',
      'MariaDB',
      'Redis',
      'WhatsApp API',
      'OCR / Image Content Extraction'
    ],
    hasDemo: false,
    selected: true
  },
  mes: {
    title: 'Textile MES (Manufacturing Execution System)',
    cat: 'MANUFACTURING / FULL-STACK',
    image: 'assets/proj-mes.jpg',
    desc: 'Textile MES is a multi-platform Manufacturing Execution System built for textile wet processing. It connects operational workflows across inwarding, lab trials, recipes, production planning, machine execution, and outward dispatch.',
    flow: [
      'Web / Mobile interfaces',
      'API layer',
      'Production workflows',
      'Database / operational data',
      'Planning, tracking, and traceability'
    ],
    specs: [
      'Supports textile wet-processing workflows from inwarding and lab trials through production planning, machine execution, and outward dispatch.',
      'Connects web and mobile interfaces with backend services through APIs.',
      'Implements role-based workflows for different operational users.',
      'Supports live planning, production tracking, and traceability across the manufacturing workflow.'
    ],
    tags: [
      'Next.js',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Drizzle ORM',
      'Redis',
      'Flutter'
    ],
    hasDemo: false,
    selected: true
  },
  virtu: {
    title: 'VirtuLinked AI',
    cat: 'LOCAL LLM / AUTOMATION',
    image: 'assets/proj-virtulinked.jpg',
    desc: 'VirtuLinked AI is a desktop outreach platform for prospect management and personalized B2B outreach, using local language models to assist with context-aware message drafting and browser-based workflows.',
    flow: [
      'Prospect data',
      'Context preparation',
      'Local LLM via Ollama',
      'Personalized message generation',
      'Browser automation',
      'Persistent lead workflow'
    ],
    specs: [
      'Electron desktop application for prospect management and outreach workflows.',
      'Mixtral is integrated through Ollama for context-aware message drafting.',
      'Puppeteer supports browser automation for outreach workflows.',
      'Persistent lead data and IPC-based background workers support the desktop application\'s workflow.'
    ],
    tags: [
      'Electron',
      'React',
      'Node.js',
      'TypeScript',
      'Ollama',
      'Mixtral',
      'Puppeteer',
      'SQLite'
    ],
    hasDemo: false,
    selected: true
  },
  cropper: {
    title: 'Smart AI Image Cropper',
    cat: 'COMPUTER VISION / YOLO',
    image: 'assets/proj-cropper.jpg',
    desc: 'Smart AI Image Cropper is a subject-aware batch image processing tool that uses object detection to identify important visual subjects and generate intelligent crops for different image formats.',
    flow: [
      'Input images',
      'YOLOv8 detection',
      'Subject / bounding-box identification',
      'Crop calculation',
      'OpenCV processing',
      'Batch output'
    ],
    specs: [
      'YOLOv8-based object detection identifies the important subject within an image.',
      'OpenCV is used for image processing and orientation correction.',
      'Intelligent crop calculation preserves the relevant subject across different image aspect ratios.',
      'A multithreaded desktop interface supports high-resolution batch processing without blocking user interaction.'
    ],
    tags: [
      'Python',
      'YOLOv8',
      'PyTorch',
      'OpenCV',
      'CustomTkinter'
    ],
    hasDemo: true,
    selected: true
  },
  edi: {
    title: 'EDI & Migration Chatbot',
    cat: 'ENTERPRISE AI / DATA MIGRATION',
    image: 'assets/proj-edi.jpg',
    desc: 'EDI & Migration Chatbot is an assistant designed to help process structured EDI documents, interpret schemas, and guide data transformation and validation for migration workflows.',
    flow: [
      'EDI / migration input',
      'Document / data interpretation',
      'Structured transformation / validation',
      'Migration-oriented output or guidance'
    ],
    specs: [
      'Assists with interpreting structured EDI documents and transaction definitions.',
      'Supports schema mapping and data transformation workflows for migration tasks.',
      'Provides validation checks against structured document schemas and data formats.',
      'Delivers conversational guidance to help engineers navigate document specifications and migration requirements.'
    ],
    tags: [
      'Python',
      'EDI Standards',
      'Schema Mapping',
      'Data Validation'
    ],
    hasDemo: false,
    selected: false
  },
  helmet: {
    title: 'Alcohol-Sensing Helmet',
    cat: 'IOT / EMBEDDED SYSTEMS',
    image: 'assets/proj-helmet.jpg',
    desc: 'An IoT-based safety prototype designed to monitor alcohol-related readings and provide alerts when configured thresholds are exceeded.',
    flow: [
      'Alcohol sensor input',
      'Microcontroller processing',
      'Threshold evaluation',
      'Audible / visual alert'
    ],
    specs: [
      'Uses alcohol-sensing components for continuous monitoring.',
      'Evaluates sensor readings against configured threshold values.',
      'Provides audible and visual alerts when readings exceed the configured threshold.',
      'Designed as a compact embedded prototype that can be integrated into a conventional helmet.'
    ],
    tags: [
      'Arduino Nano',
      'MQ3 / MQ135',
      'Embedded Systems',
      'Sensor Interfacing'
    ],
    hasDemo: false,
    selected: false
  }
};

// MODAL HANDLING
const modal = document.getElementById('projModal');
let activeProjKey = null;

function openModal(key) {
  activeProjKey = key;
  const d = pData[key];
  if (!d) return;

  document.getElementById('modalCat').textContent = d.cat;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalDesc').textContent = d.desc;

  // Render How It Works Architecture Flow
  const flowBox = document.getElementById('modalFlow');
  if (flowBox) {
    flowBox.innerHTML = '';
    if (Array.isArray(d.flow) && d.flow.length > 0) {
      d.flow.forEach((step, idx) => {
        const stepEl = document.createElement('span');
        stepEl.className = 'flow-step';
        stepEl.textContent = step;
        flowBox.appendChild(stepEl);

        if (idx < d.flow.length - 1) {
          const arrowEl = document.createElement('span');
          arrowEl.className = 'flow-arrow';
          arrowEl.textContent = '→';
          flowBox.appendChild(arrowEl);
        }
      });
    }
  }

  // Render Key Engineering Details
  const specBox = document.getElementById('modalSpec');
  if (specBox) {
    if (Array.isArray(d.specs) && d.specs.length > 0) {
      specBox.innerHTML = `<ul class="modal-spec-list">${d.specs.map(item => `<li>${item}</li>`).join('')}</ul>`;
    } else if (d.spec) {
      specBox.innerHTML = d.spec;
    }
  }

  // Render Technology Stack Tags
  const tagBox = document.getElementById('modalTags');
  if (tagBox) {
    tagBox.innerHTML = '';
    (d.tags || []).forEach(t => {
      const s = document.createElement('span');
      s.className = 'modal-tag-pill';
      s.textContent = t;
      tagBox.appendChild(s);
    });
  }

  // Show/Hide Demo tab
  document.getElementById('tabDemo').style.display = d.hasDemo ? 'block' : 'none';
  switchModalTab('arch');

  modal.showModal();
}

function closeModal() {
  modal.close();
}
modal.addEventListener('click', e => {
  if (e.target === modal) modal.close();
});

function switchModalTab(tab) {
  document.getElementById('tabArch').classList.toggle('active', tab === 'arch');
  const tabMedia = document.getElementById('tabMedia');
  if (tabMedia) tabMedia.classList.toggle('active', tab === 'media');
  document.getElementById('tabDemo').classList.toggle('active', tab === 'demo');

  document.getElementById('modalArchView').style.display = (tab === 'arch') ? 'block' : 'none';
  const modalMediaView = document.getElementById('modalMediaView');
  if (modalMediaView) modalMediaView.style.display = (tab === 'media') ? 'block' : 'none';
  document.getElementById('modalDemoView').style.display = (tab === 'demo') ? 'block' : 'none';

  if (tab === 'demo') {
    drawYoloCanvas(0.75);
  }
}

// YOLO CANVAS PLAYGROUND SIMULATION
function drawYoloCanvas(confThreshold) {
  const canvas = document.getElementById('yoloCanvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background mock image gradient
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, '#12141d');
  grad.addColorStop(1, '#1b1d2b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw simulated detection targets
  const detections = [
    { label: 'primary_subject', conf: 0.94, x: 180, y: 30, w: 260, h: 180, color: '#41e2d0' },
    { label: 'focal_face', conf: 0.88, x: 260, y: 45, w: 90, h: 90, color: '#d56768' },
    { label: 'secondary_object', conf: 0.62, x: 60, y: 110, w: 90, h: 100, color: '#9b7bff' },
    { label: 'background_artifact', conf: 0.45, x: 480, y: 130, w: 110, h: 80, color: '#eab308' }
  ];

  detections.forEach(det => {
    if (det.conf >= confThreshold) {
      // Box
      ctx.strokeStyle = det.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(det.x, det.y, det.w, det.h);

      // Label background
      ctx.fillStyle = det.color;
      ctx.fillRect(det.x, det.y - 20, ctx.measureText(det.label + ' ' + det.conf).width + 16, 20);

      // Label text
      ctx.fillStyle = '#000';
      ctx.font = 'bold 11px JetBrains Mono';
      ctx.fillText(det.label + ' ' + Math.round(det.conf * 100) + '%', det.x + 4, det.y - 6);
    }
  });
}

function updateYolo(val) {
  document.getElementById('confVal').textContent = parseFloat(val).toFixed(2);
  drawYoloCanvas(parseFloat(val));
}

// AI TWIN REAL LLM CHAT ENGINE
function toggleAIChat() {
  document.getElementById('aiChat').classList.toggle('open');
  if (document.getElementById('aiChat').classList.contains('open')) {
    document.getElementById('chatInput').focus();
  }
}

// Session conversation history for multi-turn conversational context
const conversationHistory = [];
let isWaitingForResponse = false;

// Format AI markdown/text safely into clean HTML with zero raw <br> artifacts
function formatAiResponse(text) {
  if (!text) return '';
  
  // 1. Sanitize any residual <br> artifacts before processing
  const cleaned = text.replace(/(?:\\?<br\s*\/?>|&lt;br\s*\/?&gt;|\\&lt;br\s*\/?&gt;)/gi, '\n');

  // 2. Escape HTML to prevent injection
  const div = document.createElement('div');
  div.textContent = cleaned;
  let escaped = div.innerHTML;

  // 3. Markdown links: [text](url) -> <a href="url" target="_blank">text</a>
  escaped = escaped.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

  // 4. Bold text formatting: **text** -> <strong>text</strong>
  escaped = escaped.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // 5. Inline code: `code` -> <code>code</code>
  escaped = escaped.replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.08);padding:2px 5px;border-radius:4px;font-family:var(--font-mono);font-size:11px;">$1</code>');

  // 6. Make verified email clickable
  escaped = escaped.replace(/(?<!["'/])\b(deepj2510@gmail\.com)\b/g, '<a href="mailto:$1">$1</a>');

  // 7. Make verified LinkedIn URL clickable (when not already an anchor)
  escaped = escaped.replace(/(?<!href=["'])(https?:\/\/(?:www\.)?linkedin\.com\/in\/deep-jiyani2510\/?)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
  escaped = escaped.replace(/(?<!["'/])\b(www\.linkedin\.com\/in\/deep-jiyani2510\/?)\b/g, '<a href="https://$1" target="_blank" rel="noopener noreferrer">https://$1</a>');

  // 8. Parse Markdown Tables, Headings, Lists, and Paragraphs
  const lines = escaped.split('\n');
  const result = [];
  let inList = false;
  let listType = 'ul';
  let inTable = false;
  let tableRows = [];

  function isTableLine(lineStr) {
    const s = lineStr.trim();
    if (!s.includes('|')) return false;
    return s.startsWith('|') || /^[^|\n]+(\s*\|\s*[^|\n]+)+$/.test(s);
  }

  function extractCells(rowStr) {
    let s = rowStr.trim();
    if (s.startsWith('|')) s = s.slice(1);
    if (s.endsWith('|')) s = s.slice(0, -1);
    return s.split('|').map(c => c.trim());
  }

  function isSeparatorRow(cells) {
    return cells.length > 0 && cells.every(c => /^:?-+:?$/.test(c.trim()));
  }

  function flushList() {
    if (inList) {
      result.push(`</${listType}>`);
      inList = false;
    }
  }

  function flushTable() {
    if (inTable) {
      if (tableRows.length > 0) {
        let tableHtml = '<div class="chat-table-wrap" style="overflow-x:auto;margin:10px 0;"><table style="width:100%;border-collapse:collapse;font-size:12px;border:1px solid rgba(255,255,255,0.12);border-radius:8px;overflow:hidden;">';
        let isFirstRow = true;
        tableRows.forEach(row => {
          const cells = extractCells(row);
          if (cells.length === 0) return;
          if (isSeparatorRow(cells)) return;
          const tag = isFirstRow ? 'th' : 'td';
          tableHtml += '<tr>';
          cells.forEach(cell => {
            const bg = isFirstRow 
              ? 'background:rgba(255,255,255,0.08);color:#fff;font-weight:700;' 
              : 'background:transparent;color:#dad7e2;';
            tableHtml += `<${tag} style="border:1px solid rgba(255,255,255,0.1);padding:7px 10px;text-align:left;vertical-align:top;${bg}">${cell}</${tag}>`;
          });
          tableHtml += '</tr>';
          isFirstRow = false;
        });
        tableHtml += '</table></div>';
        result.push(tableHtml);
      }
      inTable = false;
      tableRows = [];
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Table rows
    if (isTableLine(trimmed)) {
      flushList();
      inTable = true;
      tableRows.push(trimmed);
      continue;
    } else {
      flushTable();
    }

    // Markdown Headings: ### Title or ## Title
    if (/^#{1,4}\s+/.test(trimmed)) {
      flushList();
      const headingText = trimmed.replace(/^#{1,4}\s+/, '');
      result.push(`<div style="font-weight:800;color:#fff;margin:8px 0 4px 0;font-size:13px;">${headingText}</div>`);
      continue;
    }

    // Bullet list item
    if (trimmed.startsWith('•') || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      if (!inList || listType !== 'ul') {
        flushList();
        result.push('<ul>');
        inList = true;
        listType = 'ul';
      }
      const itemContent = trimmed.replace(/^[•\-\*]\s*/, '');
      result.push(`<li>${itemContent}</li>`);
      continue;
    }

    // Numbered list item
    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      if (!inList || listType !== 'ol') {
        flushList();
        result.push('<ol>');
        inList = true;
        listType = 'ol';
      }
      result.push(`<li>${numMatch[2]}</li>`);
      continue;
    }

    // Regular paragraph or line break
    flushList();
    if (trimmed !== '') {
      result.push(`<p>${line}</p>`);
    }
  }

  flushList();
  flushTable();

  return result.join('');
}

async function sendChat() {
  if (isWaitingForResponse) return;

  const input = document.getElementById('chatInput');
  const sendBtn = document.querySelector('.chat-send');
  const chipBtns = document.querySelectorAll('.chat-chip');
  const text = input.value.trim();
  if (!text) return;

  const chatBody = document.getElementById('chatBody');

  // Render User Message
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-msg msg-user';
  userDiv.textContent = text;
  chatBody.appendChild(userDiv);

  // Record into session history
  conversationHistory.push({ role: 'user', content: text });

  // Clear and disable controls while waiting
  input.value = '';
  input.disabled = true;
  if (sendBtn) sendBtn.disabled = true;
  chipBtns.forEach(btn => btn.disabled = true);
  isWaitingForResponse = true;

  // Render Thinking State
  const thinkingDiv = document.createElement('div');
  thinkingDiv.className = 'chat-msg msg-ai thinking';
  thinkingDiv.id = 'aiThinking';
  thinkingDiv.innerHTML = `
    <span>AI Twin is thinking</span>
    <div class="chat-typing-dots">
      <span></span><span></span><span></span>
    </div>
  `;
  chatBody.appendChild(thinkingDiv);
  chatBody.scrollTop = chatBody.scrollHeight;

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messages: conversationHistory
      })
    });

    // Remove thinking state
    const currentThinking = document.getElementById('aiThinking');
    if (currentThinking) currentThinking.remove();

    const data = await response.json().catch(() => null);

    if (response.ok && data && data.message) {
      // Record assistant reply in history
      conversationHistory.push({ role: 'assistant', content: data.message });

      const aiDiv = document.createElement('div');
      aiDiv.className = 'chat-msg msg-ai';
      aiDiv.innerHTML = formatAiResponse(data.message);
      chatBody.appendChild(aiDiv);
    } else {
      // Display user-friendly error message
      const errorMsg = data && data.error 
        ? data.error 
        : 'I’m having trouble reaching the AI Twin right now. Please try again, or contact Deep directly at deepj2510@gmail.com.';

      const errDiv = document.createElement('div');
      errDiv.className = 'chat-msg msg-error';
      errDiv.innerHTML = formatAiResponse(errorMsg);
      chatBody.appendChild(errDiv);
    }
  } catch (err) {
    // Remove thinking indicator if present
    const currentThinking = document.getElementById('aiThinking');
    if (currentThinking) currentThinking.remove();

    const errDiv = document.createElement('div');
    errDiv.className = 'chat-msg msg-error';
    errDiv.innerHTML = 'Unable to connect to the AI Twin right now. Please check your network or contact Deep directly at <a href="mailto:deepj2510@gmail.com">deepj2510@gmail.com</a>.';
    chatBody.appendChild(errDiv);
  } finally {
    // Re-enable input controls
    input.disabled = false;
    if (sendBtn) sendBtn.disabled = false;
    chipBtns.forEach(btn => btn.disabled = false);
    isWaitingForResponse = false;
    input.focus();
    chatBody.scrollTop = chatBody.scrollHeight;
  }
}

function askQuestion(q) {
  if (isWaitingForResponse) return;
  document.getElementById('chatInput').value = q;
  sendChat();
}


// COPY EMAIL TOAST
function copyEmail() {
  navigator.clipboard.writeText('deepj2510@gmail.com').then(() => {
    const t = document.getElementById('toast');
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2800);
  });
}

// FILTER PROJECTS
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project');

function applyProjectFilter(filter) {
  filterBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.filter === filter);
  });
  projectCards.forEach(c => {
    if (filter === 'selected') {
      c.style.display = (c.dataset.selected === 'true') ? 'flex' : 'none';
    } else if (filter === 'all') {
      c.style.display = 'flex';
    } else {
      const cats = (c.dataset.cat || '').split(' ');
      c.style.display = cats.includes(filter) ? 'flex' : 'none';
    }
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    applyProjectFilter(btn.dataset.filter);
  });
});

// Explicitly initialize to Selected Projects on page load
applyProjectFilter('selected');

// INTERSECTION OBSERVER REVEALS
const obs = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('show');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(x => obs.observe(x));

// PERSPECTIVE TILT ON HERO PORTRAIT
const heroVis = document.querySelector('.hero-visual');
const heroFrame = document.querySelector('.frame');
if (heroVis && heroFrame) {
  heroVis.addEventListener('mousemove', e => {
    if (window.innerWidth <= 980) return;
    const r = heroVis.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    heroFrame.style.transform = `translateY(-50%) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
  });
  heroVis.addEventListener('mouseleave', () => {
    if (window.innerWidth <= 980) {
      heroFrame.style.transform = '';
      return;
    }
    heroFrame.style.transform = 'translateY(-50%)';
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth <= 980) {
      heroFrame.style.transform = '';
    } else {
      heroFrame.style.transform = 'translateY(-50%)';
    }
  });
}