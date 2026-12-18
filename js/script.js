/* ============================================================
   Dados dos perfis
============================================================ */
const PROFILES = [
  {
    key:"1", icon:"👤", name:"Básicos (Usuário)", sub:"Softwares comuns para qualquer usuário",
    apps:[
      {n:"Google Chrome", id:"Google.Chrome"},
      {n:"Mozilla Firefox", id:"Mozilla.Firefox"},
      {n:"Brave", id:"Brave.Brave"},
      {n:"7-Zip", id:"7zip.7zip"},
      {n:"WinRAR", id:"RARLab.WinRAR"},
      {n:"VLC", id:"VideoLAN.VLC"},
      {n:"Adobe Reader", id:"Adobe.Acrobat.Reader.64-bit"},
      {n:"Notepad++", id:"Notepad++.Notepad++"},
      {n:"PowerToys", id:"Microsoft.PowerToys"},
      {n:"Windows Terminal", id:"Microsoft.WindowsTerminal"},
      {n:"Everything", id:"voidtools.Everything"},
      {n:"ShareX", id:"ShareX.ShareX"}
    ]
  },
  {
    key:"2", icon:"🛠️", name:"Suporte de TI", sub:"Ferramentas comuns de suporte técnico",
    apps:[
      {n:"Sysinternals Suite", id:"Microsoft.Sysinternals"},
      {n:"Wireshark", id:"WiresharkFoundation.Wireshark"},
      {n:"PuTTY", id:"PuTTY.PuTTY"},
      {n:"RustDesk", id:"RustDesk.RustDesk"},
      {n:"AnyDesk", id:"AnyDesk.AnyDesk"},
      {n:"Navegadores (Chrome / Firefox)", id:"-"},
      {n:"Utilitários básicos", id:"-"}
    ]
  },
  {
    key:"3", icon:"🎨", name:"Dev Frontend", sub:"Ambiente para desenvolvimento frontend",
    apps:[
      {n:"Git", id:"Git.Git"},
      {n:"VS Code", id:"Microsoft.VisualStudioCode"},
      {n:"Windows Terminal", id:"Microsoft.WindowsTerminal"},
      {n:"Node.js LTS", id:"OpenJS.NodeJS.LTS"},
      {n:"Chrome / Firefox", id:"-"},
      {n:"Postman", id:"Postman.Postman"},
      {n:"Docker Desktop", id:"Docker.DockerDesktop"},
      {n:"GitHub CLI", id:"GitHub.cli"}
    ]
  },
  {
    key:"4", icon:"🧑‍💻", name:"Dev Backend", sub:"Ambiente completo para backend",
    apps:[
      {n:"Git", id:"Git.Git"},
      {n:"VS Code", id:"Microsoft.VisualStudioCode"},
      {n:"Windows Terminal", id:"Microsoft.WindowsTerminal"},
      {n:"Postman", id:"Postman.Postman"},
      {n:"Docker Desktop", id:"Docker.DockerDesktop"},
      {n:"Node.js LTS", id:"OpenJS.NodeJS.LTS"},
      {n:"Python 3.12", id:"Python.Python.3.12"},
      {n:"Java JDK 21", id:"Oracle.JDK.21"},
      {n:"DBeaver", id:"DBeaver.DBeaver"},
      {n:"GitHub CLI", id:"GitHub.cli"}
    ]
  },
  {
    key:"5", icon:"☁️", name:"DevOps / Infra", sub:"Ferramentas de infraestrutura e nuvem",
    apps:[
      {n:"Terraform", id:"Hashicorp.Terraform"},
      {n:"kubectl", id:"Kubernetes.kubectl"},
      {n:"Helm", id:"Helm.Helm"},
      {n:"Docker Desktop", id:"Docker.DockerDesktop"},
      {n:"GitHub CLI", id:"GitHub.cli"},
      {n:"AWS CLI", id:"Amazon.AWSCLI"},
      {n:"Azure CLI", id:"Microsoft.AzureCLI"},
      {n:"Google Cloud SDK", id:"Google.CloudSDK"},
      {n:"Windows Terminal", id:"Microsoft.WindowsTerminal"}
    ]
  }
];

/* ============================================================
   Render dos cards de perfis
============================================================ */
const profGrid = document.getElementById("profGrid");
PROFILES.forEach((p, idx) => {
  const card = document.createElement("div");
  card.className = "prof reveal";
  const tags = p.apps.map(a => `<span class="tag">${a.n}</span>`).join("");
  card.innerHTML = `
    <div class="prof-head">
      <span class="p-ico">${p.icon}</span>
      <span>
        <h3>${p.name}</h3>
        <span class="p-sub">${p.sub}</span>
      </span>
    </div>
    <div class="tags">${tags}</div>
    <div class="prof-foot">
      <span>${p.apps.length} pacotes no perfil</span>
      <span class="src">winget install</span>
    </div>`;
  profGrid.appendChild(card);
});

/* ============================================================
   Terminal interativo da demo
============================================================ */
const termBody = document.getElementById("termBody");
let busy = false;

const sleep = ms => new Promise(r => setTimeout(r, ms));

function line(html, cls = ""){
  const div = document.createElement("div");
  div.className = "t-line " + cls;
  div.innerHTML = html;
  termBody.appendChild(div);
  termBody.scrollTop = termBody.scrollHeight;
}

