/**
 * Bande-son originale du film N-drive, synthétisée dans le navigateur (Web Audio).
 * 120 BPM, la mineur, 20 secondes : intro (0–4 s), drop (4–16 s), outro (16–20 s).
 * Tout est programmé d'avance à partir de t0 ; l'horloge audio sert aussi d'horloge à l'image.
 */

export const FILM_DURATION = 20;
export const BEAT = 0.5; // 120 BPM
const BAR = BEAT * 4;

// Accords par mesure (2 s) : basse + notes du pad, en notes MIDI
const AM9 = { bass: 33, pad: [57, 60, 64, 67, 71] };
const FMAJ7 = { bass: 29, pad: [53, 57, 60, 64, 69] };
const CMAJ7 = { bass: 36, pad: [55, 60, 64, 67, 71] };
const G6 = { bass: 31, pad: [55, 59, 62, 64, 67] };
const PROGRESSION = [AM9, FMAJ7, CMAJ7, G6, AM9, FMAJ7, CMAJ7, G6, AM9, AM9];

const midi = (n: number) => 440 * 2 ** ((n - 69) / 12);

export type FilmAudio = {
	ctx: AudioContext;
	/** Volume général : sert au bouton muet */
	master: GainNode;
	/** Instant (horloge audio) où le film commence */
	t0: number;
};

