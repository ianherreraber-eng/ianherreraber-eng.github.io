// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// --- 1. TERMINAL INTERACTIVA (usando textContent para prevenir XSS) ---
const terminalForm = document.getElementById('terminal-form');
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

const COMMANDS = {
  help: 'Comandos: whoami, stack, projects, contact, clear',
  whoami: 'Ian Herrera Bermudez — Ing. en Sistemas | Cloud DevOps & Blue Team',
  stack: 'Linux, Bash, Docker, UFW/Fail2Ban, GitHub Actions, Python, C#, ServiceNow',
  projects: '1) Home Lab IaC (OptiPlex 780)  2) DataCore Engine (C#)  3) Python ETL  4) CI/CD Web',
  contact: 'Usa el formulario de abajo o conecta vía GitHub / LinkedIn.'
};

function appendLine(text, className = 'term-line') {
  const p = document.createElement('p');
  p.className = className;
  p.textContent = text;
  terminalOutput.appendChild(p);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

terminalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const cmd = terminalInput.value.trim().toLowerCase();
  if (!cmd) return;

  appendLine(`$ ${cmd}`, 'term-line accent');

  if (cmd === 'clear') {
    terminalOutput.textContent = '';
  } else if (COMMANDS[cmd]) {
    appendLine(COMMANDS[cmd]);
  } else {
    appendLine(`Comando no encontrado: "${cmd}". Escribe "help".`, 'term-line muted');
  }

  terminalInput.value = '';
});

// --- 2. FILTRO DE PROYECTOS ---
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

// --- 3. MODAL DE DETALLE TÉCNICO ---
const PROJECTS_DATA = {
  homelab: {
    tag: 'Linux · Docker · Python · GitHub Actions',
    title: 'Home Lab IaC & Hardening — OptiPlex 780',
    desc: 'Servidor headless en hardware reciclado (3 GB RAM) automatizado con scripts modulares en Bash, hardening de SSH/UFW/Fail2Ban, contenedores Docker con límites estrictos (<400 MB), monitoreo en Python puro con alertas por webhook de Discord vía Cron y pipeline CI (ShellCheck + Docker Compose).',
    code: `# Stack ligero con límites de RAM (docker-compose.yml)
services:
  uptime-kuma:
    mem_limit: 256m
  dozzle:
    mem_limit: 64m
  nginx:
    mem_limit: 64m

# Monitoreo automatizado vía /etc/cron.d/homelab-healthcheck
*/30 * * * * python3 scripts/monitoring/healthcheck.py`,
    repo: 'https://github.com/ianherreraber-eng/homelab-optiplex780'
  },
  datacore: {
    tag: 'C# · .NET · Estructuras de Datos',
    title: 'DataCore Engine v4.0',
    desc: 'Motor de base de datos en memoria construido en C# sin colecciones genéricas prefabricadas. Implementa listas enlazadas simples para almacenamiento dinámico, algoritmos de ordenamiento personalizados y búsqueda binaria sobre índices ordenados para consultas en tiempo O(log n).',
    code: `// Consulta indexada en O(log n) sobre registros ordenados
public Record? FindById(int targetId)
{
    int left = 0, right = _index.Length - 1;
    while (left <= right)
    {
        int mid = left + (right - left) / 2;
        if (_index[mid].Id == targetId) return _index[mid];
        if (_index[mid].Id < targetId) left = mid + 1;
        else right = mid - 1;
    }
    return null;
}`,
    repo: 'https://github.com/ianherreraber-eng/Data_Core'
  },
  'python-auto': {
    tag: 'Python · pandas · openpyxl · ETL',
    title: 'Automatización de Reportes y Conciliación',
    desc: 'Flujo automatizado en Python para procesos de auditoría y conciliación operativa. Normaliza claves y tipos de datos entre múltiples fuentes Excel, ejecuta cruces relacionales (left/outer join) para aislar registros faltantes o duplicados y exporta reportes limpios listos para entrega.',
    code: `import pandas as pd

# Normalización de claves y cruce de fuentes
base = pd.read_excel("inventario_base.xlsx")
proveedor = pd.read_excel("reporte_externo.xlsx")

base["clave"] = base["clave"].astype(str).str.strip()
proveedor["clave"] = proveedor["clave"].astype(str).str.strip()

conciliado = base.merge(proveedor, on="clave", how="outer", indicator=True)
conciliado.to_excel("reporte_conciliado.xlsx", index=False)`,
    repo: null
  },
  'cicd-web': {
    tag: 'GitHub Actions · Netlify · HTTP Security',
    title: 'Portafolio con CI/CD y Hardening HTTP',
    desc: 'Arquitectura web estática y modular sin frameworks pesados, con terminal interactiva protegida contra XSS (textContent), pipeline de validación en GitHub Actions y despliegue automático en Netlify con cabeceras de seguridad endurecidas.',
    code: `# Cabeceras de seguridad en netlify.toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Strict-Transport-Security = "max-age=31536000; includeSubDomains"`,
    repo: 'https://github.com/ianherreraber-eng/ianherreraber-eng.github.io'
  }
};

const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('.open-modal').forEach((btn) => {
  btn.addEventListener('click', () => {
    const data = PROJECTS_DATA[btn.dataset.project];
    if (!data) return;

    document.getElementById('modal-tag').textContent = data.tag;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-desc').textContent = data.desc;
    document.getElementById('modal-code').textContent = data.code;
    const repoBtn = document.getElementById('modal-repo');
    if (data.repo) {
      repoBtn.href = data.repo;
      repoBtn.textContent = 'Ver repositorio en GitHub';
      repoBtn.className = 'btn btn-primary';
      repoBtn.style.pointerEvents = 'auto';
      repoBtn.setAttribute('target', '_blank');
    } else {
      repoBtn.removeAttribute('href');
      repoBtn.textContent = 'Código privado (entorno corporativo)';
      repoBtn.className = 'btn btn-ghost';
      repoBtn.style.pointerEvents = 'none';
      repoBtn.removeAttribute('target');
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
const msgInput = document.getElementById('message');
const charCount = document.getElementById('char-count');

if (msgInput && charCount) {
  msgInput.addEventListener('input', () => {
    charCount.textContent = `${msgInput.value.length} / 1500`;
  });
}