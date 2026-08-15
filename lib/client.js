window.__ModuleLoader__.load({
	id: "dsh-matrix-theme",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		/* ────────────────────────────────────────────────────────────────
		 * dsh-matrix-theme — browser half.
		 *
		 * Pure side effect: injects a Matrix / cyberpunk stylesheet over the
		 * default design tokens (green-on-black palette, CRT scanlines,
		 * vignette) and mounts a subtle falling-glyph rain canvas overlay.
		 * Loaded `immediately` at boot, so the palette lands before the app
		 * paints its main UI.
		 * ──────────────────────────────────────────────────────────────── */

		const TAG_ID = "dsh-matrix-theme/styles";

		const STYLES = `
/* ── dsh-matrix-theme: Matrix / cyberpunk skin ─────────────────────── */

/* IME compatibility (2026-08-15, round 3): do NOT force color-scheme: dark.
   Chrome reports the page's color-scheme to the macOS text input system; with
   the built-in Pinyin IME the native candidate window fails to render when the
   page reports dark (broken on this Chrome/macOS combo even when the OS itself
   is dark). The Matrix dark look is preserved via the token palette below —
   the page just reports light to the IME/native widgets. */

/* Force the Matrix dark palette no matter which preference the app resolved
   (light or dark): both selectors are covered, all declarations are
   !important, and the style tag is appended after the app's own CSS. */
body, body[data-ds-dark-theme] {
  /* IME-safe: no color-scheme override (see :root comment above). */
  background-color: #030610 !important;
  background-image:
    radial-gradient(1100px 750px at 28% 22%, rgba(38, 68, 150, 0.22), transparent 62%),
    radial-gradient(950px 700px at 74% 68%, rgba(96, 50, 160, 0.18), transparent 62%),
    radial-gradient(800px 600px at 55% 45%, rgba(16, 120, 140, 0.14), transparent 62%),
    radial-gradient(600px 500px at 86% 18%, rgba(20, 90, 60, 0.14), transparent 62%) !important;

  /* neutral-bluish: green-tinted blacks/grays for surfaces & text */
  --dsw-static-neutral-bluish-00: #f2f7f2 !important;
  --dsw-static-neutral-bluish-50: #d9e7dd !important;
  --dsw-static-neutral-bluish-60: #ccdcd2 !important;
  --dsw-static-neutral-bluish-75: #c0d6c9 !important;
  --dsw-static-neutral-bluish-100: #abcab6 !important;
  --dsw-static-neutral-bluish-150: #92baa3 !important;
  --dsw-static-neutral-bluish-200: #7aa98f !important;
  --dsw-static-neutral-bluish-300: #54836a !important;
  --dsw-static-neutral-bluish-400: #37694a !important;
  --dsw-static-neutral-bluish-500: #275233 !important;
  --dsw-static-neutral-bluish-600: #1a3d25 !important;
  --dsw-static-neutral-bluish-700: #122c1a !important;
  --dsw-static-neutral-bluish-750: #0e2415 !important;
  --dsw-static-neutral-bluish-800: #0a1c10 !important;
  --dsw-static-neutral-bluish-850: #08170d !important;
  --dsw-static-neutral-bluish-875: #07140b !important;
  --dsw-static-neutral-bluish-900: #06110a !important;
  --dsw-static-neutral-bluish-950: #040c07 !important;
  --dsw-static-neutral-bluish-1000: #030a06 !important;

  /* neutral: scrollbars & grays */
  --dsw-static-neutral-00: #ffffff !important;
  --dsw-static-neutral-50: #9cb5a5 !important;
  --dsw-static-neutral-100: #7d9c89 !important;
  --dsw-static-neutral-150: #557a63 !important;
  --dsw-static-neutral-200: #47694f !important;
  --dsw-static-neutral-250: #3f5c49 !important;
  --dsw-static-neutral-300: #35503f !important;
  --dsw-static-neutral-400: #2b4534 !important;
  --dsw-static-neutral-500: #223b2b !important;
  --dsw-static-neutral-550: #1a3322 !important;
  --dsw-static-neutral-600: #142b1b !important;
  --dsw-static-neutral-700: #0f2415 !important;
  --dsw-static-neutral-800: #0b1a0f !important;
  --dsw-static-neutral-850: #09150c !important;
  --dsw-static-neutral-900: #07100a !important;
  --dsw-static-neutral-1000: #000000 !important;

  /* deepseek brand → Matrix green */
  --dsw-static-deepseek-50: #e2f7ea !important;
  --dsw-static-deepseek-100: #c3eed6 !important;
  --dsw-static-deepseek-200: #9fe3bf !important;
  --dsw-static-deepseek-300: #66d49c !important;
  --dsw-static-deepseek-400: #2ee06f !important;
  --dsw-static-deepseek-450: #00e05c !important;
  --dsw-static-deepseek-500: #00cc4d !important;
  --dsw-static-deepseek-600: #00aa41 !important;
  --dsw-static-deepseek-700-delete: #008a35 !important;
  --dsw-static-deepseek-800: #0a6b2b !important;
  --dsw-static-deepseek-900: #0c4d20 !important;

  /* green: success → classic terminal green */
  --dsw-static-green-100: #d2f5df !important;
  --dsw-static-green-400: #46e37a !important;
  --dsw-static-green-500: #00ff41 !important;
  --dsw-static-green-900: #0d2b18 !important;

  /* red: errors stay neon */
  --dsw-static-red-50: #ffe9e9 !important;
  --dsw-static-red-100: #ffd4d4 !important;
  --dsw-static-red-400: #ff5c5c !important;
  --dsw-static-red-500: #ff3b3b !important;
  --dsw-static-red-600: #ff2222 !important;
  --dsw-static-red-900: #5c0e0e !important;

  /* amber: warnings stay neon */
  --dsw-static-amber-100: #fff3dd !important;
  --dsw-static-amber-400: #ffc35c !important;
  --dsw-static-amber-500: #ffb02e !important;
  --dsw-static-amber-600: #f59f00 !important;
  --dsw-static-amber-900: #3d2c0d !important;

  /* blue → teal/cyan (secondary accent) */
  --dsw-static-blue-50: #e0f7f5 !important;
  --dsw-static-blue-50p: #d6f3f1 !important;
  --dsw-static-blue-75: #c8efec !important;
  --dsw-static-blue-100: #b5e8e4 !important;
  --dsw-static-blue-300: #62d2cc !important;
  --dsw-static-blue-400: #2fbfb9 !important;
  --dsw-static-blue-450: #00b0aa !important;
  --dsw-static-blue-500: #009c96 !important;
  --dsw-static-blue-600: #00807b !important;
  --dsw-static-blue-800: #04514e !important;
  --dsw-static-blue-900: #063a38 !important;
  --dsw-static-blue-950: #062b2a !important;

  /* ── direct alias overrides ─────────────────────────────────────── */
  --dsw-alias-brand-primary: #00e05c !important;
  --dsw-alias-brand-text: #00e05c !important;
  --dsw-alias-brand-primary-invert: #04100a !important;
  --dsw-alias-brand-primary-new-colorprimary-new-color: #00cc4d !important;

  --dsw-alias-state-business-primary: #00e05c !important;
  --dsw-alias-state-business-tertiary: #0d2b18 !important;
  --dsw-alias-state-success-primary: #00ff41 !important;
  --dsw-alias-state-success-secondary: #46e37a !important;
  --dsw-alias-state-success-tertiary: #0d2b18 !important;

  --dsw-alias-button-primary-fill: #00cc4d !important;
  --dsw-alias-button-primary-hover: #12301c !important;
  --dsw-alias-button-primary-dimmed: #0b2415 !important;
  --dsw-alias-button-contrast-fill: #0f2b1a !important;
  --dsw-alias-button-info-fill: #00cc4d !important;
  --dsw-alias-button-info-hover: #00e05c !important;
  --dsw-alias-button-tool-bar-fill: rgba(0, 255, 65, 0.12) !important;
  --dsw-alias-button-tool-bar-hover: rgba(0, 255, 65, 0.20) !important;
  --dsw-alias-button-tool-bar-fill-invisible: rgba(0, 255, 65, 0.06) !important;

  --dsw-alias-interactive-bg-hover: rgba(0, 255, 65, 0.09) !important;
  --dsw-alias-interactive-bg-hover-accent: rgba(0, 255, 65, 0.16) !important;
  --dsw-alias-interactive-bg-active: rgba(0, 255, 65, 0.13) !important;
  --dsw-alias-interactive-bg-hover-danger: rgba(255, 34, 34, 0.14) !important;
  --dsw-alias-interactive-bg-hover-solid: #0a1c10 !important;

  --dsw-alias-border-l1: rgba(0, 255, 65, 0.10) !important;
  --dsw-alias-border-l2: rgba(0, 255, 65, 0.16) !important;
  --dsw-alias-border-l2-darkmode-thin: rgba(0, 255, 65, 0.10) !important;
  --dsw-alias-border-l3: rgba(0, 255, 65, 0.22) !important;
  --dsw-alias-border-l4: rgba(0, 255, 65, 0.30) !important;
  --dsw-alias-border-inverted: rgba(0, 255, 65, 0.16) !important;
  --dsw-alias-border-inverted2: rgba(0, 255, 65, 0.12) !important;

  --dsw-alias-bg-skeleton: rgba(0, 255, 65, 0.06) !important;
  --dsw-alias-bg-mask-1: rgba(0, 0, 0, 0.55) !important;
  --dsw-alias-bg-mask-2: rgba(0, 0, 0, 0.28) !important;
  --dsw-alias-bg-mask-3: rgba(0, 0, 0, 0.55) !important;

  --dsw-alias-toast-bg: #0f2b1a !important;
  --dsw-alias-tooltip-bg: #0f2b1a !important;

  --dsw-linear-gradient-think: linear-gradient(180deg, #07140c 20.19%, rgba(7, 20, 12, 0) 100%) !important;
  --dsw-linear-think-select: linear-gradient(180deg, #0c1f14 20.19%, rgba(12, 31, 20, 0) 100%) !important;

  --dsw-specific-bubble: #07140b !important;
  --dsw-specific-bubble-highlight: #0e2415 !important;
  --dsw-specific-input-major: #08170d !important;
  --dsw-specific-login-input: #06110a !important;
  --dsw-specific-selector: #0a1c10 !important;
  --dsw-specific-sidebar-fill: #06110a !important;
  --dsw-specific-sidebar-nav-item-active: #0e2415 !important;
  --dsw-specific-sidebar-nav-item-active-accent: #0a1c10 !important;
  --dsw-specific-sidebar-nav-item-hover: #07140b !important;
  --dsw-specific-tip: #0a1c10 !important;

  --dsh-scrollbar-thumb: #14502b !important;
  --dsh-scrollbar-thumb-hover: #1e6e3b !important;
  --dsh-scrollbar-width: 8px !important;
}

/* syntax highlighting → green terminal */
body[data-ds-dark-theme], body {
  --shiki-token-constant: #5effa8 !important;
  --shiki-token-string: #a5ffc0 !important;
  --shiki-token-comment: #4d6b57 !important;
  --shiki-token-keyword: #00ff9d !important;
  --shiki-token-parameter: #ffd9a0 !important;
  --shiki-token-function: #00e05c !important;
  --shiki-token-string-expression: #8ce99a !important;
  --shiki-token-punctuation: #9fb5a8 !important;
  --shiki-token-link: #4dff88 !important;
}

/* selection + caret */
::selection { background: rgba(0, 255, 65, 0.30) !important; color: #c9ffdd !important; }
input, textarea, [contenteditable="true"] { caret-color: #00ff41 !important; }

/* CRT scanlines over everything (pointer-transparent) */
body::after {
  content: "" !important;
  position: fixed !important;
  inset: 0 !important;
  z-index: 2147483000 !important;
  pointer-events: none !important;
  background: repeating-linear-gradient(0deg, rgba(0, 255, 65, 0.030) 0px, rgba(0, 255, 65, 0.030) 1px, transparent 1px, transparent 3px) !important;
}

/* soft CRT vignette */
body::before {
  content: "" !important;
  position: fixed !important;
  inset: 0 !important;
  z-index: 2147483001 !important;
  pointer-events: none !important;
  background: radial-gradient(ellipse at 50% 38%, transparent 58%, rgba(0, 0, 0, 0.30) 100%) !important;
}
`;

		/* ── Component switches (IME bisection + users who want a calmer look) ──
		   Read once at boot from localStorage key "dsh-matrix-theme" (JSON) or
		   the ?mfx= JSON query param (query wins). Flags:
		     palette   — inject the token stylesheet (colors/caret/selection)
		     attribute — force data-ds-dark-theme on <body>
		     overlays  — body::before/::after scanlines + vignette
		     canvases  — all decorative canvases
		   All default true. Example: localStorage.setItem('dsh-matrix-theme',
		     JSON.stringify({ canvases: false, overlays: false })) then refresh.
		   The active config is echoed in the tab title ([FX:...]) so you can
		   verify which combination is loaded. Setting any flag to false is
		   IME-diagnostic; see cordis.patch.yml. */
		function readFx() {
			const def = { palette: true, attribute: true, overlays: true, canvases: true };
			try {
				const q = new URLSearchParams(location.search);
				if (q.has("mfx")) return { ...def, ...JSON.parse(q.get("mfx")) };
				const s = localStorage.getItem("dsh-matrix-theme");
				if (s) return { ...def, ...JSON.parse(s) };
			} catch {}
			return def;
		}
		const FX = readFx();
		try {
			document.title = document.title + " [FX:" + JSON.stringify(FX) + "]";
		} catch {}

		function whenBody(fn) {
			if (typeof document !== "undefined" && document.body) {
				fn();
			} else if (typeof document !== "undefined") {
				document.addEventListener("DOMContentLoaded", fn);
			}
		}

		/* The skin is a dark look by design: force the app's dark alias
		   structure (`data-ds-dark-theme`) regardless of OS preference, and
		   keep it forced even if the user taps 浅色/跟随系统 in Appearance.
		   Skipped when FX.attribute is false (IME bisection). */
		function forceDarkTheme() {
			if (typeof document === "undefined") return;
			if (FX.attribute !== true) return;
			document.body.setAttribute("data-ds-dark-theme", "");
			if (typeof MutationObserver !== "undefined") {
				const observer = new MutationObserver(() => {
					if (!document.body.hasAttribute("data-ds-dark-theme")) {
						document.body.setAttribute("data-ds-dark-theme", "");
					}
				});
				observer.observe(document.body, { attributes: true, attributeFilter: ["data-ds-dark-theme"] });
			}
		}

		/* Hide the body::before/::after overlay pseudo-elements when
		   FX.overlays is false (IME bisection). */
		function applyOverlayDisable() {
			if (typeof document === "undefined" || FX.overlays === true) return;
			if (document.querySelector("style[data-plugin-css=" + JSON.stringify(TAG_ID + "/no-overlay") + "]") !== null) return;
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-matrix-theme";
			tag.dataset.pluginCss = TAG_ID + "/no-overlay";
			tag.textContent = "body::before, body::after { display: none !important; }";
			document.head.appendChild(tag);
		}

		function injectStyles() {
			if (typeof document === "undefined") return;
			if (document.querySelector("style[data-plugin-css=" + JSON.stringify(TAG_ID) + "]") !== null) return;
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-matrix-theme";
			tag.dataset.pluginCss = TAG_ID;
			tag.textContent = STYLES;
			document.head.appendChild(tag);
		}

		function mountMatrixRain() {
			if (typeof document === "undefined" || typeof window === "undefined") return;
			if (document.querySelector("canvas[data-matrix-rain]") !== null) return;
			if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			const canvas = document.createElement("canvas");
			canvas.setAttribute("data-matrix-rain", "");
			canvas.setAttribute("aria-hidden", "true");
			// Blend mode was originally `mix-blend-mode: screen`. It is kept off:
			// the visual effect is preserved via stacked alpha copies below (see
			// tick()), and it costs a large composited layer for no gain.
			canvas.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2147483004;opacity:0.30;";
			const g = canvas.getContext("2d");
			if (g === null) return;
			document.body.appendChild(canvas);
			const glyphs = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFXYZ<>$#@/";
			const fontSize = 11;
			let cols = 0;
			let drops = [];
			function resize() {
				const w = window.innerWidth;
				const h = window.innerHeight;
				const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
				canvas.width = Math.floor(w * dpr);
				canvas.height = Math.floor(h * dpr);
				g.setTransform(dpr, 0, 0, dpr, 0, 0);
				cols = Math.max(1, Math.floor(w / fontSize));
				drops = [];
				for (let i = 0; i < cols; i++) drops.push(Math.floor(Math.random() * -60));
			}
			function tick() {
				const w = window.innerWidth;
				const h = window.innerHeight;
				// No mix-blend-mode here: clearRect instead of the old black fade.
				// The black fade relied on `mix-blend-mode: screen` to stay
				// invisible; without the blend mode it would slowly paint a black
				// veil over the whole page. The rain trail is faked with stacked
				// alpha copies instead.
				g.clearRect(0, 0, w, h);
				g.font = fontSize + "px 'SF Mono', Menlo, Consolas, 'Courier New', monospace";
				for (let i = 0; i < cols; i++) {
					const ch = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
					const x = i * fontSize;
					const y = drops[i] * fontSize;
					g.fillStyle = "rgba(0, 255, 65, 0.95)";
					g.fillText(ch, x, y);
					g.fillStyle = "rgba(0, 255, 65, 0.42)";
					g.fillText(ch, x, y - fontSize);
					g.fillStyle = "rgba(0, 255, 65, 0.22)";
					g.fillText(ch, x, y - fontSize * 2);
					g.fillStyle = "rgba(0, 255, 65, 0.10)";
					g.fillText(ch, x, y - fontSize * 3);
					if (y > h && Math.random() > 0.975) drops[i] = 0;
					drops[i] += Math.random() < 0.06 ? 2 : 1;
				}
				window.requestAnimationFrame(tick);
			}
			window.addEventListener("resize", resize);
			resize();
			tick();
		}

		function mountGalaxy() {
			if (typeof document === "undefined" || typeof window === "undefined") return;
			if (document.querySelector("canvas[data-matrix-galaxy]") !== null) return;
			if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			const canvas = document.createElement("canvas");
			canvas.setAttribute("data-matrix-galaxy", "");
			canvas.setAttribute("aria-hidden", "true");
			// Blend mode was originally `mix-blend-mode: screen`; kept off — the
			// translucent nebulae/stars composite fine with normal blending.
			canvas.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2147483002;";
			const g = canvas.getContext("2d");
			if (g === null) return;
			document.body.appendChild(canvas);
			const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
			let W = 0;
			let H = 0;
			let cx = 0;
			let cy = 0;
			function resize() {
				W = window.innerWidth;
				H = window.innerHeight;
				canvas.width = Math.floor(W * dpr);
				canvas.height = Math.floor(H * dpr);
				g.setTransform(dpr, 0, 0, dpr, 0, 0);
				cx = W / 2;
				cy = H / 2;
			}
			window.addEventListener("resize", resize);
			resize();

			const t0 = Date.now();
			let rot = 0;

			const STARS = 520;
			const stars = [];
			const hues = ["255,255,255", "190,255,215", "160,215,255", "205,255,240", "255,235,190"];
			for (let i = 0; i < STARS; i++) {
				stars.push({
					x: Math.random(),
					y: Math.random(),
					r: 0.6 + Math.random() * 1.7,
					base: 0.18 + Math.random() * 0.55,
					amp: 0.10 + Math.random() * 0.30,
					speed: 0.5 + Math.random() * 2.4,
					phase: Math.random() * Math.PI * 2,
					hue: hues[Math.floor(Math.random() * hues.length)]
				});
			}

			// nebulae (blue / violet / teal / green)
			const nebulae = [
				{ x: 0.24, y: 0.30, r: 460, c: "rgba(60, 100, 220,", a: 0.055 },
				{ x: 0.78, y: 0.64, r: 400, c: "rgba(120, 60, 200,", a: 0.048 },
				{ x: 0.60, y: 0.16, r: 340, c: "rgba(18, 140, 165,", a: 0.050 },
				{ x: 0.10, y: 0.76, r: 360, c: "rgba(80, 170, 115,", a: 0.042 }
			];

			let meteors = [];
			let nextMeteorAt = 3 + Math.random() * 5;

			function spawnMeteor() {
				const ang = Math.PI / 4 + Math.random() * Math.PI / 4;
				const sp = 420 + Math.random() * 380;
				meteors.push({
					x: Math.random() * W,
					y: Math.random() * H * 0.35,
					vx: Math.cos(ang) * sp,
					vy: Math.sin(ang) * sp,
					life: 1
				});
			}

			function frame() {
				const t = (Date.now() - t0) / 1000;
				rot += 0.00018;
				const ca = Math.cos(rot);
				const sa = Math.sin(rot);
				g.clearRect(0, 0, W, H);

				// nebulae
				for (const nb of nebulae) {
					const ox = nb.x * W - cx;
					const oy = nb.y * H - cy;
					const nx = cx + ox * ca - oy * sa;
					const ny = cy + ox * sa + oy * ca;
					const pulse = 1 + Math.sin(t * 0.35 + nb.a * 40) * 0.12;
					const grad = g.createRadialGradient(nx, ny, 0, nx, ny, nb.r * pulse);
					grad.addColorStop(0, nb.c + nb.a + ")");
					grad.addColorStop(1, nb.c + "0)");
					g.fillStyle = grad;
					g.beginPath();
					g.arc(nx, ny, nb.r * pulse, 0, Math.PI * 2);
					g.fill();
				}

				// stars
				for (const st of stars) {
					const ox = st.x * W - cx;
					const oy = st.y * H - cy;
					const x = cx + ox * ca - oy * sa;
					const y = cy + ox * sa + oy * ca;
					const tw = st.base + st.amp * Math.sin(t * st.speed + st.phase);
					if (tw <= 0) continue;
					g.fillStyle = "rgba(" + st.hue + "," + Math.min(1, tw).toFixed(3) + ")";
					g.fillRect(x, y, st.r, st.r);
					if (st.r > 1.6) {
						g.globalAlpha = tw * 0.35;
						g.fillRect(x - st.r * 2.2, y, st.r * 5.4, 0.8);
						g.fillRect(x, y - st.r * 2.2, 0.8, st.r * 5.4);
						g.globalAlpha = 1;
					}
				}
				g.globalAlpha = 1;

				// shooting stars
				if (meteors.length === 0 && t > nextMeteorAt) {
					spawnMeteor();
					nextMeteorAt = t + 6 + Math.random() * 9;
				}
				for (let i = meteors.length - 1; i >= 0; i--) {
					const m = meteors[i];
					m.x += m.vx * 0.016;
					m.y += m.vy * 0.016;
					m.life -= 0.012;
					if (m.life <= 0 || m.x < -80 || m.x > W + 80 || m.y > H + 80) {
						meteors.splice(i, 1);
						continue;
					}
					const sp = Math.hypot(m.vx, m.vy);
					const ux = m.vx / sp;
					const uy = m.vy / sp;
					const trail = 46;
					const grad = g.createLinearGradient(m.x, m.y, m.x - ux * trail, m.y - uy * trail);
					grad.addColorStop(0, "rgba(235, 255, 244," + (0.85 * m.life).toFixed(3) + ")");
					grad.addColorStop(1, "rgba(120, 220, 255,0)");
					g.strokeStyle = grad;
					g.lineWidth = 1.8;
					g.beginPath();
					g.moveTo(m.x, m.y);
					g.lineTo(m.x - ux * trail, m.y - uy * trail);
					g.stroke();
				}

				window.requestAnimationFrame(frame);
			}
			window.requestAnimationFrame(frame);
		}

		function mountMatrixAvatar() {
			if (typeof document === "undefined" || typeof window === "undefined") return;
			if (document.querySelector("canvas[data-matrix-avatar]") !== null) return;
			if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			const SIZE = 190;
			const canvas = document.createElement("canvas");
			canvas.setAttribute("data-matrix-avatar", "");
			canvas.setAttribute("aria-hidden", "true");
			canvas.style.cssText = "position:fixed;right:18px;bottom:18px;width:" + SIZE + "px;height:" + SIZE + "px;pointer-events:none;z-index:2147483005;opacity:0.95;";
			const g = canvas.getContext("2d");
			if (g === null) return;
			document.body.appendChild(canvas);
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = SIZE * dpr;
			canvas.height = SIZE * dpr;
			g.setTransform(dpr, 0, 0, dpr, 0, 0);
			const cx = SIZE / 2;
			const cy = SIZE / 2;
			const digits = "01アイウエオ";
			const t0 = Date.now();

			function frame() {
				// Use Date.now() (not the rAF timestamp, which lives on a
				// different clock) so t is always positive — JS `% 1` on a
				// negative dividend yields a negative phase, which would make
				// the ripple radius below go negative.
				const t = (Date.now() - t0) / 1000;
				g.clearRect(0, 0, SIZE, SIZE);
				// breathing scale
				const s = 1 + Math.sin(t * 0.9) * 0.04;

				// soft outer glow around the core
				const rCore = (14 + Math.sin(t * 2.1) * 1.2) * s;
				const glow = g.createRadialGradient(cx, cy, 2, cx, cy, rCore * 3.2);
				glow.addColorStop(0, "rgba(0, 255, 65, 0.50)");
				glow.addColorStop(0.5, "rgba(0, 255, 65, 0.14)");
				glow.addColorStop(1, "rgba(0, 255, 65, 0)");
				g.fillStyle = glow;
				g.beginPath();
				g.arc(cx, cy, rCore * 3.2, 0, Math.PI * 2);
				g.fill();

				// solid core ball
				const core = g.createRadialGradient(cx - rCore * 0.3, cy - rCore * 0.35, 1, cx, cy, rCore);
				core.addColorStop(0, "#eafff0");
				core.addColorStop(0.45, "#00ff41");
				core.addColorStop(1, "#009c2f");
				g.fillStyle = core;
				g.beginPath();
				g.arc(cx, cy, rCore, 0, Math.PI * 2);
				g.fill();

				// Siri-style elliptical rings: tilted ellipses rotating around the
				// ball, each carrying a traveling brightness crest + a digit particle.
				const RINGS = 6;
				g.font = "9px 'SF Mono', Menlo, Consolas, 'Courier New', monospace";
				for (let i = 0; i < RINGS; i++) {
					const rot = t * 0.35 + i * ((Math.PI * 2) / RINGS);
					const rx = (30 + i * 9.5 + Math.sin(t * 1.2 + i * 1.7) * 5) * s;
					const ry = rx * 0.30;
					const base = 0.55 - i * 0.055;
					const alpha = Math.max(0.05, base + Math.sin(t * 2.4 + i * 0.9) * 0.15);
					const segs = 6;
					for (let k = 0; k < segs; k++) {
						const a0 = (k / segs) * Math.PI * 2;
						const a1 = ((k + 1) / segs) * Math.PI * 2;
						const crest = Math.sin(a0 + t * 3 + i * 2.2) * 0.5 + 0.5;
						g.strokeStyle = "rgba(0, 255, 65, " + (alpha * (0.35 + crest * 0.65)).toFixed(3) + ")";
						g.lineWidth = 1 + crest * 1.6;
						g.beginPath();
						g.ellipse(cx, cy, rx, ry, rot, a0, a1);
						g.stroke();
					}
					// digit particle orbiting on this ring
					const a = t * (0.8 + i * 0.12) + i * 3.1;
					const px = cx + Math.cos(a) * rx * Math.cos(rot) - Math.sin(a) * ry * Math.sin(rot);
					const py = cy + Math.cos(a) * rx * Math.sin(rot) + Math.sin(a) * ry * Math.cos(rot);
					const ch = digits.charAt(Math.floor(Math.random() * digits.length));
					g.fillStyle = "rgba(190, 255, 210, 0.95)";
					g.fillText(ch, px - 3, py + 3);
				}

				// expanding ripple rings (sonar pulse)
				for (let r = 0; r < 2; r++) {
					const p = (((t * 0.45) + r * 0.5) % 1 + 1) % 1;
					const rr = Math.max(4, 14 + p * 62);
					g.strokeStyle = "rgba(0, 255, 65, " + (0.5 * (1 - p)).toFixed(3) + ")";
					g.lineWidth = 1.6 * (1 - p) + 0.4;
					g.beginPath();
					g.arc(cx, cy, rr * s, 0, Math.PI * 2);
					g.stroke();
				}

				window.requestAnimationFrame(frame);
			}
			window.requestAnimationFrame(frame);
		}

		function mountPlanets() {
			if (typeof document === "undefined" || typeof window === "undefined") return;
			if (document.querySelector("canvas[data-matrix-planets]") !== null) return;
			if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			const SIZE = 640;
			const canvas = document.createElement("canvas");
			canvas.setAttribute("data-matrix-planets", "");
			canvas.setAttribute("aria-hidden", "true");
			canvas.style.cssText = "position:fixed;left:18px;bottom:206px;width:" + SIZE + "px;height:" + SIZE + "px;pointer-events:none;z-index:2147483003;";
			const g = canvas.getContext("2d");
			if (g === null) return;
			document.body.appendChild(canvas);
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = SIZE * dpr;
			canvas.height = SIZE * dpr;
			g.setTransform(dpr, 0, 0, dpr, 0, 0);
			const ex = 265;
			const ey = 430;
			const er = 140;
			const mr = 34;
			const mDist = 190;
			const t0 = Date.now();

			function drawMoon(t, mx, my) {
				const mg = g.createRadialGradient(mx - mr * 0.35, my - mr * 0.35, 1, mx, my, mr);
				mg.addColorStop(0, "#e8efe8");
				mg.addColorStop(0.7, "#a8b5a8");
				mg.addColorStop(1, "#5c6a5c");
				g.fillStyle = mg;
				g.globalAlpha = 0.20;
				g.beginPath();
				g.arc(mx, my, mr, 0, Math.PI * 2);
				g.fill();
				// craters rotate with the moon
				g.fillStyle = "rgba(70, 84, 70, 0.5)";
				for (let i = 0; i < 4; i++) {
					const ca = t * 0.6 + i * 1.7;
					const cxx = mx + Math.cos(ca) * mr * 0.5;
					const cyy = my + Math.sin(ca) * mr * 0.38;
					g.beginPath();
					g.arc(cxx, cyy, 1.6 + (i % 2), 0, Math.PI * 2);
					g.fill();
				}
				g.globalAlpha = 1;
			}

			function frame() {
				const t = (Date.now() - t0) / 1000;
				g.clearRect(0, 0, SIZE, SIZE);

				// moon orbit path (faint tilted ellipse)
				g.strokeStyle = "rgba(180, 220, 255, 0.10)";
				g.lineWidth = 1;
				g.setLineDash([2, 6]);
				g.beginPath();
				g.ellipse(ex, ey, mDist, mDist * 0.62, -0.5, 0, Math.PI * 2);
				g.stroke();
				g.setLineDash([]);

				const ma = t * 0.9 + 0.5;
				const mx = ex + Math.cos(ma) * mDist;
				const my = ey + Math.sin(ma) * mDist * 0.62;

				// moon behind (upper half of the orbit)
				if (Math.sin(ma) < 0) drawMoon(t, mx, my);

				// earth atmosphere glow
				const ag = g.createRadialGradient(ex, ey, er * 0.85, ex, ey, er * 1.35);
				ag.addColorStop(0, "rgba(70, 120, 180, 0.22)");
				ag.addColorStop(1, "rgba(90, 170, 255, 0)");
				g.fillStyle = ag;
				g.beginPath();
				g.arc(ex, ey, er * 1.35, 0, Math.PI * 2);
				g.fill();

				// earth sphere
				const eg = g.createRadialGradient(ex - er * 0.35, ey - er * 0.4, er * 0.15, ex, ey, er);
				eg.addColorStop(0, "#2a6f8c");
				eg.addColorStop(0.55, "#0a3d5c");
				eg.addColorStop(1, "#041c2e");
				g.save();
				g.beginPath();
				g.arc(ex, ey, er, 0, Math.PI * 2);
				g.clip();
				g.globalAlpha = 0.02;
				g.fillStyle = eg;
				g.fillRect(ex - er, ey - er, er * 2, er * 2);

				// continents (rotating: horizontal scroll inside the clip)
				const off = ((t * 0.12) % 1) * er * 4;
				g.fillStyle = "rgba(31, 92, 60, 0.70)";
				const blobs = [
					[0.3, 0.35, 0.55, 0.38], [0.7, 0.55, 0.4, 0.3], [0.5, 0.8, 0.5, 0.28],
					[0.15, 0.6, 0.35, 0.24], [0.85, 0.3, 0.3, 0.22]
				];
				for (const [bx, by, bw, bh] of blobs) {
					const cx2 = ex - er + ((bx * er * 2 + off) % (er * 2));
					g.beginPath();
					g.ellipse(cx2, ey - er + by * er * 2, bw * er, bh * er, 0, 0, Math.PI * 2);
					g.fill();
				}
				// cloud bands
				g.fillStyle = "rgba(200, 205, 210, 0.10)";
				for (const cyy of [0.35, 0.62]) {
					const ccx = ex - er + ((cyy * er * 2 + off * 0.7) % (er * 2));
					g.beginPath();
					g.ellipse(ccx, ey - er + cyy * er * 2, er * 1.1, er * 0.14, 0.2, 0, Math.PI * 2);
					g.fill();
				}
				// polar caps
				g.fillStyle = "rgba(180, 190, 200, 0.35)";
				g.beginPath();
				g.ellipse(ex, ey - er, er * 1.1, er * 0.18, 0, 0, Math.PI * 2);
				g.fill();
				g.beginPath();
				g.ellipse(ex, ey + er, er * 1.1, er * 0.18, 0, 0, Math.PI * 2);
				g.fill();
				g.globalAlpha = 1;
				g.restore();

				// rim light + specular highlight
				g.strokeStyle = "rgba(120, 160, 200, 0.40)";
				g.lineWidth = 1.6;
				g.beginPath();
				g.arc(ex, ey, er, -2.4, -0.9);
				g.stroke();
				g.fillStyle = "rgba(200, 210, 220, 0.40)";
				g.beginPath();
				g.ellipse(ex - er * 0.42, ey - er * 0.42, er * 0.16, er * 0.09, -0.7, 0, Math.PI * 2);
				g.fill();

				// moon in front (lower half of the orbit)
				if (Math.sin(ma) >= 0) drawMoon(t, mx, my);

				window.requestAnimationFrame(frame);
			}
			window.requestAnimationFrame(frame);
		}

		function mountMatrixShip() {
			if (typeof document === "undefined" || typeof window === "undefined") return;
			if (document.querySelector("canvas[data-matrix-ship]") !== null) return;
			if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			const canvas = document.createElement("canvas");
			canvas.setAttribute("data-matrix-ship", "");
			canvas.setAttribute("aria-hidden", "true");
			canvas.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2147483006;";
			const g = canvas.getContext("2d");
			if (g === null) return;
			document.body.appendChild(canvas);
			const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
			let W = 0;
			let H = 0;
			let cx = 0;
			let cy = 0;
			let cornerX = 0;
			let cornerY = 0;
			let ex = 0;
			let ey = 0;
			let exitDX = 1;
			let exitDY = 1;
			let lastRound = -1;
			function resize() {
				W = window.innerWidth;
				H = window.innerHeight;
				canvas.width = Math.floor(W * dpr);
				canvas.height = Math.floor(H * dpr);
				g.setTransform(dpr, 0, 0, dpr, 0, 0);
				cx = W / 2;
				cy = Math.max(160, H * 0.22);
				cornerX = cx + W * 0.30;
				cornerY = cy + H * 0.34;
				ex = cornerX + W * 0.45;
				ey = cornerY + H * 0.55;
			}
			window.addEventListener("resize", resize);
			resize();

			/* A green Iron-Man-style mech. Every loop round picks a NEW random
			   bezier route (entry x, hover point, exit x/direction), so the
			   flight path is different each time. Loop: fly in (3.0s) → hover
			   (3.5s) → fly away (2.2s) → gap (2.8s). */
			/* Fly-out cycle: the fighter starts at size 0 at the screen center and
			   immediately flies THROUGH to the bottom-right corner, scaling up to
			   5x by the time it leaves the frame, then re-appears at zero. */
			const FLYOUT = 4.0;
			const GAP = 2.6;
			const PERIOD = FLYOUT + GAP;
			const SCALE_BIG = 10;
			const t0 = Date.now();

			function easeOut(p) { return 1 - Math.pow(1 - p, 3); }
			function easeIn(p) { return p * p * p; }

			// digital particle wake (radial glyphs)
			let particles = [];
			function emit(kind, px, py) {
				const n = kind === "hover" ? 2 : 6;
				for (let i = 0; i < n; i++) {
					const a = Math.random() * Math.PI * 2;
					const sp = kind === "hover" ? 0.5 + Math.random() : 1.6 + Math.random() * 2.6;
					particles.push({
						x: px + (Math.random() * 2 - 1) * 34,
						y: py + (Math.random() * 2 - 1) * 34,
						vx: Math.cos(a) * sp,
						vy: Math.sin(a) * sp,
						life: 1,
						decay: 0.02 + Math.random() * 0.03,
						ch: Math.random() < 0.5 ? "0" : "1"
					});
				}
				if (particles.length > 240) particles.splice(0, particles.length - 240);
			}
			function stepParticles() {
				for (const pt of particles) {
					pt.x += pt.vx;
					pt.y += pt.vy;
					pt.life -= pt.decay;
				}
				particles = particles.filter((pt) => pt.life > 0);
			}
			function drawParticles() {
				g.font = "10px 'SF Mono', Menlo, Consolas, 'Courier New', monospace";
				for (const pt of particles) {
					g.globalAlpha = Math.max(0, pt.life) * 0.75;
					g.fillStyle = "rgba(0, 255, 65, 0.9)";
					g.fillText(pt.ch, pt.x - 3, pt.y + 3);
				}
				g.globalAlpha = 1;
			}

			// radial grid dots (hyperspace tunnel) while zooming
			function drawRadialDots(spread, sx, sy) {
				const N = 8;
				const PER_RAY = 6;
				g.fillStyle = "rgba(0, 255, 65, 0.9)";
				for (let r = 0; r < N; r++) {
					const a = (r / N) * Math.PI * 2;
					for (let k = 0; k < PER_RAY; k++) {
						const dist = (34 + k * 30) * (0.3 + 0.7 * spread);
						g.globalAlpha = 0.5 * (1 - k / PER_RAY);
						g.fillRect(sx + Math.cos(a) * dist - 1.5, sy + Math.sin(a) * dist - 1.5, 3, 3);
					}
				}
				g.globalAlpha = 1;
			}

			// 3/4 OBLIQUE perspective silhouette — fuselage runs diagonally
			// (nose bottom-right, tail top-left), near wing big / far wing small,
			// dorsal canopy + vertical fin + tailplanes visible. Asymmetric.
			function silhouette() {
				g.beginPath();
				g.moveTo(56, 42);
				g.quadraticCurveTo(-4, -6, -66, -52);
				g.lineTo(-64, -80);
				g.lineTo(-44, -72);
				g.lineTo(-58, -42);
				g.lineTo(-94, -24);
				g.lineTo(-62, -12);
				g.lineTo(-66, -38);
				g.quadraticCurveTo(-4, 2, 56, 33);
				g.lineTo(56, 42);
				g.closePath();
			}

			function drawMech(t, scale, rotY) {
				g.save();
				g.scale(scale, scale);
				g.scale(Math.cos(rotY), 1);

				// engine flames firing back away from the nose (up-left)
				for (const [fx, fy, ph] of [[-62, -40, 0.3], [-66, -34, 0.7]]) {
					const len = 30 + 20 * Math.abs(Math.sin(t * 8 + ph * 6.3)) + Math.random() * 8;
					const grad = g.createLinearGradient(fx, fy, fx - len, fy - len);
					grad.addColorStop(0, "rgba(235, 255, 242, 0.95)");
					grad.addColorStop(0.25, "rgba(0, 255, 65, 0.8)");
					grad.addColorStop(1, "rgba(0, 255, 65, 0)");
					g.fillStyle = grad;
					g.beginPath();
					g.moveTo(fx - 4, fy - 4);
					g.lineTo(fx + 4, fy + 4);
					g.lineTo(fx - len + 2, fy - len + 2);
					g.lineTo(fx - len - 2, fy - len - 2);
					g.closePath();
					g.fill();
				}

				// thickness backplate (two extruded dark copies for more volume)
				g.save();
				g.translate(7, 8);
				silhouette();
				g.fillStyle = "rgba(0, 28, 11, 0.55)";
				g.fill();
				g.restore();
				g.save();
				g.translate(3.5, 4);
				silhouette();
				g.fillStyle = "rgba(0, 40, 16, 0.85)";
				g.fill();
				g.strokeStyle = "rgba(0, 255, 65, 0.22)";
				g.lineWidth = 2;
				g.stroke();
				g.restore();

				// vertical fin + rudder
				g.fillStyle = "rgba(0, 255, 65, 0.16)";
				g.strokeStyle = "rgba(0, 255, 65, 0.6)";
				g.lineWidth = 1.6;
				g.beginPath();
				g.moveTo(-56, -48);
				g.quadraticCurveTo(-66, -64, -64, -80);
				g.lineTo(-44, -72);
				g.lineTo(-44, -52);
				g.closePath();
				g.fill();
				g.stroke();
				g.strokeStyle = "rgba(190, 255, 220, 0.7)";
				g.beginPath();
				g.moveTo(-56, -48);
				g.quadraticCurveTo(-66, -64, -64, -80);
				g.stroke();
				g.strokeStyle = "rgba(0, 255, 65, 0.35)";
				g.lineWidth = 1;
				g.beginPath();
				g.moveTo(-50, -52);
				g.quadraticCurveTo(-58, -64, -56, -76);
				g.stroke();
				// fin panel lines + rivets
				g.strokeStyle = "rgba(0, 255, 65, 0.25)";
				g.lineWidth = 0.8;
				for (const [fx, fy] of [[-60, -52, -58, -74], [-54, -52, -52, -72], [-48, -52, -47, -68], [-62, -56, -61, -78]]) {
					g.beginPath();
					g.moveTo(fx, fy);
					g.lineTo(fx, fy);
					g.moveTo(fx, fy);
					g.lineTo(fx + (fy === -52 ? -2 : 0), fy - (fy === -52 ? 22 : 16));
					g.stroke();
				}
				g.fillStyle = "rgba(0, 255, 65, 0.25)";
				for (let i = 0; i < 8; i++) {
					g.beginPath();
					g.arc(-61 - i * 1.2, -55 - i * 2.8, 0.6, 0, Math.PI * 2);
					g.fill();
				}

				// near tailplane (big) + far tailplane (small)
				g.fillStyle = "rgba(0, 255, 65, 0.20)";
				g.strokeStyle = "rgba(0, 255, 65, 0.7)";
				g.lineWidth = 2;
				g.beginPath();
				g.moveTo(-58, -42);
				g.lineTo(-94, -24);
				g.lineTo(-62, -12);
				g.closePath();
				g.fill();
				g.stroke();
				g.fillStyle = "rgba(0, 255, 65, 0.10)";
				g.beginPath();
				g.moveTo(-66, -44);
				g.lineTo(-80, -62);
				g.lineTo(-60, -56);
				g.closePath();
				g.fill();
				g.stroke();
				g.strokeStyle = "rgba(0, 255, 65, 0.22)";
				g.lineWidth = 0.8;
				for (const [x1, y1, x2, y2] of [[-66, -40, -86, -26], [-70, -36, -88, -22], [-74, -32, -84, -20], [-70, -38, -78, -54]]) {
					g.beginPath();
					g.moveTo(x1, y1);
					g.lineTo(x2, y2);
					g.stroke();
				}

				// ── fuselage: four smooth facets (top / upper side / lower side / belly)
				g.shadowColor = "rgba(0, 255, 65, 0.8)";
				g.shadowBlur = 22;
				// belly facet (darkest, lowest edge)
				g.fillStyle = "rgba(0, 12, 5, 0.55)";
				g.beginPath();
				g.moveTo(56, 33);
				g.quadraticCurveTo(-4, -4, -66, -38);
				g.lineTo(-66, -42);
				g.quadraticCurveTo(-4, 2, 56, 37);
				g.closePath();
				g.fill();
				// lower side facet
				const ls = g.createLinearGradient(0, 37, 0, 33);
				ls.addColorStop(0, "rgba(0, 90, 36, 0.34)");
				ls.addColorStop(1, "rgba(0, 40, 16, 0.42)");
				g.fillStyle = ls;
				g.beginPath();
				g.moveTo(56, 37);
				g.quadraticCurveTo(-4, 2, -66, -42);
				g.lineTo(-66, -46);
				g.quadraticCurveTo(-4, -4, 56, 39);
				g.closePath();
				g.fill();
				// upper side facet
				const us = g.createLinearGradient(0, 39, 0, 36);
				us.addColorStop(0, "rgba(0, 160, 62, 0.40)");
				us.addColorStop(1, "rgba(0, 90, 36, 0.30)");
				g.fillStyle = us;
				g.beginPath();
				g.moveTo(56, 39);
				g.quadraticCurveTo(-4, -4, -66, -46);
				g.lineTo(-66, -50);
				g.quadraticCurveTo(-6, -8, 56, 41);
				g.closePath();
				g.fill();
				// top facet (bright dorsal surface)
				const top = g.createLinearGradient(0, 41, 0, -50);
				top.addColorStop(0, "rgba(0, 255, 65, 0.62)");
				top.addColorStop(0.55, "rgba(0, 200, 80, 0.40)");
				top.addColorStop(1, "rgba(0, 90, 36, 0.30)");
				g.fillStyle = top;
				g.beginPath();
				g.moveTo(56, 41);
				g.quadraticCurveTo(-6, -8, -66, -50);
				g.lineTo(-66, -46);
				g.quadraticCurveTo(-4, -4, 56, 39);
				g.closePath();
				g.fill();
				// outline
				g.strokeStyle = "rgba(0, 255, 65, 0.95)";
				g.lineWidth = 3.5;
				g.beginPath();
				g.moveTo(56, 42);
				g.quadraticCurveTo(-4, -6, -66, -52);
				g.lineTo(-66, -38);
				g.quadraticCurveTo(-4, 2, 56, 33);
				g.closePath();
				g.stroke();
				g.shadowBlur = 0;
				// facet seams (subtle)
				g.strokeStyle = "rgba(190, 255, 220, 0.30)";
				g.lineWidth = 1;
				g.beginPath();
				g.moveTo(56, 37);
				g.quadraticCurveTo(-4, 2, -66, -42);
				g.stroke();
				g.beginPath();
				g.moveTo(56, 39);
				g.quadraticCurveTo(-4, -4, -66, -46);
				g.stroke();
				// central cylindrical specular band (tube highlight)
				g.strokeStyle = "rgba(240, 255, 246, 0.65)";
				g.lineWidth = 2.4;
				g.beginPath();
				g.moveTo(46, 40);
				g.quadraticCurveTo(-4, -5, -60, -49);
				g.stroke();
				// body reflection edge (belly catch light)
				g.strokeStyle = "rgba(190, 255, 215, 0.28)";
				g.lineWidth = 1;
				g.beginPath();
				g.moveTo(54, 34);
				g.quadraticCurveTo(-4, 0, -64, -39);
				g.stroke();
				// cylinder section rings (tube cross-sections, curved toward viewer)
				g.strokeStyle = "rgba(0, 255, 65, 0.16)";
				g.lineWidth = 0.8;
				for (let n = 1; n <= 24; n++) {
					const k = n / 25;
					const x1 = 56 - 122 * k;
					const y1 = 42 - 94 * k;
					const x2 = 56 - 122 * k;
					const y2 = 33 - 71 * k;
					g.beginPath();
					g.moveTo(x1, y1);
					g.quadraticCurveTo(x1 + 13, (y1 + y2) / 2 + 5, x2, y2);
					g.stroke();
				}
				// longitudinal panel lines along the body
				g.strokeStyle = "rgba(0, 255, 65, 0.15)";
				g.lineWidth = 0.8;
				for (const off of [26, 23, 20, 17]) {
					g.beginPath();
					g.moveTo(46 - (26 - off) * 3, off);
					g.quadraticCurveTo(-4, -12 - (26 - off), -58, -42 - (26 - off) * 0.4);
					g.stroke();
				}

				// nose radome (bright, pointed)
				const radome = g.createLinearGradient(56, 33, 56, 42);
				radome.addColorStop(0, "rgba(0, 200, 78, 0.35)");
				radome.addColorStop(1, "rgba(235, 255, 242, 0.9)");
				g.fillStyle = radome;
				g.beginPath();
				g.moveTo(56, 42);
				g.lineTo(52, 31);
				g.lineTo(60, 32);
				g.closePath();
				g.fill();
				// nose sensor
				g.fillStyle = "rgba(240, 255, 246, 0.95)";
				g.beginPath();
				g.arc(56, 42, 1.6, 0, Math.PI * 2);
				g.fill();
				// rounded nose dome highlight
				g.fillStyle = "rgba(240, 255, 246, 0.75)";
				g.beginPath();
				g.ellipse(55, 37, 4.5, 3, 0.7, 0, Math.PI * 2);
				g.fill();

				// canopy + frame ribs
				g.beginPath();
				g.moveTo(30, 24);
				g.quadraticCurveTo(20, 16, 8, 2);
				g.quadraticCurveTo(16, 4, 28, 16);
				g.closePath();
				g.fillStyle = "rgba(170, 255, 205, 0.36)";
				g.fill();
				g.strokeStyle = "rgba(200, 255, 225, 0.85)";
				g.lineWidth = 1.6;
				g.stroke();
				g.strokeStyle = "rgba(200, 255, 225, 0.5)";
				g.lineWidth = 1;
				g.beginPath();
				g.moveTo(24, 21);
				g.lineTo(26, 24);
				g.stroke();
				g.beginPath();
				g.moveTo(16, 12);
				g.lineTo(18, 15);
				g.stroke();

				// intake on the visible fuselage side
				g.fillStyle = "rgba(0, 26, 10, 0.92)";
				g.beginPath();
				g.moveTo(-2, 8);
				g.lineTo(-20, -2);
				g.lineTo(-14, -8);
				g.lineTo(2, 0);
				g.closePath();
				g.fill();
				g.fillStyle = "rgba(0, 255, 65, 0.5)";
				g.beginPath();
				g.arc(-9, 0, 2.2, 0, Math.PI * 2);
				g.fill();

				// panel lines + rivets along the seams
				g.strokeStyle = "rgba(0, 255, 65, 0.05)";
				g.lineWidth = 0.5;
				for (let n = 1; n <= 256; n++) {
					const k = n / 257;
					g.beginPath();
					g.moveTo(56 - 122 * k, 42 - 94 * k);
					g.lineTo(56 - 122 * k, 33 - 71 * k);
					g.stroke();
				}
				for (const row of [[38, 78, 0.26, 0.7], [36, 75, 0.22, 0.6], [34, 71, 0.20, 0.6], [39, 80, 0.16, 0.55]]) {
					g.fillStyle = "rgba(0, 255, 65, " + row[2].toFixed(2) + ")";
					for (let i = 0; i <= 47; i++) {
						const k = i / 47;
						g.beginPath();
						g.arc(56 - 122 * k, row[0] - row[1] * k, row[3], 0, Math.PI * 2);
						g.fill();
					}
				}

				// Matrix 0/1 code texture along the dorsal line
				g.font = "7px 'SF Mono', Menlo, Consolas, 'Courier New', monospace";
				g.fillStyle = "rgba(150, 255, 190, 0.30)";
				for (let i = 0; i < 40; i++) {
					const k = (i + 0.5) / 40;
					g.fillText(Math.random() < 0.5 ? "0" : "1", 56 - 122 * k - 2, 42 - 94 * k - 7);
				}

				// dorsal antenna
				g.strokeStyle = "rgba(0, 255, 65, 0.5)";
				g.lineWidth = 1;
				g.beginPath();
				g.moveTo(-42, -24);
				g.lineTo(-48, -34);
				g.stroke();
				g.fillStyle = "rgba(190, 255, 215, 0.7)";
				g.beginPath();
				g.arc(-48, -34, 1.5, 0, Math.PI * 2);
				g.fill();

				// tail number
				g.font = "9px 'SF Mono', Menlo, Consolas, 'Courier New', monospace";
				g.fillStyle = "rgba(190, 255, 215, 0.55)";
				g.fillText("NEO-01", -30, -16);

				// engine nozzles + convergence rings
				for (const [fx, fy] of [[-62, -40], [-66, -34]]) {
					g.fillStyle = "rgba(0, 60, 24, 0.9)";
					g.fillRect(fx - 6, fy - 5, 12, 10);
					g.fillStyle = "rgba(0, 255, 65, 0.45)";
					g.fillRect(fx - 6, fy - 5, 12, 3);
					g.fillStyle = "rgba(225, 255, 238, 0.8)";
					g.fillRect(fx - 4, fy - 5, 8, 1.4);
					g.strokeStyle = "rgba(0, 255, 65, 0.4)";
					g.lineWidth = 1;
					g.beginPath();
					g.arc(fx, fy, 5, 0, Math.PI * 2);
					g.stroke();
					g.strokeStyle = "rgba(225, 255, 238, 0.5)";
					g.beginPath();
					g.arc(fx, fy, 2.4, 0, Math.PI * 2);
					g.stroke();
				}

				// energy core (Matrix glow)
				const coreR = 4 + Math.sin(t * 3) * 1;
				g.fillStyle = "rgba(235, 255, 242, 0.95)";
				g.beginPath();
				g.arc(6, 4, coreR, 0, Math.PI * 2);
				g.fill();
				g.fillStyle = "rgba(0, 255, 65, 0.40)";
				g.beginPath();
				g.arc(6, 4, coreR * 2.4, 0, Math.PI * 2);
				g.fill();

				// metallic specular sweep clipped to the silhouette
				g.save();
				silhouette();
				g.clip();
				const sx = ((t * 0.5) % 2 - 1) * 150;
				g.globalAlpha = 0.10 + 0.05 * Math.sin(t * 3);
				g.fillStyle = "rgba(205, 255, 228, 1)";
				g.beginPath();
				g.moveTo(sx - 26, 90);
				g.lineTo(sx + 26, 90);
				g.lineTo(sx - 34, -100);
				g.lineTo(sx - 86, -100);
				g.closePath();
				g.fill();
				g.restore();

				// sweep light along the dorsal line
				const u = (t * 0.45) % 1;
				g.fillStyle = "rgba(190, 255, 215, 0.9)";
				g.shadowColor = "rgba(0, 255, 65, 0.9)";
				g.shadowBlur = 10;
				g.beginPath();
				g.arc(56 - 122 * u, 42 - 94 * u, 4, 0, Math.PI * 2);
				g.fill();
				g.shadowBlur = 0;

				// bright rim light around the whole silhouette
				g.strokeStyle = "rgba(215, 255, 232, 0.42)";
				g.lineWidth = 1.2;
				silhouette();
				g.stroke();

				g.restore();
			}

			// engine lens flares (cross streaks at the nozzles)
			function drawFlares(t, scale) {
				g.save();
				g.scale(scale, scale);
				const nozzles = [[-62, -40, 0.4], [-66, -34, 0.8]];
				for (const [fx, fy, ph] of nozzles) {
					const pulse = 0.5 + 0.5 * Math.abs(Math.sin(t * 9 + ph * 6.3));
					g.strokeStyle = "rgba(190, 255, 215, " + (0.3 * pulse + 0.08).toFixed(3) + ")";
					g.lineWidth = 2;
					g.beginPath();
					g.moveTo(fx, fy - 26);
					g.lineTo(fx, fy + 26);
					g.stroke();
					g.beginPath();
					g.moveTo(fx - 26, fy);
					g.lineTo(fx + 26, fy);
					g.stroke();
				}
				g.restore();
			}

			function frame() {
				const t = (Date.now() - t0) / 1000;
				const phase = ((t % PERIOD) + PERIOD) % PERIOD;

				// each round picks a random screen-exit direction
				const round = Math.floor(t / PERIOD);
				if (round !== lastRound) {
					lastRound = round;
					const dirs = [[1, 1], [-1, 1], [1, -1], [-1, -1], [0, 1], [0, -1], [1, 0], [-1, 0]];
					const d = dirs[Math.floor(Math.random() * dirs.length)];
					exitDX = d[0];
					exitDY = d[1];
				}
				ex = cx + exitDX * (W * 0.6 + 200);
				ey = cy + exitDY * (H * 0.6 + 200);

				g.clearRect(0, 0, W, H);

				let px, py, scale, rot, alpha, kind, prog;
				if (phase < FLYOUT) {
					const p = phase / FLYOUT;
					// position eases in-out; size eases OUT so it reaches ~5x by
					// the corner and stays huge while leaving the frame
					const ePos = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
					const eScl = 1 - Math.pow(1 - p, 3);
					px = cx + (ex - cx) * ePos;
					py = cy + (ey - cy) * ePos;
					scale = SCALE_BIG * eScl;
					// nose follows the flight direction (geometry nose is +x/+y)
					rot = Math.atan2(exitDY, exitDX) - Math.atan2(42, 56) + Math.sin(t * 0.7) * 0.05 + ePos * 0.06;
					alpha = Math.min(1, scale * 1.5);
					kind = "flyout"; prog = ePos;
				} else {
					stepParticles();
					drawParticles();
					window.requestAnimationFrame(frame);
					return;
				}

				const rotY = Math.sin(t * 0.55) * 0.6;
				const flying = true;

				// handheld shake
				const shake = 2.4;
				px += (Math.random() - 0.5) * shake;
				py += (Math.random() - 0.5) * shake;

				emit(kind, px, py);
				stepParticles();

				// hyperspace tunnel: radial grid + warp rays
				{
					const spread = scale / SCALE_BIG;
					drawRadialDots(spread, px, py);
					g.lineCap = "round";
					for (let i = 0; i < 10; i++) {
						const a = (i / 10) * Math.PI * 2 + t * 0.4;
						const len = 80 + 360 * spread;
						const tg = g.createLinearGradient(px, py, px + Math.cos(a) * len, py + Math.sin(a) * len);
						tg.addColorStop(0, "rgba(0, 255, 65, " + (0.26 * spread).toFixed(3) + ")");
						tg.addColorStop(1, "rgba(0, 255, 65, 0)");
						g.strokeStyle = tg;
						g.lineWidth = 2 + 10 * spread;
						g.beginPath();
						g.moveTo(px, py);
						g.lineTo(px + Math.cos(a) * len, py + Math.sin(a) * len);
						g.stroke();
					}
					g.lineCap = "butt";
				}

				g.save();
				g.translate(px, py);
				g.rotate(rot);
				g.globalAlpha = alpha;

				// depth ghosts
				{
					g.lineWidth = 3;
					g.strokeStyle = "rgba(0, 255, 65, 0.8)";
					for (let i = 1; i <= 4; i++) {
						g.globalAlpha = alpha * 0.10 * (1 - i * 0.2);
						g.save();
						const gs = Math.max(0.05, scale - i * (SCALE_BIG * 0.06));
						g.scale(gs, gs);
						silhouette();
						g.stroke();
						g.restore();
					}
					g.globalAlpha = alpha;
				}

				// ship body at 10% opacity (ghostly translucent); effects stay bright
				g.globalAlpha = 0.1;
				drawMech(t, scale, rotY);
				drawFlares(t, scale);
				g.globalAlpha = alpha;

				// speed lines
				{
					g.lineWidth = 1.4;
					for (let i = 0; i < 18; i++) {
						const a = Math.random() * Math.PI * 2;
						const r = 140 + Math.random() * 160;
						const len = 24 + Math.random() * 44;
						g.strokeStyle = "rgba(0, 255, 65, " + (0.12 + Math.random() * 0.16).toFixed(3) + ")";
						g.beginPath();
						g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
						g.lineTo(Math.cos(a) * (r - len), Math.sin(a) * (r - len));
						g.stroke();
					}
				}

				g.restore();
				g.globalAlpha = 1;

				drawParticles();

				// film grain (very subtle, whole screen)
				for (let i = 0; i < 360; i++) {
					g.fillStyle = "rgba(0, 255, 65, " + (Math.random() * 0.05).toFixed(3) + ")";
					g.fillRect(Math.random() * W, Math.random() * H, 1.4, 1.4);
				}

				window.requestAnimationFrame(frame);
			}
			window.requestAnimationFrame(frame);
		}





		whenBody(() => {
			forceDarkTheme();
			injectStyles();
			applyOverlayDisable();
			if (FX.canvases !== true) return;
			mountGalaxy();
			mountPlanets();
			mountMatrixRain();
			mountMatrixAvatar();
			mountMatrixShip();
		});

		/* Cordis client-plugin surface: the boot kernel creates this entry, so
		   the module must look like a plugin. The skin itself is a side effect. */
		exports.apply = function apply() {};
		exports.inject = [];

		return module.exports;
	}
});
