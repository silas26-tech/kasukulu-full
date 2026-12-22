// Kasukulu load test. Safe: it only opens the home page and two free status pages.
// It NEVER calls the AI, so it costs nothing in Gemini credits.
//
// Run:   node loadtest.mjs
// Other: node loadtest.mjs https://your-site.onrender.com 200
//        (second number = highest number of learners at the same time, default 100)

const target = (process.argv[2] || "https://kasukulu-full.onrender.com").replace(/\/$/, "");
const maxUsers = Math.max(5, Number(process.argv[3]) || 100);
const SECONDS_PER_STEP = 15;

const PATHS = ["/", "/api/health", "/api/me/allowance"];

function pct(sorted, p) {
  if (!sorted.length) return 0;
  return sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))];
}

async function step(users) {
  const end = Date.now() + SECONDS_PER_STEP * 1000;
  const times = [];
  let ok = 0;
  let bad = 0;
  const reasons = new Map();
  const note = (r) => reasons.set(r, (reasons.get(r) || 0) + 1);

  async function learner(i) {
    const device = (i.toString(16).padStart(8, "0") + "0".repeat(24)).slice(0, 32);
    while (Date.now() < end) {
      const path = PATHS[Math.floor(Math.random() * PATHS.length)];
      const t0 = performance.now();
      try {
        const res = await fetch(target + path, {
          headers: { "X-Kasukulu-Device": device },
          signal: AbortSignal.timeout(20000),
        });
        await res.arrayBuffer();
        times.push(performance.now() - t0);
        if (res.ok) ok++;
        else {
          bad++;
          note("HTTP " + res.status);
        }
      } catch (e) {
        bad++;
        note(e?.name === "TimeoutError" ? "timeout (20s)" : "cannot connect");
      }
      // A real learner reads for a moment before the next tap.
      await new Promise((r) => setTimeout(r, 300 + Math.random() * 700));
    }
  }

  await Promise.all(Array.from({ length: users }, (_, i) => learner(i)));
  times.sort((a, b) => a - b);
  const total = ok + bad;
  return {
    users,
    perSec: (total / SECONDS_PER_STEP).toFixed(1),
    p50: Math.round(pct(times, 50)),
    p95: Math.round(pct(times, 95)),
    failPct: total ? ((bad / total) * 100).toFixed(1) : "100.0",
    reasons: [...reasons.entries()].map(([k, v]) => `${k} x${v}`).join(", "),
  };
}

console.log(`Kasukulu load test on ${target}`);
console.log(`Each step runs ${SECONDS_PER_STEP} seconds. Press Ctrl+C to stop.\n`);

try {
  const warm = await fetch(target + "/api/health", { signal: AbortSignal.timeout(60000) });
  console.log(`Server answered (HTTP ${warm.status}). Starting.\n`);
} catch {
  console.log("Could not reach the site at all. Check your internet, or that the site is Live on Render.");
  process.exit(1);
}

const steps = [5, 10, 25, 50, 100, 200, 400].filter((n) => n <= maxUsers);
if (steps[steps.length - 1] !== maxUsers) steps.push(maxUsers);

console.log("learners | requests/sec | typical (ms) | slowest 5% (ms) | failed");
console.log("---------+--------------+--------------+-----------------+-------");
let lastGood = 0;
for (const n of steps) {
  const r = await step(n);
  console.log(
    `${String(r.users).padStart(8)} | ${r.perSec.padStart(12)} | ${String(r.p50).padStart(12)} | ${String(r.p95).padStart(15)} | ${r.failPct}%` +
      (r.reasons ? `  (${r.reasons})` : "")
  );
  const healthy = Number(r.failPct) < 1 && r.p95 < 3000;
  if (healthy) lastGood = n;
  else {
    console.log("\nThe site started struggling here, so I stopped.");
    break;
  }
}
console.log(
  lastGood
    ? `\nResult: it stayed healthy with about ${lastGood} learners tapping at the same time.`
    : "\nResult: it struggled even at the first step. If you are on Render's free plan, it may have been asleep. Run it again."
);
console.log("Note: this measures YOUR connection to the server too, so a slow PC or WiFi lowers the numbers.");
