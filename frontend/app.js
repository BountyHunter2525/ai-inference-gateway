/* ═══════════════════════════════════════════════════════
   NexusAI — Frontend Application
   Playground, Similarity Lab, Observability & Admin
═══════════════════════════════════════════════════════ */

const API_BASE = window.location.protocol === 'file:' || ['5500', '3000', '5173'].includes(window.location.port)
  ? 'http://localhost:8000'
  : window.location.origin;

/* ── DOM References ── */
const el = {
  // Header & Theme
  statusDot:          document.getElementById('statusDot'),
  gatewayStatus:      document.getElementById('gatewayStatus'),
  themeToggleBtn:     document.getElementById('themeToggleBtn'),
  themeIconSun:       document.getElementById('themeIconSun'),
  themeIconMoon:      document.getElementById('themeIconMoon'),

  // Playground
  apiKey:             document.getElementById('apiKey'),
  providerSelect:     document.getElementById('providerSelect'),
  modelInput:         document.getElementById('modelInput'),
  toggleParamsBtn:    document.getElementById('toggleParamsBtn'),
  advancedParams:     document.getElementById('advancedParams'),
  thresholdSlider:    document.getElementById('thresholdSlider'),
  thresholdValue:     document.getElementById('thresholdValue'),
  customTtlInput:     document.getElementById('customTtlInput'),
  bypassCache:        document.getElementById('bypassCache'),
  promptInput:        document.getElementById('promptInput'),
  sendBtn:            document.getElementById('sendBtn'),
  spinner:            document.getElementById('spinner'),
  resultContainer:    document.getElementById('resultContainer'),
  cacheBadge:         document.getElementById('cacheBadge'),
  providerModelTag:   document.getElementById('providerModelTag'),
  latencyTag:         document.getElementById('latencyTag'),
  tokensTag:          document.getElementById('tokensTag'),
  similarityTag:      document.getElementById('similarityTag'),
  copyResponseBtn:    document.getElementById('copyResponseBtn'),
  responseText:       document.getElementById('responseText'),

  // Cache Sidebar
  hitRatio:           document.getElementById('hitRatio'),
  totalCached:        document.getElementById('totalCached'),
  storageBackend:     document.getElementById('storageBackend'),
  cacheSearchInput:   document.getElementById('cacheSearchInput'),
  cacheEntriesList:   document.getElementById('cacheEntriesList'),
  flushCacheBtn:      document.getElementById('flushCacheBtn'),
  flushConfirmGroup:  document.getElementById('flushConfirmGroup'),
  flushConfirmYes:    document.getElementById('flushConfirmYes'),
  flushConfirmNo:     document.getElementById('flushConfirmNo'),

  // Similarity Lab
  simLabEmbedderTag:  document.getElementById('simLabEmbedderTag'),
  simQueryInput:      document.getElementById('simQueryInput'),
  simRefInput:        document.getElementById('simRefInput'),
  simLabThreshold:    document.getElementById('simLabThreshold'),
  simLabThresholdVal: document.getElementById('simLabThresholdVal'),
  runCompareBtn:      document.getElementById('runCompareBtn'),
  simLabResults:      document.getElementById('simLabResults'),
  simVolatileStatus:  document.getElementById('simVolatileStatus'),
  simVolatileReason:  document.getElementById('simVolatileReason'),
  simTtlCategory:     document.getElementById('simTtlCategory'),
  simTtlSeconds:      document.getElementById('simTtlSeconds'),
  simDirectScore:     document.getElementById('simDirectScore'),
  simDirectVerdict:   document.getElementById('simDirectVerdict'),
  simMatchesList:     document.getElementById('simMatchesList'),

  // Monitoring
  lastRefreshLabel:   document.getElementById('lastRefreshLabel'),
  refreshMetricsBtn:  document.getElementById('refreshMetricsBtn'),
  rawMetrics:         document.getElementById('rawMetrics'),
  metricsFilter:      document.getElementById('metricsFilter'),
  embedBackend:       document.getElementById('embedBackend'),
  embedTotal:         document.getElementById('embedTotal'),
  embedP50:           document.getElementById('embedP50'),
  monStorageBackend:  document.getElementById('monStorageBackend'),
  monTotalRequests:   document.getElementById('monTotalRequests'),
  monErrorRate:       document.getElementById('monErrorRate'),
  monHits:            document.getElementById('monHits'),
  monHitPct:          document.getElementById('monHitPct'),
  monMisses:          document.getElementById('monMisses'),
  monMissPct:         document.getElementById('monMissPct'),
  monVolatile:        document.getElementById('monVolatile'),
  monTokens:          document.getElementById('monTokens'),
  latHitP50:          document.getElementById('latHitP50'),
  latHitP90:          document.getElementById('latHitP90'),
  latHitP99:          document.getElementById('latHitP99'),
  latHitP50Bar:       document.getElementById('latHitP50Bar'),
  latHitP90Bar:       document.getElementById('latHitP90Bar'),
  latHitP99Bar:       document.getElementById('latHitP99Bar'),
  latMissP50:         document.getElementById('latMissP50'),
  latMissP90:         document.getElementById('latMissP90'),
  latMissP99:         document.getElementById('latMissP99'),
  latMissP50Bar:      document.getElementById('latMissP50Bar'),
  latMissP90Bar:      document.getElementById('latMissP90Bar'),
  latMissP99Bar:      document.getElementById('latMissP99Bar'),
  latEmbedP50:        document.getElementById('latEmbedP50'),
  latEmbedP90:        document.getElementById('latEmbedP90'),
  latEmbedP99:        document.getElementById('latEmbedP99'),
  latEmbedP50Bar:     document.getElementById('latEmbedP50Bar'),
  latEmbedP90Bar:     document.getElementById('latEmbedP90Bar'),
  latEmbedP99Bar:     document.getElementById('latEmbedP99Bar'),
  simHistogram:       document.getElementById('simHistogram'),
  rateLimitAllowed:   document.getElementById('rateLimitAllowed'),
  rateLimitRejected:  document.getElementById('rateLimitRejected'),
  rateLimitPct:       document.getElementById('rateLimitPct'),
  rateLimitFill:      document.getElementById('rateLimitFill'),
  cacheEntriesGauge:  document.getElementById('cacheEntriesGauge'),
  warmCacheBtn:       document.getElementById('warmCacheBtn'),
  warmStatus:         document.getElementById('warmStatus'),

  // Admin
  adminApiKey:        document.getElementById('adminApiKey'),
  adminTotalKeys:     document.getElementById('adminTotalKeys'),
  adminTotalTenants:  document.getElementById('adminTotalTenants'),
  adminAuditEvents:   document.getElementById('adminAuditEvents'),
  newKeyName:         document.getElementById('newKeyName'),
  newKeyRole:         document.getElementById('newKeyRole'),
  newKeyTenant:       document.getElementById('newKeyTenant'),
  newKeyQuotaReq:     document.getElementById('newKeyQuotaReq'),
  newKeyQuotaToken:   document.getElementById('newKeyQuotaToken'),
  newKeyDesc:         document.getElementById('newKeyDesc'),
  createKeyBtn:       document.getElementById('createKeyBtn'),
  createKeyResult:    document.getElementById('createKeyResult'),
  adminKeysList:      document.getElementById('adminKeysList'),
  refreshAdminBtn:    document.getElementById('refreshAdminBtn'),
  auditFilterTenant:  document.getElementById('auditFilterTenant'),
  auditFilterEvent:   document.getElementById('auditFilterEvent'),
  applyAuditFilters:  document.getElementById('applyAuditFilters'),
  adminAuditList:     document.getElementById('adminAuditList'),
  clearAuditBtn:      document.getElementById('clearAuditBtn'),

  // Inspect Modal & Toast
  inspectModal:       document.getElementById('inspectModal'),
  inspectEntryId:     document.getElementById('inspectEntryId'),
  inspectMetaGrid:    document.getElementById('inspectMetaGrid'),
  inspectPrompt:      document.getElementById('inspectPrompt'),
  inspectResponse:    document.getElementById('inspectResponse'),
  inspectEvictBtn:    document.getElementById('inspectEvictBtn'),
  inspectReuseBtn:    document.getElementById('inspectReuseBtn'),
  closeInspectBtn:    document.getElementById('closeInspectBtn'),
  toastContainer:     document.getElementById('toastContainer'),
};

