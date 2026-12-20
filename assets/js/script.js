// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// --- 1. TERMINAL INTERACTIVA (usando textContent para prevenir XSS) ---
const terminalForm = document.getElementById('terminal-form');
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

const COMMANDS = {
  help: 'Comandos: whoami, stack, projects, contact, clear',
  whoami: 'Ian Herrera Bermudez — Ing. en Sistemas | Cloud DevOps & Blue Team',
  stack: 'Linux, Docker, GitHub Actions, Python (pandas), Bash, C#, ServiceNow',
  projects: '1) Home Lab Linux  2) DataCore Engine (C#)  3) Python Automation  4) CI/CD Web',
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
    tag: 'Linux · Docker · Blue Team',
    title: 'Home Lab & Hardening en Linux',
    desc: 'Servidor local dedicado para pruebas de administración Linux, contenedores Docker, respaldos programados con cron y endurecimiento de acceso SSH.',
    code: `# Ejemplo de hardening básico en /etc/ssh/sshd_config
PermitRootLogin no
PasswordAuthentication no
MaxAuthTries 3`,
    repo: 'https://github.com/ianherreraber-eng'
  },
  datacore: {
    tag: 'C# · Estructuras de Datos',
    title: 'DataCore Engine v4.0',
    desc: 'Motor de base de datos en memoria desarrollado en C# con listas enlazadas simples, ordenamiento personalizado y búsqueda binaria indexada.',
    code: `// Búsqueda binaria sobre índice ordenado
int idx = engine.BinarySearchIndex(targetId);`,
    repo: 'https://github.com/ianherreraber-eng'
  },
  'python-auto': {
    tag: 'Python · pandas · openpyxl',
    title: 'Automatización de Reportes y Conciliación',
    desc: 'Pipeline en Python que cruza hojas de cálculo, detecta discrepancias y exporta reportes formateados listos para entrega.',
    code: `import pandas as pd
df = pd.read_excel("entrada.xlsx").drop_duplicates()
df.to_excel("reporte_limpio.xlsx", index=False)`,
    repo: 'https://github.com/ianherreraber-eng'
  },
  'cicd-web': {
    tag: 'GitHub Actions · Netlify · HTTP',
    title: 'Portafolio con CI/CD y Hardening HTTP',
    desc: 'Sitio estático modular con validación automática en cada push y cabeceras de seguridad CSP, HSTS y X-Frame-Options.',
    code: `[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"`,
    repo: 'https://github.com/ianherreraber-eng'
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
    document.getElementById('modal-repo').href = data.repo;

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