function row(key, label, act, disabled = false){
  const b = document.createElement("button");
  b.className = "t-row";
  b.dataset.act = act;
  b.dataset.key = key;
  b.disabled = disabled || busy;
  b.innerHTML = `<span class="k">${key})</span><span>${label}</span>`;
  termBody.appendChild(b);
  termBody.scrollTop = termBody.scrollHeight;
}

function renderMain(){
  termBody.innerHTML = "";
  line(`<span class="t-info">Windows Setup (Winget) - Menu Principal</span>`);
  line(`<span class="t-info">Selecione um perfil:</span>`);
  PROFILES.forEach(p => row(p.key, p.name, "profile:" + p.key));
  row("0", "Sair", "quit");
}

function renderSub(pi){
  const p = PROFILES[pi];
  line("");
  line(`<span class="t-info">── ${p.name} ──────────────</span>`);
  p.apps.forEach((a, i) => row(String(i + 1), `Instalar ${a.n}`, "app:" + pi + ":" + i));
  row("A", "Instalar TODOS", "all:" + pi);
  row("U", "Atualizar tudo", "upgrade");
  row("0", "Voltar", "back");
}

async function installApp(pi, ai, quiet){
  const p = PROFILES[pi], a = p.apps[ai];
  const cmd = a.id !== "-"
    ? `winget install --id ${a.id} --source winget -e --accept-package-agreements --accept-source-agreements`
    : `winget install "${a.n}" --source winget -e --accept-package-agreements --accept-source-agreements`;
  line(`<span class="prompt">PS&gt;</span> <span class="t-cmd">${cmd}</span>`);
  await sleep(420);
  line(`<span class="t-info">→ Buscando ${a.n} na fonte winget...</span>`);
  await sleep(360);
  line(`<span class="t-ok">✓ ${a.n} instalado com sucesso.</span>`);
  if(!quiet) await sleep(160);
}

async function installAll(pi){
  busy = true;
  const p = PROFILES[pi];
  line(`<span class="prompt">PS&gt;</span> <span class="t-cmd"># Instalar todos de: ${p.name}</span>`);
  await sleep(300);
  for(let i = 0; i < p.apps.length; i++){
    await installApp(pi, i, true);
  }
  line(`<span class="t-ok">✓ Todos os pacotes do perfil "${p.name}" foram processados.</span>`);
  busy = false;
}

async function upgradeAll(){
  busy = true;
  line(`<span class="prompt">PS&gt;</span> <span class="t-cmd">winget upgrade --all --source winget</span>`);
  await sleep(500);
  line(`<span class="t-info">→ Verificando atualizações disponíveis...</span>`);
  await sleep(420);
  const samples = ["Google Chrome", "VS Code", "Windows Terminal", "Docker Desktop"];
  for(const s of samples){
    line(`<span class="t-ok">✓ ${s} atualizado para a versão mais recente.</span>`);
    await sleep(220);
  }
  line(`<span class="t-ok">✓ Atualização em lote concluída.</span>`);
  busy = false;
}

termBody.addEventListener("click", async e => {
  const btn = e.target.closest(".t-row");
  if(!btn || btn.disabled || busy) return;
  const act = btn.dataset.act;

  if(act.startsWith("profile:")){
    busy = true;
    const pi = PROFILES.findIndex(p => p.key === act.split(":")[1]);
    termBody.querySelectorAll(".t-row").forEach(r => r.disabled = true);
    await sleep(180);
    busy = false;
    renderSub(pi);
  } else if(act.startsWith("app:")){
    busy = true;
    const [, pi, ai] = act.split(":");
    await installApp(Number(pi), Number(ai), false);
    busy = false;
  } else if(act.startsWith("all:")){
    await installAll(Number(act.split(":")[1]));
  } else if(act === "upgrade"){
    await upgradeAll();
  } else if(act === "back"){
    renderMain();
  } else if(act === "quit"){
    busy = true;
    termBody.querySelectorAll(".t-row").forEach(r => r.disabled = true);
    line("");
    line(`<span class="t-info">Sessão encerrada. Use "Reiniciar demo" para voltar ao menu.</span>`);
    busy = false;
  }
});

document.getElementById("termReset").addEventListener("click", renderMain);
renderMain();

/* ============================================================
   Copiar comandos
============================================================ */
document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    try{
      await navigator.clipboard.writeText(text);
    }catch(err){
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta);
      ta.select(); document.execCommand("copy"); ta.remove();
    }
    const span = btn.querySelector("span");
    const old = span.textContent;
    span.textContent = "Copiado!";
    btn.classList.add("done");
    setTimeout(() => { span.textContent = old; btn.classList.remove("done"); }, 1600);
  });
});

/* ============================================================
   Nav mobile + reveal + ano
============================================================ */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

const revealEls = document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add("visible"); io.unobserve(en.target); } });
  }, {threshold:.08, rootMargin:"0px 0px -40px 0px"});
  revealEls.forEach(el => io.observe(el));
  /* segurança: qualquer item não revelado após 2,5s entra visível */
  setTimeout(() => revealEls.forEach(el => el.classList.add("visible")), 2500);
} else {
  revealEls.forEach(el => el.classList.add("visible"));
}

document.getElementById("year").textContent = new Date().getFullYear();