let _cachedEntries = [];
let _lastRawResponse = '';
let _activeInspectEntry = null;
let _rawPrometheusText = '';

/* ════════════════════════════════════════════
   Utilities: Escaping & Toast Notifications
════════════════════════════════════════════ */
function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, m => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]
  ));
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  el.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.2s';
    setTimeout(() => toast.remove(), 220);
  }, 3200);
}

/* ════════════════════════════════════════════
   Theme Toggle (Light / Dark)
════════════════════════════════════════════ */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('nexus-theme', theme);
  el.themeIconSun.classList.toggle('hidden', theme === 'light');
  el.themeIconMoon.classList.toggle('hidden', theme === 'dark');
}

applyTheme(localStorage.getItem('nexus-theme') || 'light');

el.themeToggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

/* ════════════════════════════════════════════
   Password Field Visibility & Tab Navigation
════════════════════════════════════════════ */
document.querySelectorAll('[data-toggle-vis]').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.toggleVis);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
  });
});

function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === `tab-${tabName}`));
  if (tabName === 'monitoring') refreshMonitoring();
  if (tabName === 'admin') refreshAdminPanel();
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

/* ════════════════════════════════════════════
   Playground Controls
════════════════════════════════════════════ */
el.toggleParamsBtn.addEventListener('click', () => {
  el.advancedParams.classList.toggle('hidden');
});

el.thresholdSlider.addEventListener('input', e => {
  el.thresholdValue.textContent = Number(e.target.value).toFixed(2);
});

el.simLabThreshold.addEventListener('input', e => {
  el.simLabThresholdVal.textContent = Number(e.target.value).toFixed(2);
});

document.querySelectorAll('.pill-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    el.promptInput.value = btn.getAttribute('data-prompt');
    el.promptInput.focus();
  });
});

const DEFAULT_MODELS = {
  mock: 'nexus-mock-v1',
  groq: 'openai/gpt-oss-20b',
  openrouter: 'meta-llama/llama-3.1-8b-instruct:free',
  huggingface: 'google/flan-t5-base',
  openai: 'gpt-4o-mini',
  claude: 'claude-3-5-sonnet-20241022',
};

el.providerSelect.addEventListener('change', e => {
  el.modelInput.value = DEFAULT_MODELS[e.target.value] || 'nexus-mock-v1';
});

el.promptInput.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    runInference();
  }
});

/* ════════════════════════════════════════════
   Response Renderer (Fenced Code + Inline Code)
════════════════════════════════════════════ */
function renderFormattedResponse(text) {
  const parts = String(text || '').split(/(```[\s\S]*?```)/g);
  return parts.map(part => {
    if (part.startsWith('```') && part.endsWith('```')) {
      const inner = part.slice(3, -3).replace(/^[a-zA-Z0-9_-]+\n/, '');
      return `<pre class="code-block"><code>${esc(inner.trim())}</code></pre>`;
    }
    const paragraphs = part.trim().split(/\n{2,}/).filter(Boolean);
    return paragraphs.map(p => {
      const withInline = esc(p).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
      return `<p>${withInline.replace(/\n/g, '<br>')}</p>`;
    }).join('');
  }).join('');
}

el.copyResponseBtn.addEventListener('click', async () => {
  if (!_lastRawResponse) return;
  try {
    await navigator.clipboard.writeText(_lastRawResponse);
    showToast('Response copied to clipboard', 'success');
  } catch {
    showToast('Could not copy to clipboard', 'error');
  }
});

/* ════════════════════════════════════════════
   Health Check
════════════════════════════════════════════ */
async function checkGatewayHealth() {
  try {
    const res = await fetch(`${API_BASE}/api/v1/health`);
    if (!res.ok) throw new Error('Degraded');
    const data = await res.json();
    const backend = (data.backend_storage || 'unknown').toUpperCase();
    const embedder = data.embedder_model || (data.embedder_ready ? 'minilm' : 'hash-fallback');
    el.gatewayStatus.textContent = `${backend} · ${embedder}`;
    el.storageBackend.textContent = backend;
    el.simLabEmbedderTag.textContent = `Embedder: ${embedder}`;
    el.statusDot.className = 'status-dot online';
  } catch {
    el.gatewayStatus.textContent = 'Offline';
    el.storageBackend.textContent = 'OFFLINE';
    el.statusDot.className = 'status-dot offline';
  }
}