export function createFilmAudio(muted: boolean): FilmAudio {
	const AudioCtx =
		window.AudioContext ??
		(window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
	const ctx = new AudioCtx();

	const master = ctx.createGain();
	master.gain.value = muted ? 0 : 0.9;
	const comp = ctx.createDynamicsCompressor();
	comp.threshold.value = -14;
	comp.ratio.value = 4;
	comp.attack.value = 0.005;
	comp.release.value = 0.2;
	master.connect(comp).connect(ctx.destination);

	const t0 = ctx.currentTime + 0.15;
	scheduleTrack(ctx, master, t0);
	return { ctx, master, t0 };
}

export function setMuted(audio: FilmAudio, muted: boolean) {
	audio.master.gain.setTargetAtTime(muted ? 0 : 0.9, audio.ctx.currentTime, 0.05);
}

function scheduleTrack(ctx: AudioContext, out: AudioNode, t0: number) {
	const at = (t: number) => t0 + t;

	// Fondu final, avant le volume général
	const fade = ctx.createGain();
	fade.gain.setValueAtTime(1, at(18.8));
	fade.gain.linearRampToValueAtTime(0, at(FILM_DURATION + 0.3));
	fade.connect(out);

	// Bruit blanc partagé (charleys, clap, montées)
	const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
	const data = noiseBuffer.getChannelData(0);
	for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
	const noise = (start: number, dur: number) => {
		const src = ctx.createBufferSource();
		src.buffer = noiseBuffer;
		src.loop = dur > 1.9;
		src.start(at(start));
		src.stop(at(start + dur));
		return src;
	};

	// Réverbération : réponse impulsionnelle générée (bruit qui décroît)
	const reverb = ctx.createConvolver();
	const irLength = Math.floor(ctx.sampleRate * 2.8);
	const ir = ctx.createBuffer(2, irLength, ctx.sampleRate);
	for (let c = 0; c < 2; c++) {
		const ch = ir.getChannelData(c);
		for (let i = 0; i < irLength; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / irLength) ** 3;
	}
	reverb.buffer = ir;
	const reverbOut = ctx.createGain();
	reverbOut.gain.value = 0.35;
	reverb.connect(reverbOut).connect(fade);

	// Écho rythmé (croche pointée) pour l'arpège et les cloches
	const delay = ctx.createDelay(1);
	delay.delayTime.value = BEAT * 0.75;
	const feedback = ctx.createGain();
	feedback.gain.value = 0.38;
	const delayTone = ctx.createBiquadFilter();
	delayTone.type = "lowpass";
	delayTone.frequency.value = 3000;
	delay.connect(delayTone).connect(feedback).connect(delay);
	const delayOut = ctx.createGain();
	delayOut.gain.value = 0.45;
	delayTone.connect(delayOut);
	delayOut.connect(fade);
	delayOut.connect(reverb);

	// Bus musique avec « pompe » sur chaque kick (sidechain)
	const duck = ctx.createGain();
	duck.connect(fade);
	const drums = ctx.createGain();
	drums.gain.value = 0.9;
	drums.connect(fade);

	// ===== Pad =====
	const padFilter = ctx.createBiquadFilter();
	padFilter.type = "lowpass";
	padFilter.Q.value = 0.7;
	padFilter.frequency.setValueAtTime(350, at(0));
	padFilter.frequency.exponentialRampToValueAtTime(1300, at(3.9));
	padFilter.frequency.setValueAtTime(2600, at(4));
	padFilter.frequency.setValueAtTime(2600, at(16));
	padFilter.frequency.exponentialRampToValueAtTime(450, at(FILM_DURATION));
	padFilter.connect(duck);
	padFilter.connect(reverb);

	PROGRESSION.forEach((chord, bar) => {
		const start = bar * BAR;
		const end = start + BAR;
		for (const note of chord.pad) {
			for (const detune of [-8, 8]) {
				const osc = ctx.createOscillator();
				osc.type = "sawtooth";
				osc.frequency.value = midi(note);
				osc.detune.value = detune;
				const g = ctx.createGain();
				g.gain.setValueAtTime(0, at(start));
				g.gain.linearRampToValueAtTime(0.03, at(start + 0.5));
				g.gain.setValueAtTime(0.03, at(end));
				g.gain.linearRampToValueAtTime(0, at(end + 0.9));
				osc.connect(g).connect(padFilter);
				osc.start(at(start));
				osc.stop(at(end + 1));
			}
		}
	});

	// ===== Batterie et basse (4–16 s) =====
	for (let t = 4; t < 16; t += BEAT) {
		kick(t, 1);
		// Pompe : la musique s'efface sous le kick puis revient
		duck.gain.setValueAtTime(0.35, at(t));
		duck.gain.linearRampToValueAtTime(1, at(t + 0.22));
		hat(t + BEAT / 2, 0.12, 0.09); // charley ouvert à contretemps
		const beatIndex = Math.round((t - 4) / BEAT);
		if (beatIndex % 2 === 1) clap(t, 0.35);
		if (t >= 8) {
			hat(t + BEAT / 4, 0.045, 0.03);
			hat(t + (BEAT * 3) / 4, 0.045, 0.03);
		}
	}
	// Roulement de caisse claire qui monte vers l'outro
	for (let i = 0; i < 12; i++) clap(14.5 + i * 0.125, 0.08 + i * 0.025, 1200 + i * 150);

	for (let step = 0; step < 48; step++) {
		const t = 4 + step * (BEAT / 2);
		const chord = PROGRESSION[Math.floor(t / BAR)];
		const pos = step % 8;
		const octave = pos === 3 || pos === 7 ? 12 : 0;
		bass(t, chord.bass + octave, pos % 2 === 1 ? 0.24 : 0.15);
	}

	// ===== Arpège (8–16 s) =====
	const ARP = [0, 2, 1, 3, 2, 4, 3, 1];
	for (let i = 0; i < 32; i++) {
		const t = 8 + i * (BEAT / 4);
		const chord = PROGRESSION[Math.floor(t / BAR)];
		pluck(t, chord.pad[ARP[i % ARP.length]] + 12, 0.045);
	}

	// ===== Cloches : thème d'intro et d'outro =====
	[
		[0.5, 76],
		[1.0, 72],
		[1.5, 69],
		[2.5, 77],
		[3.0, 72],
		[3.5, 69],
	].forEach(([t, n]) => bell(t, n, 0.07, 1.4));
	[
		[16.5, 81],
		[17.0, 76],
		[17.5, 72],
		[18.5, 69],
	].forEach(([t, n]) => bell(t, n, 0.08, 2.2));

	// ===== Montées et impacts =====
	riser(2, 4, 0.22);
	riser(14, 16, 0.25);
	impact(4);
	impact(16);
	kick(16, 1.1);

	// ----- Instruments -----
	function kick(t: number, vel: number) {
		const osc = ctx.createOscillator();
		osc.frequency.setValueAtTime(150, at(t));
		osc.frequency.exponentialRampToValueAtTime(45, at(t + 0.12));
		const g = ctx.createGain();
		g.gain.setValueAtTime(vel, at(t));
		g.gain.exponentialRampToValueAtTime(0.001, at(t + 0.45));
		osc.connect(g).connect(drums);
		osc.start(at(t));
		osc.stop(at(t + 0.5));
	}

	function hat(t: number, vel: number, decay: number) {
		const src = noise(t, decay + 0.05);
		const hp = ctx.createBiquadFilter();
		hp.type = "highpass";
		hp.frequency.value = 7000;
		const g = ctx.createGain();
		g.gain.setValueAtTime(vel, at(t));
		g.gain.exponentialRampToValueAtTime(0.001, at(t + decay));
		src.connect(hp).connect(g).connect(drums);
	}

	function clap(t: number, vel: number, freq = 1500) {
		const src = noise(t, 0.25);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.value = freq;
		bp.Q.value = 0.8;
		const g = ctx.createGain();
		// Trois petites attaques rapprochées : le grain d'un clap
		g.gain.setValueAtTime(0, at(t));
		for (const offset of [0, 0.012, 0.024]) {
			g.gain.setValueAtTime(vel, at(t + offset));
			g.gain.exponentialRampToValueAtTime(vel * 0.3, at(t + offset + 0.01));
		}
		g.gain.exponentialRampToValueAtTime(0.001, at(t + 0.2));
		src.connect(bp).connect(g);
		g.connect(drums);
		g.connect(reverb);
	}

	function bass(t: number, note: number, vel: number) {
		const dur = BEAT / 2 - 0.02;
		const saw = ctx.createOscillator();
		saw.type = "sawtooth";
		saw.frequency.value = midi(note);
		const sub = ctx.createOscillator();
		sub.frequency.value = midi(note);
		const lp = ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.Q.value = 4;
		lp.frequency.setValueAtTime(1400, at(t));
		lp.frequency.exponentialRampToValueAtTime(380, at(t + dur));
		const g = ctx.createGain();
		g.gain.setValueAtTime(vel, at(t));
		g.gain.exponentialRampToValueAtTime(0.001, at(t + dur));
		saw.connect(lp);
		sub.connect(lp);
		lp.connect(g).connect(duck);
		for (const o of [saw, sub]) {
			o.start(at(t));
			o.stop(at(t + dur + 0.02));
		}
	}

	function pluck(t: number, note: number, vel: number) {
		const osc = ctx.createOscillator();
		osc.type = "square";
		osc.frequency.value = midi(note);
		const lp = ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.frequency.value = 2500;
		const g = ctx.createGain();
		g.gain.setValueAtTime(0, at(t));
		g.gain.linearRampToValueAtTime(vel, at(t + 0.003));
		g.gain.exponentialRampToValueAtTime(0.001, at(t + 0.18));
		osc.connect(lp).connect(g);
		g.connect(duck);
		g.connect(delay);
		osc.start(at(t));
		osc.stop(at(t + 0.2));
	}

	function bell(t: number, note: number, vel: number, decay: number) {
		const g = ctx.createGain();
		g.gain.setValueAtTime(0, at(t));
		g.gain.linearRampToValueAtTime(vel, at(t + 0.005));
		g.gain.exponentialRampToValueAtTime(0.001, at(t + decay));
		// Fondamentale + harmonique inharmonique : un timbre de cloche
		[
			[1, 1],
			[2.76, 0.25],
		].forEach(([ratio, level]) => {
			const osc = ctx.createOscillator();
			osc.frequency.value = midi(note) * ratio;
			const lv = ctx.createGain();
			lv.gain.value = level;
			osc.connect(lv).connect(g);
			osc.start(at(t));
			osc.stop(at(t + decay));
		});
		g.connect(fade);
		g.connect(delay);
		g.connect(reverb);
	}

	function riser(start: number, end: number, vel: number) {
		const src = noise(start, end - start);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.Q.value = 3;
		bp.frequency.setValueAtTime(400, at(start));
		bp.frequency.exponentialRampToValueAtTime(8000, at(end));
		const g = ctx.createGain();
		g.gain.setValueAtTime(0.001, at(start));
		g.gain.exponentialRampToValueAtTime(vel, at(end - 0.02));
		g.gain.linearRampToValueAtTime(0, at(end));
		src.connect(bp).connect(g);
		g.connect(fade);
		g.connect(reverb);
	}

	function impact(t: number) {
		const boom = ctx.createOscillator();
		boom.frequency.setValueAtTime(70, at(t));
		boom.frequency.exponentialRampToValueAtTime(32, at(t + 1.2));
		const bg = ctx.createGain();
		bg.gain.setValueAtTime(0.7, at(t));
		bg.gain.exponentialRampToValueAtTime(0.001, at(t + 1.8));
		boom.connect(bg).connect(drums);
		boom.start(at(t));
		boom.stop(at(t + 1.9));

		const crash = noise(t, 2.3);
		const hp = ctx.createBiquadFilter();
		hp.type = "highpass";
		hp.frequency.value = 4000;
		const cg = ctx.createGain();
		cg.gain.setValueAtTime(0.22, at(t));
		cg.gain.exponentialRampToValueAtTime(0.001, at(t + 2.2));
		crash.connect(hp).connect(cg);
		cg.connect(drums);
		cg.connect(reverb);
	}
}
