const { spawn } = require("child_process");
const path = require("path"), fs = require("fs"), os = require("os"), http = require("http");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "vf-"));
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=9228", "--user-data-dir=" + profile, "--no-first-run", "about:blank"], { stdio: "ignore", detached: true });

async function getPageTarget() {
  for (let i = 0; i < 60; i++) {
    await sleep(400);
    try {
      const list = await new Promise((res, rej) => {
        let body = "";
        http.get("http://127.0.0.1:9228/json", (r) => {
          r.on("data", (d) => (body += d));
          r.on("end", () => res(JSON.parse(body)));
        }).on("error", rej);
      });
      const t = list.find((x) => x.type === "page");
      if (t) return t;
    } catch {}
  }
  throw new Error("no devtools target");
}

(async () => {
  const target = await getPageTarget();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let idc = 0;
  const pending = new Map();
  ws.addEventListener("message", (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
  });
  const openGate = new Promise((res, rej) => {
    ws.addEventListener("open", res);
    ws.addEventListener("error", () => rej(new Error("ws error")));
  });
  async function send(method, params = {}) {
    await openGate;
    const id = ++idc;
    return new Promise((res) => {
      pending.set(id, res);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  const ev = (expr) => send("Runtime.evaluate", { expression: expr, returnByValue: true }).then((r) => r.result.value);

  const PROBE = `(() => {
    const f = document.querySelector(".footer");
    const bar = document.querySelector(".footer-bar");
    const csF = getComputedStyle(f);
    const csBar = getComputedStyle(bar);
    const links = [...document.querySelectorAll(".footer a")].map((a) => ({
      text: a.textContent.trim(),
      href: a.getAttribute("href"),
      target: a.target || null,
      rel: a.rel || null,
      aria: a.getAttribute("aria-label"),
    }));
    const r = bar.getBoundingClientRect();
    return {
      footerBg: csF.backgroundColor,
      borderTop: csF.borderTopWidth + " " + csF.borderTopStyle + " " + csF.borderTopColor,
      barDirection: csBar.flexDirection,
      barAlign: csBar.alignItems,
      barPadding: csBar.padding,
      barSize: [Math.round(r.width), Math.round(r.height)],
      copySize: getComputedStyle(document.querySelector(".footer-copy")).fontSize,
      linkSize: getComputedStyle(document.querySelector(".footer-link")).fontSize,
      links,
      scrollW: document.documentElement.scrollWidth,
      absTop: Math.round(f.getBoundingClientRect().top + window.scrollY),
      footH: f.offsetHeight,
    };
  })()`;

  // desktop
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://localhost:5173" });
  await sleep(4500);
  const desktop = await ev(PROBE);
  console.log("DESKTOP", JSON.stringify(desktop));
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: desktop.footH + 60, deviceScaleFactor: 1, mobile: false });
  await sleep(500);
  const shot1 = await send("Page.captureScreenshot", { format: "png" });
  fs.mkdirSync("check-shots", { recursive: true });
  fs.writeFileSync("check-shots/footer-desktop.png", Buffer.from(shot1.data, "base64"));

  // mobile
  await send("Emulation.setDeviceMetricsOverride", { width: 360, height: 780, deviceScaleFactor: 1, mobile: true });
  await send("Page.reload");
  await sleep(4500);
  const mobile = await ev(PROBE);
  console.log("MOBILE", JSON.stringify(mobile));
  await send("Emulation.setDeviceMetricsOverride", { width: 360, height: mobile.footH + 60, deviceScaleFactor: 1, mobile: true });
  await sleep(500);
  const shot2 = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync("check-shots/footer-mobile.png", Buffer.from(shot2.data, "base64"));

  ws.close();
  await sleep(1500);
  try { process.kill(chrome.pid); } catch {}
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  process.exit(0);
})().catch((e) => {
  console.error("FAILED", e.message);
  try { process.kill(chrome.pid); } catch {}
  process.exitCode = 1;
});