/* ════════════════════════════════════════════
   Execute Inference
════════════════════════════════════════════ */
async function runInference() {
  const prompt = el.promptInput.value.trim();
  if (!prompt) {
    showToast('Enter a prompt before running inference.', 'warn');
    el.promptInput.focus();
    return;
  }

  const customTtl = parseInt(el.customTtlInput.value, 10);
  const threshold = parseFloat(el.thresholdSlider.value);

  el.sendBtn.disabled = true;
  el.spinner.classList.remove('hidden');

  try {
    const res = await fetch(`${API_BASE}/api/v1/infer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': el.apiKey.value.trim(),
      },
      body: JSON.stringify({
        prompt,
        provider: el.providerSelect.value,
        model: el.modelInput.value.trim() || undefined,
        bypass_cache: el.bypassCache.checked,
        similarity_threshold: isNaN(threshold) ? undefined : threshold,
        custom_ttl_seconds: !isNaN(customTtl) && customTtl > 0 ? customTtl : undefined,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Inference request failed');
    }

    const data = await res.json();
    displayResult(data);
    await refreshCacheStats();
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    el.sendBtn.disabled = false;
    el.spinner.classList.add('hidden');
  }
}

el.sendBtn.addEventListener('click', runInference);

function displayResult(data) {
  el.resultContainer.classList.remove('hidden');
  _lastRawResponse = data.response || '';
  el.responseText.innerHTML = renderFormattedResponse(_lastRawResponse);

  el.providerModelTag.textContent = `${data.provider} / ${data.model}`;
  el.latencyTag.textContent = `${data.latency_ms} ms`;
  el.tokensTag.textContent = `${data.tokens_used} tok`;

  if (data.similarity_score != null) {
    el.similarityTag.classList.remove('hidden');
    el.similarityTag.textContent = `${(data.similarity_score * 100).toFixed(1)}% match`;
  } else {
    el.similarityTag.classList.add('hidden');
  }

  el.cacheBadge.className = 'status-badge';
  if (data.bypassed_due_to_volatility) {
    el.cacheBadge.classList.add('bypass');
    el.cacheBadge.textContent = 'Volatile Bypass';
  } else if (data.cache_hit) {
    el.cacheBadge.classList.add('hit');
    el.cacheBadge.textContent = 'Cache Hit';
  } else {
    el.cacheBadge.classList.add('miss');
    const cat = data.ttl_category || 'general';
    el.cacheBadge.textContent = `Cache Miss · ${cat}`;
  }
}

/* ════════════════════════════════════════════
   Cache Sidebar, Filter & Entry Inspection
════════════════════════════════════════════ */
async function refreshCacheStats() {
  try {
    const res = await fetch(`${API_BASE}/api/v1/cache/stats`, {
      headers: { 'X-API-Key': el.apiKey.value.trim() },
    });
    if (!res.ok) return;
    const data = await res.json();
    el.hitRatio.textContent = `${data.hit_ratio}%`;
    el.totalCached.textContent = data.total_entries;
    el.storageBackend.textContent = (data.storage_backend || '—').toUpperCase();
    _cachedEntries = data.entries || [];
    renderCacheEntries();
  } catch {
    /* non-critical background poll */
  }
}

function renderCacheEntries() {
  const query = (el.cacheSearchInput.value || '').toLowerCase().trim();
  const filtered = query
    ? _cachedEntries.filter(i => i.prompt.toLowerCase().includes(query))
    : _cachedEntries;

  if (!filtered.length) {
    el.cacheEntriesList.innerHTML = _cachedEntries.length
      ? '<div class="empty-state">No cached entries match your filter.</div>'
      : '<div class="empty-state">No cached entries yet. Run a query to populate the vector store.</div>';
    return;
  }

  el.cacheEntriesList.innerHTML = filtered.map(item => `
    <button type="button" class="cache-item" data-entry-id="${esc(item.id)}">
      <div class="cache-item-prompt">${esc(item.prompt)}</div>
      <div class="cache-item-meta">
        <span>${esc(item.ttl_category || 'general')}</span>
        <span>${item.access_count || 0} hits</span>
        <span>${item.expires_in_seconds}s TTL</span>
      </div>
    </button>
  `).join('');

  el.cacheEntriesList.querySelectorAll('.cache-item').forEach(btn => {
    btn.addEventListener('click', () => openInspectModal(btn.dataset.entryId));
  });
}

el.cacheSearchInput.addEventListener('input', renderCacheEntries);

async function openInspectModal(entryId) {
  try {
    const res = await fetch(`${API_BASE}/api/v1/cache/inspect/${encodeURIComponent(entryId)}`, {
      headers: { 'X-API-Key': el.apiKey.value.trim() },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Could not load entry');
    }
    const item = await res.json();
    _activeInspectEntry = item;

    el.inspectEntryId.textContent = item.entry_id;
    el.inspectPrompt.textContent = item.prompt;
    el.inspectResponse.textContent = item.response;
    el.inspectMetaGrid.innerHTML = `
      <div class="modal-meta-cell"><div class="k">Provider / Model</div><div class="v">${esc(item.provider)} / ${esc(item.model)}</div></div>
      <div class="modal-meta-cell"><div class="k">TTL Tier</div><div class="v">${esc(item.ttl_category)} (${item.expires_in_seconds}s left)</div></div>
      <div class="modal-meta-cell"><div class="k">Accesses / Tenant</div><div class="v">${item.access_count} hits · ${esc(item.tenant_id || 'default')}</div></div>
    `;
    el.inspectModal.classList.remove('hidden');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function closeInspectModal() {
  el.inspectModal.classList.add('hidden');
  _activeInspectEntry = null;
}

el.closeInspectBtn.addEventListener('click', closeInspectModal);
el.inspectModal.addEventListener('click', e => {
  if (e.target === el.inspectModal) closeInspectModal();
});

el.inspectReuseBtn.addEventListener('click', () => {
  if (!_activeInspectEntry) return;
  el.promptInput.value = _activeInspectEntry.prompt;
  closeInspectModal();
  el.promptInput.focus();
});

el.inspectEvictBtn.addEventListener('click', async () => {
  if (!_activeInspectEntry) return;
  try {
    const res = await fetch(`${API_BASE}/api/v1/cache/evict/${encodeURIComponent(_activeInspectEntry.entry_id)}`, {
      method: 'DELETE',
      headers: { 'X-API-Key': el.apiKey.value.trim() },
    });
    if (!res.ok) throw new Error('Eviction failed');
    closeInspectModal();
    showToast('Entry evicted from cache', 'success');
    await refreshCacheStats();
  } catch (err) {
    showToast(err.message, 'error');
  }
});

/* ── Inline Confirm Flush Cache ── */
el.flushCacheBtn.addEventListener('click', () => {
  el.flushCacheBtn.classList.add('hidden');
  el.flushConfirmGroup.classList.remove('hidden');
});

el.flushConfirmNo.addEventListener('click', () => {
  el.flushConfirmGroup.classList.add('hidden');
  el.flushCacheBtn.classList.remove('hidden');
});

el.flushConfirmYes.addEventListener('click', async () => {
  try {
    const res = await fetch(`${API_BASE}/api/v1/cache/clear`, {
      method: 'DELETE',
      headers: { 'X-API-Key': el.apiKey.value.trim() },
    });
    if (!res.ok) throw new Error('Failed to clear cache');
    const data = await res.json();
    showToast(data.message || 'Cache flushed', 'success');
    await refreshCacheStats();
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    el.flushConfirmGroup.classList.add('hidden');
    el.flushCacheBtn.classList.remove('hidden');
  }
});

/* ════════════════════════════════════════════
   Similarity Lab (POST /api/v1/cache/compare)
════════════════════════════════════════════ */
el.runCompareBtn.addEventListener('click', async () => {
  const prompt = el.simQueryInput.value.trim();
  if (!prompt) {
    showToast('Enter a query prompt to analyze.', 'warn');
    return;
  }

  const refPrompt = el.simRefInput.value.trim() || null;
  const threshold = parseFloat(el.simLabThreshold.value);
  el.runCompareBtn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/api/v1/cache/compare`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': el.apiKey.value.trim(),
      },
      body: JSON.stringify({
        prompt,
        reference_prompt: refPrompt,
        threshold,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Comparison failed');
    }

    const data = await res.json();
    renderSimilarityResults(data);
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    el.runCompareBtn.disabled = false;
  }
});

