/**
 * Image du film N-drive : tout est dessiné à la main dans un canvas 9:16,
 * en fonction du temps t (secondes). Même t = même image : pause et reprise sont exactes.
 */
import { BEAT, FILM_DURATION } from "./film-audio";

export const W = 540;
export const H = 960;

const CYAN = "#19cbd0";
const GOLD = "#f5c451";
const WHITE = "#f4f7f8";
const MUTED = "rgba(244, 247, 248, 0.62)";

export type FilmText = {
	place: string;
	intro: string[];
	hook: string[];
	destLabel: string;
	cities: string[];
	always: string[];
	ratingValue: string;
	ratingLabel: string;
	tagline: string;
	cta: string;
	phone: string;
};

// ---------- Outils ----------
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const easeInOut = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const easeOutBack = (x: number) => {
	const c = 1.70158;
	return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
};
/** Apparition puis disparition : 0 → 1 → 0 */
const window01 = (t: number, a: number, b: number, fadeIn = 0.25, fadeOut = 0.25) =>
	Math.min(seg(t, a, a + fadeIn), 1 - seg(t, b - fadeOut, b));

function mulberry32(seed: number) {
	return () => {
		seed |= 0;
		seed = (seed + 0x6d2b79f5) | 0;
		let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
		return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
	};
}

// ---------- Décor précalculé ----------
type Bokeh = { x: number; y: number; r: number; hue: string; phase: number; speed: number; depth: number };
type Streak = { lane: number; phase: number; speed: number; len: number; warm: boolean };

type Building = { x: number; w: number; h: number; windows: { x: number; y: number; on: number }[] };

export type FilmAssets = {
	bokeh: Bokeh[];
	streaks: Streak[];
	skyline: Building[];
	grain: HTMLCanvasElement;
	font: string;
};

// Monogramme de public/icon.svg ; créé à la demande (Path2D n'existe pas côté serveur)
let logoPaths: { white: Path2D; cyan: Path2D } | null = null;
function logo() {
	logoPaths ??= {
		white: new Path2D("M15 46V18h7l20 18V18h7v28h-7L22 28v18z"),
		cyan: new Path2D("M36 46h13V18H36v7h6v14h-6z"),
	};
	return logoPaths;
}

export function createAssets(fontFamily: string): FilmAssets {
	const rand = mulberry32(84000);
	const palette = ["255, 190, 110", "255, 214, 160", "25, 203, 208", "120, 170, 255", "255, 120, 90"];
	const bokeh: Bokeh[] = Array.from({ length: 46 }, () => ({
		x: rand() * W,
		y: rand() * H * 0.75,
		r: 6 + rand() * 30,
		hue: palette[Math.floor(rand() * palette.length)],
		phase: rand() * Math.PI * 2,
		speed: 0.2 + rand() * 0.6,
		depth: 0.3 + rand() * 0.7,
	}));
	const streaks: Streak[] = Array.from({ length: 30 }, () => {
		const warm = rand() < 0.5;
		return {
			lane: warm ? -0.15 - rand() * 0.85 : 0.15 + rand() * 0.85,
			phase: rand(),
			speed: 0.35 + rand() * 0.45,
			len: 0.12 + rand() * 0.2,
			warm,
		};
	});

	// Silhouette de ville à l'horizon, avec quelques fenêtres allumées
	const skyline: Building[] = [];
	for (let x = -10; x < W + 10; ) {
		const w = 14 + rand() * 34;
		const nearCenter = 1 - Math.abs(x + w / 2 - W / 2) / (W / 2);
		const h = 12 + rand() * 40 + nearCenter * 45;
		const windows: Building["windows"] = [];
		for (let wy = 6; wy < h - 4; wy += 7)
			for (let wx = 4; wx < w - 4; wx += 6) if (rand() < 0.22) windows.push({ x: wx, y: wy, on: rand() });
		skyline.push({ x, w, h, windows });
		x += w + rand() * 4;
	}

	const grain = document.createElement("canvas");
	grain.width = grain.height = 192;
	const g = grain.getContext("2d")!;
	const img = g.createImageData(192, 192);
	for (let i = 0; i < img.data.length; i += 4) {
		const v = rand() * 255;
		img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
		img.data[i + 3] = 255;
	}
	g.putImageData(img, 0, 0);

	return { bokeh, streaks, skyline, grain, font: fontFamily };
}

