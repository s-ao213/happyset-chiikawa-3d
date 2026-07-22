const toys = [
  { id: "toy-01", name: "古本屋のおきもの", character: "古本屋", modelPath: "./models/model-01.glb", description: "このおきものは『ちいかわ』に登場する古本屋が、マクドナルドのクルーとして働いている姿を表現したおきものです。" },
  { id: "toy-02", name: "モモンガのおきもの", character: "モモンガ", modelPath: "./models/model-02.glb", description: "このおきものは『ちいかわ』に登場するモモンガが、マクドナルドのクルーとして働いている姿を表現したおきものです。" },
  { id: "toy-03", name: "シーサーのおきもの", character: "シーサー", modelPath: "./models/model-03.glb", description: "このおきものは『ちいかわ』に登場するシーサーが、マクドナルドのマネージャー店員として働いている姿を表現したおきものです。" },
  { id: "toy-04", name: "うさぎのおきもの", character: "うさぎ", modelPath: "./models/model-04.glb", description: "このおきものは『ちいかわ』に登場するうさぎが、マクドナルドのクルーとして働いている姿を表現したおきものです。" }
];

const grid = document.querySelector("#toy-grid");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function makeCard(toy) {
  const card = document.createElement("article");
  card.className = "toy-card";
  card.id = toy.id;
  card.innerHTML = `
    <div class="toy-visual">
      <span class="phase">第2弾</span>
      <model-viewer src="${toy.modelPath}" alt="${toy.name}の3Dモデル" camera-controls touch-action="pan-y" camera-orbit="0deg 75deg auto" shadow-intensity="1" shadow-softness="1" exposure="1" interaction-prompt="none" ${reducedMotion ? "" : "auto-rotate"}></model-viewer>
      <span class="status" role="status">3Dモデルを読み込んでいます…</span>
      <span class="viewer-help" aria-hidden="true">ドラッグして360°回転できます</span>
    </div>
    <div class="toy-body">
      <h3>${toy.name}</h3><p>${toy.description}</p>
      <div class="controls" aria-label="${toy.name}の操作">
        <button class="control primary" type="button" data-action="rotate" aria-pressed="${!reducedMotion}">${reducedMotion ? "自動回転を開始" : "自動回転を停止"}</button>
        <button class="control" type="button" data-action="reset">正面へ戻す</button>
        <button class="control" type="button" data-action="zoom-in" aria-label="${toy.name}を拡大">＋ 拡大</button>
        <button class="control" type="button" data-action="zoom-out" aria-label="${toy.name}を縮小">− 縮小</button>
        <button class="control" type="button" data-action="fullscreen">大きく見る</button>
      </div>
    </div>`;
  wireCard(card, toy);
  return card;
}

function setZoom(viewer, factor) {
  try {
    const orbit = viewer.getCameraOrbit();
    const radius = Math.max(.05, orbit.radius * factor);
    viewer.cameraOrbit = `${orbit.theta}rad ${orbit.phi}rad ${radius}m`;
    viewer.jumpCameraToGoal();
  } catch (_) { /* 読み込み前の操作は無視し、ページ全体は維持する */ }
}

function wireCard(card, toy) {
  const viewer = card.querySelector("model-viewer");
  const status = card.querySelector(".status");
  viewer.addEventListener("load", () => status.classList.add("is-hidden"));
  viewer.addEventListener("error", () => {
    status.textContent = `${toy.name}の3Dモデルを表示できませんでした。ページを再読み込みしてください。`;
    status.classList.add("is-error");
  });
  card.querySelector(".controls").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "rotate") {
      const active = viewer.hasAttribute("auto-rotate");
      viewer.toggleAttribute("auto-rotate", !active);
      button.setAttribute("aria-pressed", String(!active));
      button.textContent = active ? "自動回転を開始" : "自動回転を停止";
    } else if (action === "reset") {
      viewer.cameraOrbit = "0deg 75deg auto";
      viewer.fieldOfView = "auto";
      viewer.jumpCameraToGoal();
    } else if (action === "zoom-in") setZoom(viewer, .78);
    else if (action === "zoom-out") setZoom(viewer, 1.28);
    else if (action === "fullscreen") openLargeViewer(toy);
  });
  viewer.addEventListener("camera-change", (event) => {
    if (event.detail?.source === "user-interaction" && viewer.hasAttribute("auto-rotate")) {
      viewer.removeAttribute("auto-rotate");
      const button = card.querySelector('[data-action="rotate"]');
      button.setAttribute("aria-pressed", "false");
      button.textContent = "自動回転を開始";
    }
  });
}

function openLargeViewer(toy) {
  const layer = document.createElement("div");
  layer.className = "model-dialog is-open";
  layer.setAttribute("role", "dialog");
  layer.setAttribute("aria-modal", "true");
  layer.setAttribute("aria-label", `${toy.name}を大きく表示`);
  layer.innerHTML = `<div class="model-dialog-bar"><strong>${toy.name}</strong><button type="button">閉じる ×</button></div><model-viewer src="${toy.modelPath}" alt="${toy.name}の拡大3Dモデル" camera-controls touch-action="pan-y" camera-orbit="0deg 75deg auto" shadow-intensity="1" exposure="1"></model-viewer>`;
  document.body.append(layer);
  document.body.classList.add("menu-open");
  const close = () => { layer.remove(); document.body.classList.remove("menu-open"); };
  layer.querySelector("button").addEventListener("click", close);
  layer.addEventListener("click", e => { if (e.target === layer) close(); });
  layer.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  layer.querySelector("button").focus();
}

try { toys.forEach(toy => grid.append(makeCard(toy))); }
catch (_) { grid.innerHTML = '<p class="notice">3D一覧の準備中に問題が発生しました。ページを再読み込みしてください。</p>'; }

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#global-nav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("is-open", !open);
});
nav.addEventListener("click", event => {
  if (event.target.matches("a")) { nav.classList.remove("is-open"); menuButton.setAttribute("aria-expanded", "false"); }
});