function renderSimilarityResults(data) {
  el.simLabResults.classList.remove('hidden');
  el.simLabEmbedderTag.textContent = `Embedder: ${data.embedder_model}`;

  el.simVolatileStatus.textContent = data.is_volatile ? 'Volatile' : 'Deterministic';
  el.simVolatileStatus.className = `stat-main ${data.is_volatile ? 'text-warn' : 'text-hit'}`;
  el.simVolatileReason.textContent = data.is_volatile
    ? (data.volatile_reason || 'Bypasses cache')
    : 'Eligible for semantic caching';

  el.simTtlCategory.textContent = data.ttl_category.toUpperCase();
  el.simTtlSeconds.textContent = `TTL: ${Math.round(data.recommended_ttl_seconds / 3600)}h (${data.recommended_ttl_seconds}s)`;

  if (data.direct_similarity != null) {
    const pct = (data.direct_similarity * 100).toFixed(1);
    el.simDirectScore.textContent = `${pct}%`;
    el.simDirectScore.className = `stat-main ${data.direct_would_hit ? 'text-hit' : ''}`;
    el.simDirectVerdict.textContent = data.direct_would_hit
      ? `Hits at ${(data.threshold * 100).toFixed(0)}% threshold`
      : `Misses at ${(data.threshold * 100).toFixed(0)}% threshold`;
  } else {
    el.simDirectScore.textContent = '—';
    el.simDirectScore.className = 'stat-main';
    el.simDirectVerdict.textContent = 'Provide a reference prompt to compare directly';
  }

  if (!data.matches || data.matches.length === 0) {
    el.simMatchesList.innerHTML = '<div class="empty-state">Active cache is currently empty.</div>';
    return;
  }

  el.simMatchesList.innerHTML = data.matches.map(m => {
    const pct = (m.similarity_score * 100).toFixed(1);
    const badgeClass = m.would_hit ? 'hit' : 'miss';
    const badgeLabel = m.would_hit ? 'Would Hit' : 'Miss';
    return `
      <div class="sim-match-row">
        <div class="sim-match-prompt" title="${esc(m.prompt)}">${esc(m.prompt)}</div>
        <div class="sim-match-right">
          <span class="mono-metric">${pct}%</span>
          <span class="status-badge ${badgeClass}">${badgeLabel}</span>
        </div>
      </div>`;
  }).join('');
}

/* ════════════════════════════════════════════
   Monitoring Dashboard (Prometheus Parser)
════════════════════════════════════════════ */
function parsePrometheus(text) {
  const result = {};
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const braceOpen = trimmed.indexOf('{');
    const braceClose = trimmed.lastIndexOf('}');
    let name, labelsStr, valueStr;

    if (braceOpen !== -1 && braceClose !== -1) {
      name      = trimmed.slice(0, braceOpen);
      labelsStr = trimmed.slice(braceOpen + 1, braceClose);
      valueStr  = trimmed.slice(braceClose + 2).split(' ')[0];
    } else {
      const parts = trimmed.split(' ');
      name      = parts[0];
      labelsStr = '';
      valueStr  = parts[1];
    }

    const value = parseFloat(valueStr);
    if (isNaN(value)) continue;

    const labels = {};
    if (labelsStr) {
      const labelRe = /(\w+)="([^"]*)"/g;
      let m;
      while ((m = labelRe.exec(labelsStr)) !== null) labels[m[1]] = m[2];
    }

    if (!result[name]) result[name] = [];
    result[name].push({ labels, value });
  }
  return result;
}