// ---------- Texte ----------
function setFont(ctx: CanvasRenderingContext2D, a: FilmAssets, size: number, weight = 700) {
	ctx.font = `${weight} ${size}px ${a.font}`;
}

/** Taille réduite si le texte dépasse la largeur disponible */
function fitSize(ctx: CanvasRenderingContext2D, a: FilmAssets, text: string, size: number, maxWidth: number, weight = 700) {
	setFont(ctx, a, size, weight);
	const w = ctx.measureText(text).width;
	return w > maxWidth ? size * (maxWidth / w) : size;
}

/** Lettres qui montent une à une */
function revealText(
	ctx: CanvasRenderingContext2D,
	a: FilmAssets,
	text: string,
	y: number,
	size: number,
	start: number,
	t: number,
	opts: { color?: string; weight?: number; tracking?: number; stagger?: number; dur?: number; glow?: number } = {},
) {
	const { color = WHITE, weight = 700, tracking = 0, stagger = 0.035, dur = 0.5, glow = 0 } = opts;
	if (t < start) return;
	setFont(ctx, a, size, weight);
	const chars = [...text];
	const widths = chars.map((c) => ctx.measureText(c).width + tracking);
	const total = widths.reduce((s, w) => s + w, 0) - tracking;
	let x = W / 2 - total / 2;
	ctx.save();
	ctx.textBaseline = "alphabetic";
	ctx.fillStyle = color;
	if (glow) {
		ctx.shadowColor = color;
		ctx.shadowBlur = glow;
	}
	const baseAlpha = ctx.globalAlpha;
	chars.forEach((c, i) => {
		const p = easeOut(seg(t, start + i * stagger, start + i * stagger + dur));
		if (p > 0) {
			ctx.globalAlpha = baseAlpha * p;
			ctx.fillText(c, x, y + (1 - p) * size * 0.55);
		}
		x += widths[i];
	});
	ctx.restore();
}

/** Mot qui « claque » : arrive grand puis se pose, sur un temps */
function slamText(
	ctx: CanvasRenderingContext2D,
	a: FilmAssets,
	text: string,
	y: number,
	size: number,
	start: number,
	t: number,
	opts: { color?: string; glow?: number; weight?: number } = {},
) {
	if (t < start) return;
	const p = seg(t, start, start + 0.32);
	const scale = 1 + (1 - easeOutBack(p)) * 0.55;
	ctx.save();
	ctx.globalAlpha *= easeOut(seg(t, start, start + 0.12));
	ctx.translate(W / 2, y);
	ctx.scale(scale, scale);
	setFont(ctx, a, size, opts.weight ?? 800);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = opts.color ?? WHITE;
	if (opts.glow) {
		ctx.shadowColor = opts.color ?? WHITE;
		ctx.shadowBlur = opts.glow;
	}
	ctx.fillText(text, 0, 0);
	ctx.restore();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
	ctx.beginPath();
	ctx.roundRect(x, y, w, h, r);
}

function star(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
	ctx.beginPath();
	for (let i = 0; i < 10; i++) {
		const radius = i % 2 === 0 ? r : r * 0.45;
		const angle = -Math.PI / 2 + (i * Math.PI) / 5;
		ctx.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
	}
	ctx.closePath();
}

// ---------- Couches ----------
const VP = { x: W / 2, y: H * 0.56 }; // point de fuite de la route

/** Enveloppe du kick : 1 sur chaque temps, retombe vite */
function kickEnv(t: number) {
	if (t < 4 || t >= 16) return 0;
	return Math.exp(-((t - 4) % BEAT) * 9);
}

function drawBackground(ctx: CanvasRenderingContext2D, t: number, kick: number) {
	ctx.fillStyle = "#05070a";
	ctx.fillRect(0, 0, W, H);
	const g = ctx.createRadialGradient(W / 2, H * 0.45, 20, W / 2, H * 0.45, H * 0.85);
	const lift = 0.1 + kick * 0.05 + (t > 16 ? 0.04 : 0);
	g.addColorStop(0, `rgba(25, 70, 82, ${0.55 + lift})`);
	g.addColorStop(0.45, "rgba(12, 24, 32, 0.6)");
	g.addColorStop(1, "rgba(5, 7, 10, 0)");
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, W, H);
}

