/**
 * Adegan sampul Teduh: satu botol serum (Lathe) difoto dari sudut rendah, cermin bulat (Torus + disc)
 * terpotong tepi layar, dan beberapa kelopak yang jatuh sangat pelan. Tidak ada objek yang mengorbit.
 * Warna objek diturunkan dari token tema (pucat di terang, gelap di gelap) supaya judul di atasnya tetap terbaca.
 * Hanya file di folder ini yang boleh mengimpor 'three'.
 */
import {
	WebGLRenderer,
	Scene,
	PerspectiveCamera,
	Group,
	Mesh,
	LatheGeometry,
	TorusGeometry,
	CircleGeometry,
	CylinderGeometry,
	ShapeGeometry,
	Shape,
	Vector2,
	MeshStandardMaterial,
	HemisphereLight,
	DirectionalLight,
	Color,
	DoubleSide
} from 'three';

/** @param {number} a @param {number} b @param {number} k */
const mix = (a, b, k) => new Color(a).lerp(new Color(b), k);

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ context: WebGL2RenderingContext, width: number, height: number, dpr: number, colors: Record<string, number>, reducedMotion: boolean }} opts
 */
export default function createScene(canvas, { context, width, height, dpr, colors }) {
	const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(dpr, 1.25));
	renderer.setSize(width, height, false);
	renderer.setClearColor(0x000000, 0);

	const scene = new Scene();
	const camera = new PerspectiveCamera(30, width / Math.max(1, height), 0.1, 100);

	const root = new Group();
	scene.add(root);

	const glassMat = new MeshStandardMaterial({ roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.62 });
	const liquidMat = new MeshStandardMaterial({ roughness: 0.35, metalness: 0 });
	const capMat = new MeshStandardMaterial({ roughness: 0.4, metalness: 0.35 });
	const labelMat = new MeshStandardMaterial({ roughness: 0.85, metalness: 0, side: DoubleSide });
	const mirrorRimMat = new MeshStandardMaterial({ roughness: 0.3, metalness: 0.6 });
	const mirrorMat = new MeshStandardMaterial({ roughness: 0.2, metalness: 0.2, transparent: true, opacity: 0.4 });
	const petalMat = new MeshStandardMaterial({ roughness: 0.6, metalness: 0, side: DoubleSide, transparent: true, opacity: 0.9 });
	const petalMat2 = new MeshStandardMaterial({ roughness: 0.6, metalness: 0, side: DoubleSide, transparent: true, opacity: 0.9 });

	const P = (/** @type {number} */ x, /** @type {number} */ y) => new Vector2(x, y);
	const bottle = new Group();
	root.add(bottle);
	const glass = new Mesh(
		new LatheGeometry([P(0, 0), P(0.86, 0), P(1.0, 0.1), P(1.06, 0.35), P(1.06, 2.5), P(1.0, 2.82), P(0.72, 3.08), P(0.44, 3.24), P(0.42, 3.62), P(0, 3.62)], 48),
		glassMat
	);
	bottle.add(glass);
	const liquid = new Mesh(
		new LatheGeometry([P(0, 0.12), P(0.84, 0.12), P(0.94, 0.3), P(0.94, 2.1), P(0.88, 2.2), P(0, 2.2)], 40),
		liquidMat
	);
	bottle.add(liquid);
	const label = new Mesh(new CylinderGeometry(1.085, 1.085, 1.25, 32, 1, true, -0.95, 1.9), labelMat);
	label.position.y = 1.25;
	bottle.add(label);
	const cap = new Mesh(
		new LatheGeometry([P(0, 3.55), P(0.5, 3.55), P(0.52, 3.7), P(0.52, 4.45), P(0.44, 4.6), P(0, 4.64)], 40),
		capMat
	);
	bottle.add(cap);
	bottle.position.y = -2.2;
	bottle.scale.setScalar(1.05);

	const mirror = new Group();
	mirror.add(new Mesh(new TorusGeometry(3.3, 0.13, 20, 120), mirrorRimMat));
	mirror.add(new Mesh(new CircleGeometry(3.2, 64), mirrorMat));
	mirror.position.set(2.6, 0.1, -2.2);
	mirror.rotation.set(0.08, -0.35, 0);
	root.add(mirror);

	const leaf = new Shape();
	leaf.moveTo(0, 0);
	leaf.bezierCurveTo(0.35, 0.2, 0.42, 0.75, 0, 1.15);
	leaf.bezierCurveTo(-0.42, 0.75, -0.35, 0.2, 0, 0);
	const leafGeo = new ShapeGeometry(leaf, 8);
	/** @type {{ mesh: Mesh, x: number, y: number, z: number, speed: number, phase: number, sway: number }[]} */
	const petals = [];
	for (let i = 0; i < 7; i++) {
		const m = new Mesh(leafGeo, i % 2 ? petalMat : petalMat2);
		m.scale.setScalar(0.42 + (i % 3) * 0.16);
		root.add(m);
		petals.push({ mesh: m, x: 1.2 + i * 0.55, y: 4 - i * 1.35, z: 0.8 + (i % 3) * 0.7, speed: 0.1 + (i % 4) * 0.035, phase: i * 1.7, sway: 0.4 + (i % 3) * 0.2 });
	}

	const hemi = new HemisphereLight(0xffffff, 0xffffff, 1.1);
	scene.add(hemi);
	const key = new DirectionalLight(0xfff1dc, 3);
	key.position.set(-5, 6, 6);
	scene.add(key);
	const rim = new DirectionalLight(0xffffff, 1.6);
	rim.position.set(6, 2, -3);
	scene.add(rim);

	/** @param {Record<string, number>} c */
	function paint(c) {
		glassMat.color = mix(c.page, c.primary, 0.3);
		liquidMat.color = mix(c.page, c.primary, 0.55);
		capMat.color = mix(c.accent, c.fg, 0.2);
		labelMat.color = new Color(c.page).getHSL({ h: 0, s: 0, l: 0 }).l < 0.5 ? new Color(0xd8d2bc) : new Color(0xf6f2e4);
		mirrorRimMat.color = mix(c.accent, c.page, 0.15);
		mirrorMat.color = mix(c.page, c.accent, 0.22);
		petalMat.color = mix(c.page, c.primary, 0.4);
		petalMat2.color = mix(c.page, c.accent, 0.5);
		hemi.color = mix(c.page, 0xffffff, 0.5);
		hemi.groundColor = mix(c.page, c.accent, 0.3);
	}
	paint(colors);

	let px = 0;
	let py = 0;
	let tx = 0;
	let ty = 0;
	let aspect = width / Math.max(1, height);
	let last = -1;
	// Renderer software (tanpa GPU): cukup gambar sekali dan saat ukuran atau warna berubah.
	const dbg = context.getExtension('WEBGL_debug_renderer_info');
	const gpu = dbg ? String(context.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
	const software = /swiftshader|llvmpipe|software/i.test(gpu);
	let dirty = 2;

	/** @param {number} w @param {number} h */
	function fit(w, h) {
		aspect = w / Math.max(1, h);
		camera.aspect = aspect;
		camera.position.set(0, -1.2, aspect < 1 ? 15 / Math.max(0.55, aspect) : 15);
		camera.lookAt(0, 0.2, 0);
		root.position.x = aspect > 1 ? 1.2 : 0;
		camera.updateProjectionMatrix();
	}
	fit(width, height);

	return {
		/** @param {number} t detik */
		render(t) {
			// Batasi sekitar 30 fps supaya ringan di perangkat tanpa GPU.
			if (software && dirty <= 0) return;
			if (last >= 0 && t - last < 0.033 && t > 0.1) return;
			dirty--;
			last = t;
			px += (tx - px) * 0.04;
			py += (ty - py) * 0.04;
			bottle.rotation.y = t * 0.11 + px * 0.6;
			root.rotation.x = py * 0.1;
			root.rotation.z = -0.1;
			mirror.rotation.y = -0.35 + Math.sin(t * 0.2) * 0.08 + px * 0.1;
			bottle.position.y = -2.2 + Math.sin(t * 0.5) * 0.06;
			for (const p of petals) {
				const y = ((p.y - t * p.speed * 4 + 6) % 11) - 5;
				p.mesh.position.set(p.x + Math.sin(t * 0.4 + p.phase) * p.sway, y, p.z);
				p.mesh.rotation.set(Math.sin(t * 0.3 + p.phase) * 0.9, t * 0.2 + p.phase, Math.cos(t * 0.35 + p.phase) * 0.8);
			}
			renderer.render(scene, camera);
		},
		/** @param {number} w @param {number} h */
		resize(w, h) {
			renderer.setSize(w, h, false);
			fit(w, h);
			dirty = 2;
		},
		/** @param {Record<string, number>} c */
		setColors(c) {
			paint(c);
			dirty = 2;
		},
		/** @param {number} x -1..1 @param {number} y -1..1 */
		pointer(x, y) {
			tx = x;
			ty = y;
		},
		dispose() {
			scene.traverse((obj) => {
				const m = /** @type {any} */ (obj);
				m.geometry?.dispose?.();
			});
			for (const m of [glassMat, liquidMat, capMat, labelMat, mirrorRimMat, mirrorMat, petalMat, petalMat2]) m.dispose();
			renderer.dispose();
		}
	};
}