function sumMetric(parsed, name) {
  return (parsed[name] || []).reduce((acc, e) => acc + e.value, 0);
}

function sumMetricLabel(parsed, name, labelKey, labelVal) {
  return (parsed[name] || [])
    .filter(e => e.labels[labelKey] === labelVal)
    .reduce((acc, e) => acc + e.value, 0);
}

function estimatePercentile(parsed, baseName, labelFilters, p) {
  const bucketName = `${baseName}_bucket`;
  const countName  = `${baseName}_count`;

  const allBuckets = (parsed[bucketName] || []).filter(e => {
    for (const [k, v] of Object.entries(labelFilters)) {
      if (e.labels[k] !== v) return false;
    }
    return e.labels.le !== undefined;
  });

  const totalCount = (parsed[countName] || [])
    .filter(e => Object.entries(labelFilters).every(([k, v]) => e.labels[k] === v))
    .reduce((a, e) => a + e.value, 0);

  if (!allBuckets.length || totalCount === 0) return null;

  const sorted = allBuckets
    .map(e => ({ le: e.labels.le === '+Inf' ? Infinity : parseFloat(e.labels.le), count: e.value }))
    .sort((a, b) => a.le - b.le);

  const target = p * totalCount;
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i].count >= target) {
      const lower     = i === 0 ? 0 : sorted[i - 1].le;
      const lowerCnt  = i === 0 ? 0 : sorted[i - 1].count;
      const upper     = sorted[i].le === Infinity ? sorted[i - 1]?.le * 2 || 10 : sorted[i].le;
      const upperCnt  = sorted[i].count;
      const fraction  = upperCnt === lowerCnt ? 0 : (target - lowerCnt) / (upperCnt - lowerCnt);
      return lower + fraction * (upper - lower);
    }
  }
  return sorted[sorted.length - 1].le;
}

function fmtSeconds(s) {
  if (s === null || s === undefined) return '—';
  if (s < 0.001) return `${(s * 1e6).toFixed(0)} µs`;
  if (s < 1)     return `${(s * 1000).toFixed(1)} ms`;
  return `${s.toFixed(2)} s`;
}

function fmtNum(n) {
  if (n === null || n === undefined || isNaN(n)) return '—';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'k';
  return String(Math.round(n));
}

function barWidth(value, maxMs) {
  if (!value || !maxMs) return '2%';
  return Math.min(100, (value / maxMs) * 100).toFixed(1) + '%';
}

function renderSimHistogram(parsed) {
  const bucketName = 'nexusai_cache_similarity_score_bucket';
  const buckets = (parsed[bucketName] || [])
    .filter(e => e.labels.le !== undefined && e.labels.le !== '+Inf')
    .map(e => ({ le: parseFloat(e.labels.le), count: e.value }))
    .sort((a, b) => a.le - b.le);

  if (!buckets.length) {
    el.simHistogram.innerHTML = '<div class="empty-state" style="width:100%">No lookup data yet.</div>';
    return;
  }

  const bars = buckets.map((b, i) => ({
    le: b.le,
    freq: i === 0 ? b.count : b.count - buckets[i - 1].count,
  }));

  const maxFreq = Math.max(...bars.map(b => b.freq), 1);
  el.simHistogram.innerHTML = bars.map(b => {
    const pct = Math.max(4, Math.round((b.freq / maxFreq) * 100));
    return `
      <div class="sim-bar-col" title="<= ${b.le}: ${Math.round(b.freq)} lookups">
        <div class="sim-bar-inner" style="height:${pct}%"></div>
        <div class="sim-bar-lbl">${b.le}</div>
      </div>`;
  }).join('');
}