function drawBokeh(ctx: CanvasRenderingContext2D, a: FilmAssets, t: number, kick: number) {
	const alpha = seg(t, 0, 1.8) * (t >= 4 && t < 16 ? 0.55 : 0.9);
	if (alpha <= 0) return;
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	for (const b of a.bokeh) {
		// Lent travelling latéral, plus rapide pendant le drop
		const drift = t * 6 * b.depth + (t > 4 ? (Math.min(t, 16) - 4) * 10 * b.depth : 0);
		const x = ((b.x - drift) % (W + 80) + W + 80) % (W + 80) - 40;
		const y = b.y + Math.sin(t * b.speed + b.phase) * 8;
		const twinkle = 0.55 + 0.45 * Math.sin(t * 2 * b.speed + b.phase);
		const r = b.r * (1 + kick * 0.15 * b.depth);
		const g = ctx.createRadialGradient(x, y, 0, x, y, r);
		g.addColorStop(0, `rgba(${b.hue}, ${0.5 * alpha * twinkle * b.depth})`);
		g.addColorStop(0.6, `rgba(${b.hue}, ${0.22 * alpha * twinkle * b.depth})`);
		g.addColorStop(1, `rgba(${b.hue}, 0)`);
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.arc(x, y, r, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}

/** Point de la route à la profondeur z (0 = horizon, 1 = premier plan) et position latérale lane */
function roadPoint(z: number, lane: number) {
	const d = z ** 2.2;
	return { x: VP.x + lane * d * W * 1.1, y: VP.y + d * (H - VP.y) * 1.15, d };
}

function drawRoad(ctx: CanvasRenderingContext2D, a: FilmAssets, t: number, kick: number) {
	const alpha = window01(t, 4, 16.3, 0.15, 0.6);
	if (alpha <= 0) return;
	const speed = t < 8 ? 1 : 1.5;
	const travel = (t - 4) * speed;

	ctx.save();
	ctx.globalAlpha = alpha;

	// Lueur d'horizon qui pulse sur le kick
	const glow = ctx.createRadialGradient(VP.x, VP.y, 0, VP.x, VP.y, W * 0.7);
	glow.addColorStop(0, `rgba(25, 203, 208, ${0.25 + kick * 0.25})`);
	glow.addColorStop(1, "rgba(25, 203, 208, 0)");
	ctx.fillStyle = glow;
	ctx.fillRect(0, VP.y - W * 0.7, W, W * 1.4);

	// Ville à l'horizon
	for (const b of a.skyline) {
		ctx.fillStyle = "rgba(4, 8, 11, 0.96)";
		ctx.fillRect(b.x, VP.y - b.h, b.w, b.h);
		for (const win of b.windows) {
			const flicker = 0.5 + 0.5 * Math.sin(t * 1.3 + win.on * 20);
			ctx.fillStyle = `rgba(255, 205, 140, ${(0.25 + 0.5 * win.on) * flicker})`;
			ctx.fillRect(b.x + win.x, VP.y - b.h + win.y, 2, 3);
		}
	}

	// Sol sombre sous l'horizon
	const ground = ctx.createLinearGradient(0, VP.y, 0, H);
	ground.addColorStop(0, "#071014");
	ground.addColorStop(1, "#020304");
	ctx.fillStyle = ground;
	ctx.fillRect(0, VP.y, W, H - VP.y);

	// Ligne d'horizon lumineuse
	const line = ctx.createLinearGradient(0, 0, W, 0);
	line.addColorStop(0, "rgba(25, 203, 208, 0)");
	line.addColorStop(0.5, `rgba(120, 240, 245, ${0.7 + kick * 0.3})`);
	line.addColorStop(1, "rgba(25, 203, 208, 0)");
	ctx.fillStyle = line;
	ctx.fillRect(0, VP.y - 1, W, 2);

	// Asphalte
	ctx.fillStyle = "rgba(14, 19, 24, 0.95)";
	ctx.beginPath();
	ctx.moveTo(VP.x - 2, VP.y);
	ctx.lineTo(VP.x + 2, VP.y);
	ctx.lineTo(W * 1.6, H * 1.2);
	ctx.lineTo(-W * 0.6, H * 1.2);
	ctx.closePath();
	ctx.fill();

	// Bords de route
	ctx.strokeStyle = "rgba(244, 247, 248, 0.35)";
	ctx.lineWidth = 2;
	for (const lane of [-1, 1]) {
		const end = roadPoint(1, lane);
		ctx.beginPath();
		ctx.moveTo(VP.x, VP.y);
		ctx.lineTo(end.x, end.y);
		ctx.stroke();
	}

	// Pointillés centraux qui défilent
	ctx.fillStyle = "rgba(244, 247, 248, 0.8)";
	for (let i = 0; i < 10; i++) {
		const z = (i / 10 + travel * 0.35) % 1;
		const p1 = roadPoint(z, 0);
		const p2 = roadPoint(Math.min(1, z + 0.045), 0);
		const w1 = 1 + p1.d * 10;
		const w2 = 1 + p2.d * 10;
		ctx.globalAlpha = alpha * clamp(z * 2);
		ctx.beginPath();
		ctx.moveTo(p1.x - w1 / 2, p1.y);
		ctx.lineTo(p1.x + w1 / 2, p1.y);
		ctx.lineTo(p2.x + w2 / 2, p2.y);
		ctx.lineTo(p2.x - w2 / 2, p2.y);
		ctx.closePath();
		ctx.fill();
	}

	// Traînées de phares (blanc/ambre à gauche, rouge à droite)
	ctx.globalCompositeOperation = "lighter";
	ctx.lineCap = "round";
	for (const s of a.streaks) {
		const z = (s.phase + travel * s.speed * 0.5) % 1;
		const zTail = Math.max(0, z - s.len);
		const head = roadPoint(z, s.lane);
		const tail = roadPoint(zTail, s.lane);
		const color = s.warm ? "255, 214, 160" : "255, 60, 70";
		const g = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
		g.addColorStop(0, `rgba(${color}, 0)`);
		g.addColorStop(1, `rgba(${color}, ${0.9 * clamp(z * 3)})`);
		ctx.globalAlpha = alpha;
		ctx.strokeStyle = g;
		ctx.lineWidth = 0.5 + head.d * 7;
		ctx.beginPath();
		ctx.moveTo(tail.x, tail.y);
		ctx.lineTo(head.x, head.y);
		ctx.stroke();
	}
	ctx.restore();
}

// ---------- Scènes ----------
function sceneIntro(ctx: CanvasRenderingContext2D, a: FilmAssets, txt: FilmText, t: number) {
	if (t > 4.1) return;
	const exit = easeInOut(seg(t, 3.3, 4));
	ctx.save();
	ctx.globalAlpha = 1 - exit;
	ctx.translate(W / 2, H * 0.42);
	ctx.scale(1 + exit * 0.3, 1 + exit * 0.3);
	ctx.translate(-W / 2, -H * 0.42);

	revealText(ctx, a, txt.place, H * 0.33, 17, 0.4, t, { color: CYAN, weight: 600, tracking: 7, stagger: 0.03 });
	// Trait qui s'étire sous la ligne
	const line = easeOut(seg(t, 0.7, 1.6));
	ctx.fillStyle = "rgba(25, 203, 208, 0.6)";
	ctx.fillRect(W / 2 - 60 * line, H * 0.355, 120 * line, 1.5);

	const s1 = fitSize(ctx, a, txt.intro[0], 84, W - 70);
	const s2 = fitSize(ctx, a, txt.intro[1], 84, W - 70);
	revealText(ctx, a, txt.intro[0], H * 0.45, Math.min(s1, s2), 1.0, t, { stagger: 0.05, dur: 0.7 });
	revealText(ctx, a, txt.intro[1], H * 0.45 + 92, Math.min(s1, s2), 1.6, t, {
		color: CYAN,
		stagger: 0.05,
		dur: 0.7,
		glow: 18,
	});
	ctx.restore();
}

function sceneHook(ctx: CanvasRenderingContext2D, a: FilmAssets, txt: FilmText, t: number) {
	if (t < 4 || t > 8.1) return;
	const exit = easeInOut(seg(t, 7.7, 8));
	ctx.save();
	ctx.globalAlpha = 1 - exit;
	ctx.translate(0, -exit * 60);
	// Secousse quand le dernier mot tombe
	const shake = t > 6 ? Math.sin(t * 95) * Math.exp(-(t - 6) * 9) * 7 : 0;
	ctx.translate(shake, 0);

	const top = H * 0.17;
	const s = Math.min(fitSize(ctx, a, txt.hook[0], 66, W - 70), fitSize(ctx, a, txt.hook[1], 66, W - 70));
	slamText(ctx, a, txt.hook[0], top, s, 4.0, t);
	slamText(ctx, a, txt.hook[1], top + 74, s, 4.5, t);
	const big = fitSize(ctx, a, txt.hook[2], 118, W - 50, 800);
	slamText(ctx, a, txt.hook[2], top + 190, big, 6.0, t, { color: CYAN, glow: 30 });
	ctx.restore();
}

function sceneCities(ctx: CanvasRenderingContext2D, a: FilmAssets, txt: FilmText, t: number) {
	if (t < 8 || t > 12.1) return;
	const exit = easeInOut(seg(t, 11.75, 12));
	ctx.save();
	ctx.globalAlpha = 1 - exit;

	revealText(ctx, a, txt.destLabel, H * 0.1, 16, 8.0, t, { color: CYAN, weight: 600, tracking: 8, stagger: 0.025 });

	const baseY = H * 0.37;
	txt.cities.forEach((city, i) => {
		const start = 8 + i * BEAT;
		if (t < start) return;
		// Chaque nouvelle ville pousse les précédentes vers le haut
		const age = (t - start) / BEAT;
		const k = age < 1 ? 0 : Math.floor(age) - 1 + easeOut(clamp((age % 1) / 0.3));
		const alpha = clamp(1 - k * 0.3);
		if (alpha <= 0) return;
		const size = fitSize(ctx, a, city, 60, W - 60, 800) * (1 - Math.min(k, 3) * 0.2);
		ctx.save();
		ctx.globalAlpha *= alpha;
		if (age < 1) {
			slamText(ctx, a, city, baseY, size, start, t);
		} else {
			setFont(ctx, a, size, 800);
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = MUTED;
			ctx.fillText(city, W / 2, baseY - 8 - k * 50);
		}
		ctx.restore();
		// Soulignement cyan sous la ville en cours
		if (age < 1) {
			const u = easeOut(clamp(age / 0.4));
			ctx.fillStyle = CYAN;
			ctx.fillRect(W / 2 - 40 * u, baseY + 40, 80 * u, 3);
		}
	});

	// Compteur de points : une étape par ville
	for (let i = 0; i < txt.cities.length; i++) {
		const on = t >= 8 + i * BEAT;
		ctx.fillStyle = on ? CYAN : "rgba(244, 247, 248, 0.2)";
		ctx.beginPath();
		ctx.arc(W / 2 - 63 + i * 18, H * 0.43, on ? 4 : 3, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}

function sceneProof(ctx: CanvasRenderingContext2D, a: FilmAssets, txt: FilmText, t: number) {
	if (t < 12 || t > 16.1) return;
	const cx = W / 2;
	const cy = H * 0.27;

	// 12–14 s : 24h/24 · 7j/7 dans une horloge
	if (t < 14.1) {
		const exit = easeInOut(seg(t, 13.75, 14));
		ctx.save();
		ctx.globalAlpha = 1 - exit;
		ctx.translate(-exit * 80, 0);
		const r = 170;
		ctx.strokeStyle = "rgba(244, 247, 248, 0.12)";
		ctx.lineWidth = 3;
		ctx.beginPath();
		ctx.arc(cx, cy, r, 0, Math.PI * 2);
		ctx.stroke();
		const prog = easeInOut(seg(t, 12, 13.9));
		ctx.strokeStyle = CYAN;
		ctx.lineWidth = 4;
		ctx.shadowColor = CYAN;
		ctx.shadowBlur = 14;
		ctx.beginPath();
		ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 2);
		ctx.stroke();
		ctx.shadowBlur = 0;
		// 12 graduations qui s'allument sur les croches
		for (let i = 0; i < 12; i++) {
			const on = t >= 12 + i * (BEAT / 2);
			const ang = -Math.PI / 2 + (i * Math.PI) / 6;
			ctx.strokeStyle = on ? CYAN : "rgba(244, 247, 248, 0.2)";
			ctx.lineWidth = on ? 3 : 2;
			ctx.beginPath();
			ctx.moveTo(cx + Math.cos(ang) * (r - 16), cy + Math.sin(ang) * (r - 16));
			ctx.lineTo(cx + Math.cos(ang) * (r - 6), cy + Math.sin(ang) * (r - 6));
			ctx.stroke();
		}
		slamText(ctx, a, txt.always[0], cy - 32, fitSize(ctx, a, txt.always[0], 84, 270, 800), 12.0, t);
		slamText(ctx, a, txt.always[1], cy + 50, fitSize(ctx, a, txt.always[1], 84, 270, 800), 13.0, t, {
			color: CYAN,
			glow: 22,
		});
		ctx.restore();
	}

	// 14–16 s : cinq étoiles et la note Google
	if (t >= 14) {
		const exit = easeInOut(seg(t, 15.8, 16));
		ctx.save();
		ctx.globalAlpha = 1 - exit;
		for (let i = 0; i < 5; i++) {
			const start = 14 + i * (BEAT / 2);
			if (t < start) continue;
			const p = easeOutBack(seg(t, start, start + 0.3));
			ctx.save();
			ctx.translate(cx - 120 + i * 60, cy - 70);
			ctx.scale(p, p);
			ctx.rotate((1 - p) * -0.8);
			ctx.fillStyle = GOLD;
			ctx.shadowColor = GOLD;
			ctx.shadowBlur = 22;
			star(ctx, 0, 0, 24);
			ctx.fill();
			ctx.restore();
		}
		slamText(ctx, a, txt.ratingValue, cy + 40, 120, 14.9, t, { glow: 20 });
		revealText(ctx, a, txt.ratingLabel, cy + 130, 22, 15.2, t, { color: MUTED, weight: 500, tracking: 3 });
		ctx.restore();
	}
}

function sceneOutro(ctx: CanvasRenderingContext2D, a: FilmAssets, txt: FilmText, t: number) {
	if (t < 16) return;
	const cx = W / 2;

	// Monogramme N : contour qui se trace puis se remplit
	const logoY = H * 0.27;
	const size = 150;
	const draw = easeInOut(seg(t, 16.0, 16.9));
	const fill = easeOut(seg(t, 16.6, 17.1));
	ctx.save();
	ctx.translate(cx - size / 2, logoY - size / 2);
	ctx.scale(size / 64, size / 64);
	ctx.shadowColor = CYAN;
	ctx.shadowBlur = 25 * (1 - fill * 0.5);
	ctx.lineWidth = 1.2;
	ctx.setLineDash([140 * draw, 200]);
	const paths = logo();
	ctx.strokeStyle = WHITE;
	ctx.stroke(paths.white);
	ctx.strokeStyle = CYAN;
	ctx.stroke(paths.cyan);
	ctx.setLineDash([]);
	ctx.globalAlpha = fill;
	ctx.fillStyle = WHITE;
	ctx.fill(paths.white);
	ctx.fillStyle = CYAN;
	ctx.fill(paths.cyan);
	ctx.restore();

	// Logo texte « N-drive » avec un reflet qui passe
	const wordY = H * 0.47;
	const appear = easeOut(seg(t, 16.5, 17.1));
	if (appear > 0) {
		ctx.save();
		ctx.globalAlpha = appear;
		ctx.translate(0, (1 - appear) * 30);
		setFont(ctx, a, 78, 800);
		ctx.textBaseline = "middle";
		const wN = ctx.measureText("N-").width;
		const wD = ctx.measureText("drive").width;
		const x0 = cx - (wN + wD) / 2;
		ctx.fillStyle = WHITE;
		ctx.fillText("N-", x0, wordY);
		ctx.fillStyle = CYAN;
		ctx.shadowColor = CYAN;
		ctx.shadowBlur = 18;
		ctx.fillText("drive", x0 + wN, wordY);
		ctx.shadowBlur = 0;
		// Reflet lumineux qui balaie le logo
		const sweep = seg(t, 17.2, 18.2);
		if (sweep > 0 && sweep < 1) {
			const sx = x0 - 80 + (wN + wD + 160) * sweep;
			ctx.globalCompositeOperation = "lighter";
			const g = ctx.createLinearGradient(sx - 40, 0, sx + 40, 0);
			g.addColorStop(0, "rgba(255,255,255,0)");
			g.addColorStop(0.5, "rgba(255,255,255,0.55)");
			g.addColorStop(1, "rgba(255,255,255,0)");
			ctx.fillStyle = g;
			ctx.fillText("N-drive", x0, wordY);
		}
		ctx.restore();
	}

	revealText(ctx, a, txt.tagline, H * 0.54, fitSize(ctx, a, txt.tagline, 19, W - 60, 500), 17.0, t, {
		color: MUTED,
		weight: 500,
		tracking: 2.5,
		stagger: 0.015,
	});

	// Bouton devis
	const btn = easeOutBack(seg(t, 17.6, 18.0));
	if (btn > 0) {
		ctx.save();
		ctx.translate(cx, H * 0.64);
		ctx.scale(btn, btn);
		setFont(ctx, a, 24, 700);
		const bw = ctx.measureText(txt.cta).width + 64;
		ctx.shadowColor = CYAN;
		ctx.shadowBlur = 30;
		ctx.fillStyle = CYAN;
		roundRect(ctx, -bw / 2, -30, bw, 60, 30);
		ctx.fill();
		ctx.shadowBlur = 0;
		ctx.fillStyle = "#06181a";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillText(txt.cta, 0, 1);
		ctx.restore();
	}
	revealText(ctx, a, txt.phone, H * 0.73, 26, 18.0, t, { weight: 600, tracking: 1.5, stagger: 0.02 });

	// Ligne lumineuse au pied de la carte, traversée par des phares
	const lineIn = easeOut(seg(t, 16.2, 17.2));
	const ly = H * 0.86;
	const g = ctx.createLinearGradient(0, 0, W, 0);
	g.addColorStop(0, "rgba(25, 203, 208, 0)");
	g.addColorStop(0.5, `rgba(25, 203, 208, ${0.55 * lineIn})`);
	g.addColorStop(1, "rgba(25, 203, 208, 0)");
	ctx.fillStyle = g;
	ctx.fillRect(W / 2 - (W / 2) * lineIn, ly, W * lineIn, 1.5);
	ctx.save();
	ctx.globalCompositeOperation = "lighter";
	for (const [delay, color] of [
		[16.4, "255, 214, 160"],
		[17.6, "255, 60, 70"],
	] as const) {
		const p = seg(t, delay, delay + 1.4);
		if (p <= 0 || p >= 1) continue;
		const x = -80 + (W + 160) * easeInOut(p);
		const glow = ctx.createRadialGradient(x, ly, 0, x, ly, 70);
		glow.addColorStop(0, `rgba(${color}, 0.8)`);
		glow.addColorStop(1, `rgba(${color}, 0)`);
		ctx.fillStyle = glow;
		ctx.fillRect(x - 70, ly - 70, 140, 140);
	}
	ctx.restore();
}

// ---------- Rendu d'une image ----------
export function renderFrame(ctx: CanvasRenderingContext2D, a: FilmAssets, txt: FilmText, time: number) {
	const t = clamp(time, 0, FILM_DURATION);
	const kick = kickEnv(t);

	ctx.save();
	drawBackground(ctx, t, kick);

	// Caméra : lente avancée pendant l'intro, pulsation sur le kick
	const zoom = 1 + (1 - easeOut(seg(t, 0, 4))) * 0.08 + kick * 0.012;
	ctx.translate(W / 2, H / 2);
	ctx.scale(zoom, zoom);
	ctx.translate(-W / 2, -H / 2);

	drawBokeh(ctx, a, t, kick);
	drawRoad(ctx, a, t, kick);
	sceneIntro(ctx, a, txt, t);
	sceneHook(ctx, a, txt, t);
	sceneCities(ctx, a, txt, t);
	sceneProof(ctx, a, txt, t);
	sceneOutro(ctx, a, txt, t);
	ctx.restore();

	// Flashs blancs sur les impacts, plus discrets aux changements de scène
	let flash = 0;
	for (const [at, amount] of [
		[4, 0.85],
		[8, 0.18],
		[12, 0.18],
		[14, 0.12],
		[16, 0.9],
	]) {
		if (t >= at) flash = Math.max(flash, amount * Math.exp(-(t - at) * 7));
	}
	if (flash > 0.005) {
		ctx.fillStyle = `rgba(235, 252, 255, ${flash})`;
		ctx.fillRect(0, 0, W, H);
	}

	// Vignette
	const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75);
	v.addColorStop(0, "rgba(0,0,0,0)");
	v.addColorStop(1, "rgba(0,0,0,0.65)");
	ctx.fillStyle = v;
	ctx.fillRect(0, 0, W, H);

	// Grain de film
	ctx.save();
	ctx.globalAlpha = 0.05;
	ctx.globalCompositeOperation = "overlay";
	const ox = Math.floor((t * 997) % 192);
	const oy = Math.floor((t * 571) % 192);
	ctx.translate(-ox, -oy);
	ctx.fillStyle = ctx.createPattern(a.grain, "repeat")!;
	ctx.fillRect(0, 0, W + 192, H + 192);
	ctx.restore();
}
