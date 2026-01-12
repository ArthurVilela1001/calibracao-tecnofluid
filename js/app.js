/* ---------- MODELOS ---------- */

const TVT_MODELOS = {
  "TVT-010": [2.5, 25, 12.5],
  "TVT-011": [4, 40, 20],
  "TVT-012": [5, 50, 25],
  "TVT-015": [8, 83, 41.5],
  "TVT-019": [12, 113, 56.5],
  "TVT-025": [15, 230, 115],
  "TVT-032": [25, 358, 179],
  "TVT-037": [31, 491, 245.5],
  "TVT-050": [58, 866, 433],
  "TVT-062": [103, 1529, 764.5],
  "TVT-075": [150, 2395, 1197.5],
  "TVT-100": [304, 4711, 2355.5],
  "TVT-125": [540, 7583, 3791.5],
  "TVT-150": [780, 10809, 5404.5],
  "TVT-200": [1275, 18036, 9018]
};

const TVM_MODELOS = {
  "TVM-010": [2, 68, 34],
  "TVM-019": [5, 170, 85],
  "TVM-025": [9, 284, 142],
  "TVM-037": [20, 680, 340],
  "TVM-050": [35, 1176, 588],
  "TVM-062": [55, 1832, 916],
  "TVM-075": [80, 2665, 1332.5],
  "TVM-100": [141, 4665, 2332.5],
  "TVM-150": [323, 10662, 5331],
  "TVM-200": [575, 18992, 9496],
  "TVM-250": [893, 29488, 14744],
  "TVM-300": [1282, 42316, 21158]
};

let instrumentoAtual = null;

/* ---------- TELAS ---------- */

function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach(t => t.style.display = "none");
  document.getElementById(id).style.display = "block";
}

mostrarTela("tela-home");

/* ---------- NAVEGAÇÃO ---------- */

function selecionarInstrumento(tipo) {
  instrumentoAtual = tipo;
  mostrarModelos(tipo);
  mostrarTela("modelos");
}

function voltarHome() {
  mostrarTela("tela-home");
}

/* ---------- MODELOS ---------- */

function mostrarModelos(tipo) {
  const container = document.getElementById("lista-modelos");
  container.innerHTML = "";

  const modelos = tipo === "TVT" ? TVT_MODELOS : TVM_MODELOS;

  for (const modelo in modelos) {
    const [min, max, media] = modelos[modelo];

    const btn = document.createElement("button");
    btn.innerHTML = `
      <strong>${modelo}</strong><br>
      Faixa: ${min} a ${max} LPM<br>
      Vazão média: ${media}
    `;

    btn.onclick = () => {
      resetarCalibracao();
      mostrarTela("calibracao");
    };

    container.appendChild(btn);
  }
}

/* ---------- CALIBRAÇÃO ---------- */

function calcular() {
  const vmi = parseFloat(document.getElementById("vmi").value);
  const vc = parseFloat(document.getElementById("vc").value);
  const resultado = document.getElementById("resultado");

  if (isNaN(vmi) || isNaN(vc)) {
    alert("Preencha VMI e VC corretamente");
    return;
  }

  const erro = (vmi - vc) / vc;
  const erroPct = erro * 100;

  document.getElementById("btnCalcular").style.display = "none";

  if (erro >= -0.005 && erro <= 0.005) {
    resultado.innerHTML = `
      <p>Erro: <b>${erroPct.toFixed(3)}%</b></p>
      <p><b>Erro dentro do limite ✅</b></p>
      <button onclick="novaBatelada()">Realizar nova batelada</button>
    `;
  } else {
    resultado.innerHTML = `
      <p>Erro: <b>${erroPct.toFixed(3)}%</b></p>
      <p><b>Erro fora do limite ❌</b></p>

      <label>Fator K atual</label>
      <input type="number" id="fatorK">

      <button onclick="calcularNovoK()">Calcular novo fator K</button>
    `;
  }
}

/* ---------- NOVO FATOR K ---------- */

function calcularNovoK() {
  const vmi = parseFloat(document.getElementById("vmi").value);
  const vc = parseFloat(document.getElementById("vc").value);
  const k = parseFloat(document.getElementById("fatorK").value);
  const resultado = document.getElementById("resultado");

  if (isNaN(k)) {
    alert("Informe o fator K atual");
    return;
  }

  const novoK = instrumentoAtual === "TVT"
    ? (vmi * k) / vc
    : (vc * k) / vmi;

  resultado.innerHTML += `
    <p><b>Novo fator K sugerido: ${novoK.toFixed(4)}</b></p>
    <button onclick="novaBatelada()">Realizar nova batelada</button>
  `;
}

/* ---------- NOVA BATELADA ---------- */

function novaBatelada() {
  resetarCalibracao();
}

/* ---------- RESET ---------- */

function resetarCalibracao() {
  document.getElementById("vmi").value = "";
  document.getElementById("vc").value = "";
  document.getElementById("resultado").innerHTML = "";
  document.getElementById("btnCalcular").style.display = "block";
}