async function refreshMonitoring() {
  try {
    const res = await fetch(`${API_BASE}/api/v1/metrics`);
    if (!res.ok) {
      el.rawMetrics.textContent = `Error fetching metrics: HTTP ${res.status}`;
      return;
    }

    const text = await res.text();
    _rawPrometheusText = text;
    applyMetricsFilter();

    const parsed = parsePrometheus(text);

    const embedTotalVal = sumMetric(parsed, 'nexusai_embed_requests_total');
    const stEntries = sumMetricLabel(parsed, 'nexusai_embed_requests_total', 'backend', 'sentence_transformers');
    const hashEntries = sumMetricLabel(parsed, 'nexusai_embed_requests_total', 'backend', 'hash_fallback');
    const backendLabel = stEntries > 0 ? 'MiniLM' : hashEntries > 0 ? 'Hash' : '—';
    const activeBackend = stEntries > 0 ? 'sentence_transformers' : 'hash_fallback';
    const embedP50val = estimatePercentile(parsed, 'nexusai_embed_latency_seconds', { backend: activeBackend }, 0.50);

    el.embedBackend.textContent = backendLabel;
    el.embedTotal.textContent   = fmtNum(embedTotalVal);
    el.embedP50.textContent     = fmtSeconds(embedP50val);

    const totalReqs   = sumMetric(parsed, 'nexusai_inference_requests_total');
    const totalErrors = sumMetric(parsed, 'nexusai_inference_errors_total');
    el.monTotalRequests.textContent = fmtNum(totalReqs);
    el.monErrorRate.textContent     = fmtNum(totalErrors);

    const hits     = sumMetricLabel(parsed, 'nexusai_inference_requests_total', 'cache_result', 'hit');
    const misses   = sumMetricLabel(parsed, 'nexusai_inference_requests_total', 'cache_result', 'miss');
    const volatile = sumMetricLabel(parsed, 'nexusai_inference_requests_total', 'cache_result', 'volatile_bypass');
    const tokens   = sumMetric(parsed, 'nexusai_inference_tokens_total');

    el.monHits.textContent     = fmtNum(hits);
    el.monMisses.textContent   = fmtNum(misses);
    el.monVolatile.textContent = fmtNum(volatile);
    el.monTokens.textContent   = fmtNum(tokens);

    const total = hits + misses + volatile || 1;
    el.monHitPct.textContent  = `${((hits / total) * 100).toFixed(1)}% of requests`;
    el.monMissPct.textContent = `${((misses / total) * 100).toFixed(1)}% of requests`;

    const hitP50 = estimatePercentile(parsed, 'nexusai_inference_latency_seconds', { cache_result: 'hit' }, 0.50);
    const hitP90 = estimatePercentile(parsed, 'nexusai_inference_latency_seconds', { cache_result: 'hit' }, 0.90);
    const hitP99 = estimatePercentile(parsed, 'nexusai_inference_latency_seconds', { cache_result: 'hit' }, 0.99);
    el.latHitP50.textContent = fmtSeconds(hitP50); el.latHitP50Bar.style.width = barWidth(hitP50 && hitP50 * 1000, 100);
    el.latHitP90.textContent = fmtSeconds(hitP90); el.latHitP90Bar.style.width = barWidth(hitP90 && hitP90 * 1000, 100);
    el.latHitP99.textContent = fmtSeconds(hitP99); el.latHitP99Bar.style.width = barWidth(hitP99 && hitP99 * 1000, 100);

    const missP50 = estimatePercentile(parsed, 'nexusai_inference_latency_seconds', { cache_result: 'miss' }, 0.50);
    const missP90 = estimatePercentile(parsed, 'nexusai_inference_latency_seconds', { cache_result: 'miss' }, 0.90);
    const missP99 = estimatePercentile(parsed, 'nexusai_inference_latency_seconds', { cache_result: 'miss' }, 0.99);
    el.latMissP50.textContent = fmtSeconds(missP50); el.latMissP50Bar.style.width = barWidth(missP50 && missP50 * 1000, 5000);
    el.latMissP90.textContent = fmtSeconds(missP90); el.latMissP90Bar.style.width = barWidth(missP90 && missP90 * 1000, 5000);
    el.latMissP99.textContent = fmtSeconds(missP99); el.latMissP99Bar.style.width = barWidth(missP99 && missP99 * 1000, 5000);

    const embedP50 = estimatePercentile(parsed, 'nexusai_embed_latency_seconds', { backend: activeBackend }, 0.50);
    const embedP90 = estimatePercentile(parsed, 'nexusai_embed_latency_seconds', { backend: activeBackend }, 0.90);
    const embedP99 = estimatePercentile(parsed, 'nexusai_embed_latency_seconds', { backend: activeBackend }, 0.99);
    el.latEmbedP50.textContent = fmtSeconds(embedP50); el.latEmbedP50Bar.style.width = barWidth(embedP50 && embedP50 * 1000, 500);
    el.latEmbedP90.textContent = fmtSeconds(embedP90); el.latEmbedP90Bar.style.width = barWidth(embedP90 && embedP90 * 1000, 500);
    el.latEmbedP99.textContent = fmtSeconds(embedP99); el.latEmbedP99Bar.style.width = barWidth(embedP99 && embedP99 * 1000, 500);

    renderSimHistogram(parsed);

    const allowed  = sumMetric(parsed, 'nexusai_rate_limit_allowed_total');
    const rejected = sumMetric(parsed, 'nexusai_rate_limit_rejected_total');
    const rlTotal  = allowed + rejected || 1;
    const passPct  = ((allowed / rlTotal) * 100).toFixed(1);
    el.rateLimitAllowed.textContent  = fmtNum(allowed);
    el.rateLimitRejected.textContent = fmtNum(rejected);
    el.rateLimitPct.textContent      = `${passPct}%`;
    el.rateLimitFill.style.width     = `${passPct}%`;

    const evictions     = sumMetric(parsed, 'nexusai_cache_evictions_total');
    const warmupEntries = sumMetric(parsed, 'nexusai_cache_warmup_entries_total');
    const warmupRuns    = sumMetric(parsed, 'nexusai_cache_warmup_runs_total');

    document.getElementById('monEvictions').textContent     = fmtNum(evictions);
    document.getElementById('monWarmupEntries').textContent = fmtNum(warmupEntries);
    document.getElementById('monWarmupRuns').textContent    = `${fmtNum(warmupRuns)} runs`;

    try {
      const statsRes = await fetch(`${API_BASE}/api/v1/cache/stats`, {
        headers: { 'X-API-Key': el.apiKey.value.trim() },
      });
      if (statsRes.ok) {
        const stats = await statsRes.json();
        el.monStorageBackend.textContent = (stats.storage_backend || '—').toUpperCase();
        el.cacheEntriesGauge.textContent = stats.total_entries;

        const maxEntries = stats.max_entries || 500;
        const pct = maxEntries > 0 ? ((stats.total_entries / maxEntries) * 100).toFixed(1) : 0;
        document.getElementById('monCapacityPct').textContent = `${pct}%`;
        document.getElementById('monCapacitySub').textContent = `${stats.total_entries} of ${maxEntries} max`;

        renderTTLBreakdown(stats.ttl_category_counts || {}, stats.total_entries);
        renderTopEntries((stats.entries || []).slice(0, 5));
      }
    } catch { /* non-critical */ }

    el.lastRefreshLabel.textContent = `Updated ${new Date().toLocaleTimeString()}`;
  } catch (err) {
    el.rawMetrics.textContent = `Could not reach /api/v1/metrics\n\n${err}`;
  }
}

function applyMetricsFilter() {
  const q = (el.metricsFilter?.value || '').toLowerCase().trim();
  if (!_rawPrometheusText) return;
  const lines = _rawPrometheusText.split('\n');
  const filtered = q ? lines.filter(l => l.toLowerCase().includes(q)) : lines;
  el.rawMetrics.textContent = filtered.join('\n') || '(no matching metrics)';
}

el.metricsFilter?.addEventListener('input', applyMetricsFilter);
el.refreshMetricsBtn?.addEventListener('click', refreshMonitoring);

const TTL_COLORS = { factual: '#059669', technical: '#4f46e5', general: '#71717a' };
const TTL_LABELS = { factual: 'Factual (24h)', technical: 'Technical (6h)', general: 'General (1h)' };

function renderTTLBreakdown(counts, total) {
  const target = document.getElementById('ttlBreakdown');
  if (!target) return;
  if (!total || Object.keys(counts).length === 0) {
    target.innerHTML = '<div class="empty-state">No entries cached yet.</div>';
    return;
  }
  target.innerHTML = Object.entries(TTL_LABELS).map(([key, label]) => {
    const count = counts[key] || 0;
    const pct   = total > 0 ? ((count / total) * 100).toFixed(1) : 0;
    const color = TTL_COLORS[key];
    return `
      <div class="ttl-row">
        <div class="ttl-row-header">
          <span class="ttl-dot" style="background:${color}"></span>
          <span class="ttl-name">${label}</span>
          <span class="ttl-count">${count}</span>
        </div>
        <div class="ttl-bar-track">
          <div class="ttl-bar-fill" style="width:${pct}%;background:${color}"></div>
        </div>
      </div>`;
  }).join('');
}

function renderTopEntries(entries) {
  const target = document.getElementById('topEntriesList');
  if (!target) return;
  if (!entries || entries.length === 0) {
    target.innerHTML = '<div class="empty-state">No entries cached yet.</div>';
    return;
  }
  target.innerHTML = entries.map((item, i) => `
    <div class="top-entry-item">
      <div class="top-entry-rank">#${i + 1}</div>
      <div class="top-entry-body">
        <div class="top-entry-prompt">${esc(item.prompt)}</div>
        <div class="top-entry-meta">
          <span>${esc(item.ttl_category || 'general')}</span>
          <span>${item.access_count} hits</span>
          <span>${item.expires_in_seconds}s left</span>
        </div>
      </div>
    </div>
  `).join('');
}

el.warmCacheBtn?.addEventListener('click', async () => {
  el.warmCacheBtn.disabled = true;
  el.warmCacheBtn.textContent = 'Warming…';
  el.warmStatus.textContent = '';
  try {
    const res = await fetch(`${API_BASE}/api/v1/cache/warm`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-Key': el.apiKey.value.trim() },
      body: JSON.stringify({ provider: 'mock', model: 'nexus-mock-v1' }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || 'Warm-up failed');
    el.warmStatus.textContent = `Stored ${data.stored} entries (${data.elapsed_ms} ms)`;
    el.warmStatus.className = 'warm-status text-hit';
    await refreshCacheStats();
    await refreshMonitoring();
  } catch (err) {
    el.warmStatus.textContent = err.message;
    el.warmStatus.className = 'warm-status text-danger';
  } finally {
    el.warmCacheBtn.disabled = false;
    el.warmCacheBtn.textContent = 'Run Warm-up';
  }
});

/* ════════════════════════════════════════════
   Admin Panel
════════════════════════════════════════════ */
async function refreshAdminPanel() {
  const adminKey = el.adminApiKey.value.trim();
  if (!adminKey) {
    showToast('Enter an admin API key to load keys and audit logs.', 'warn');
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/stats`, {
      headers: { 'X-API-Key': adminKey },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Failed to load admin stats');
    }
    const data = await res.json();
    el.adminTotalKeys.textContent    = data.total_active_keys || 0;
    el.adminTotalTenants.textContent = data.total_tenants || 0;
    el.adminAuditEvents.textContent  = data.audit_events_today || 0;
    renderAdminKeys(data.keys || []);
    await refreshAuditLog();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function renderAdminKeys(keys) {
  if (!keys || keys.length === 0) {
    el.adminKeysList.innerHTML = '<div class="empty-state">No API keys found.</div>';
    return;
  }

  el.adminKeysList.innerHTML = keys.map(key => {
    const reqPct = key.quota_pct_requests || 0;
    const tokPct = key.quota_pct_tokens || 0;
    const prefix = key.key_preview.split('…')[0];
    return `
      <div class="admin-key-card">
        <div class="admin-key-header">
          <div class="admin-key-name">${esc(key.name)}</div>
          <span class="status-badge ${key.is_active ? 'hit' : 'bypass'}">${key.is_active ? 'Active' : 'Revoked'}</span>
        </div>
        <div class="admin-key-meta">
          <span>Key: ${esc(key.key_preview)}</span>
          <span>Role: ${esc(key.role)}</span>
          <span>Tenant: ${esc(key.tenant_id || 'default')}</span>
        </div>
        <div class="admin-quota-section">
          <div class="admin-quota-item">
            <div class="admin-quota-label">Requests: ${key.requests_used} / ${key.requests_limit || '∞'}</div>
            <div class="admin-quota-bar-track"><div class="admin-quota-bar-fill" style="width:${Math.min(100, reqPct)}%"></div></div>
            <div class="admin-quota-pct">${reqPct.toFixed(1)}%</div>
          </div>
          <div class="admin-quota-item">
            <div class="admin-quota-label">Tokens: ${key.tokens_used} / ${key.tokens_limit || '∞'}</div>
            <div class="admin-quota-bar-track"><div class="admin-quota-bar-fill" style="width:${Math.min(100, tokPct)}%"></div></div>
            <div class="admin-quota-pct">${tokPct.toFixed(1)}%</div>
          </div>
        </div>
        <div class="admin-key-actions">
          <button type="button" class="btn btn-outline btn-xs admin-usage-btn" data-key="${esc(prefix)}">Inspect Usage</button>
          ${key.is_active ? `<button type="button" class="btn btn-danger btn-xs admin-revoke-btn" data-key="${esc(prefix)}">Revoke</button>` : ''}
        </div>
      </div>`;
  }).join('');

  el.adminKeysList.querySelectorAll('.admin-revoke-btn').forEach(btn => {
    btn.addEventListener('click', () => handleRevokeClick(btn));
  });
  el.adminKeysList.querySelectorAll('.admin-usage-btn').forEach(btn => {
    btn.addEventListener('click', () => showKeyUsage(btn.dataset.key));
  });
}

async function handleRevokeClick(btn) {
  if (btn.dataset.confirming !== '1') {
    btn.dataset.confirming = '1';
    btn.textContent = 'Confirm Revoke';
    setTimeout(() => {
      if (btn.isConnected && btn.dataset.confirming === '1') {
        btn.dataset.confirming = '';
        btn.textContent = 'Revoke';
      }
    }, 3500);
    return;
  }

  const adminKey = el.adminApiKey.value.trim();
  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/keys/${encodeURIComponent(btn.dataset.key)}`, {
      method: 'DELETE',
      headers: { 'X-API-Key': adminKey },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Failed to revoke key');
    }
    showToast('API key revoked', 'success');
    await refreshAdminPanel();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function showKeyUsage(keyId) {
  const adminKey = el.adminApiKey.value.trim();
  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/keys/${encodeURIComponent(keyId)}/usage`, {
      headers: { 'X-API-Key': adminKey },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Failed to load usage');
    }
    const d = await res.json();
    showToast(
      `${d.name} (${d.tenant_id}): ${d.requests_used}/${d.requests_limit || '∞'} reqs, ${d.tokens_used}/${d.tokens_limit || '∞'} tokens`,
      'info'
    );
  } catch (err) {
    showToast(err.message, 'error');
  }
}

el.createKeyBtn.addEventListener('click', async () => {
  const adminKey = el.adminApiKey.value.trim();
  const name = el.newKeyName.value.trim();
  if (!adminKey) { showToast('Enter admin API key first.', 'warn'); return; }
  if (!name)     { showToast('Key name is required.', 'warn'); return; }

  const body = {
    name,
    role: el.newKeyRole.value,
    tenant_id: el.newKeyTenant.value.trim() || 'default',
    quota_requests: parseInt(el.newKeyQuotaReq.value, 10) || null,
    quota_tokens: parseInt(el.newKeyQuotaToken.value, 10) || null,
    description: el.newKeyDesc.value.trim() || '',
  };

  el.createKeyBtn.disabled = true;
  el.createKeyBtn.textContent = 'Creating…';

  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/keys`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-Key': adminKey },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || 'Failed to create key');
    }

    const data = await res.json();
    el.createKeyResult.classList.remove('hidden');
    el.createKeyResult.innerHTML = `
      <div class="admin-success-box">
        <div class="admin-success-title">API Key Created</div>
        <div class="admin-success-key">
          <code>${esc(data.key)}</code>
          <button type="button" class="btn btn-outline btn-xs admin-copy-btn" data-text="${esc(data.key)}">Copy Key</button>
        </div>
        <div class="admin-success-warning">Store this key now — the full secret is not retrievable later.</div>
      </div>`;

    el.createKeyResult.querySelector('.admin-copy-btn').addEventListener('click', async function() {
      await navigator.clipboard.writeText(this.dataset.text);
      showToast('New API key copied', 'success');
    });

    el.newKeyName.value = '';
    el.newKeyTenant.value = '';
    el.newKeyQuotaReq.value = '';
    el.newKeyQuotaToken.value = '';
    el.newKeyDesc.value = '';

    await refreshAdminPanel();
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    el.createKeyBtn.disabled = false;
    el.createKeyBtn.textContent = 'Create API Key';
  }
});

async function refreshAuditLog() {
  const adminKey = el.adminApiKey.value.trim();
  if (!adminKey) return;

  const tenantFilter = el.auditFilterTenant?.value.trim() || '';
  const eventFilter  = el.auditFilterEvent?.value.trim() || '';

  try {
    const params = new URLSearchParams({ limit: '50' });
    if (tenantFilter) params.append('tenant_id', tenantFilter);
    if (eventFilter)  params.append('event_type', eventFilter);

    const res = await fetch(`${API_BASE}/api/v1/admin/audit?${params}`, {
      headers: { 'X-API-Key': adminKey },
    });
    if (!res.ok) return;
    const data = await res.json();
    renderAuditLog(data.entries || []);
  } catch { /* non-critical */ }
}

function renderAuditLog(entries) {
  if (!entries || entries.length === 0) {
    el.adminAuditList.innerHTML = '<div class="empty-state">No audit entries found.</div>';
    return;
  }

  el.adminAuditList.innerHTML = entries.map(entry => {
    const ts = new Date(entry.timestamp * 1000).toLocaleString();
    const cls = entry.event_type === 'key_created' ? 'text-hit'
              : entry.event_type === 'key_revoked' ? 'text-danger'
              : entry.event_type === 'quota_exceeded' ? 'text-warn'
              : '';
    return `
      <div class="admin-audit-entry">
        <div class="admin-audit-header">
          <span class="admin-audit-event ${cls}">${esc(entry.event_type)}</span>
          <span class="admin-audit-time">${ts}</span>
        </div>
        <div class="admin-audit-detail">${esc(entry.detail || '—')}</div>
        <div class="admin-audit-meta">
          <span>Tenant: ${esc(entry.tenant_id || 'n/a')}</span>
          <span>Key: ${esc(entry.api_key || 'n/a')}</span>
          <span>${esc(entry.method || '')} ${esc(entry.endpoint || '')}</span>
        </div>
      </div>`;
  }).join('');
}

el.clearAuditBtn?.addEventListener('click', async () => {
  if (el.clearAuditBtn.dataset.confirming !== '1') {
    el.clearAuditBtn.dataset.confirming = '1';
    el.clearAuditBtn.textContent = 'Confirm Clear';
    setTimeout(() => {
      if (el.clearAuditBtn.dataset.confirming === '1') {
        el.clearAuditBtn.dataset.confirming = '';
        el.clearAuditBtn.textContent = 'Clear Log';
      }
    }, 3500);
    return;
  }
  el.clearAuditBtn.dataset.confirming = '';
  el.clearAuditBtn.textContent = 'Clear Log';

  const adminKey = el.adminApiKey.value.trim();
  if (!adminKey) { showToast('Enter admin API key first.', 'warn'); return; }

  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/audit`, {
      method: 'DELETE',
      headers: { 'X-API-Key': adminKey },
    });
    if (!res.ok) throw new Error('Failed to clear audit log');
    await refreshAuditLog();
    showToast('Audit log cleared', 'success');
  } catch (err) {
    showToast(err.message, 'error');
  }
});

el.refreshAdminBtn?.addEventListener('click', refreshAdminPanel);
el.applyAuditFilters?.addEventListener('click', refreshAuditLog);

/* ════════════════════════════════════════════
   Bootstrap & Background Polling (20s)
════════════════════════════════════════════ */
checkGatewayHealth();
refreshCacheStats();

setInterval(() => {
  checkGatewayHealth();
  refreshCacheStats();
  const monTab = document.getElementById('tab-monitoring');
  if (monTab && monTab.classList.contains('active')) refreshMonitoring();
}, 20000);
