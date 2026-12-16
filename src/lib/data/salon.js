/**
 * Data contoh Teduh (deterministik). Semua nama, nomor telepon, dan alamat fiktif.
 * Tanggal memakai string 'YYYY-MM-DD' supaya stabil di zona waktu mana pun. REF_DATE = hari ini di demo (1 Desember 2026, pukul 09.00).
 */
import { createRng, person, code } from './dummy.js';

export const TODAY = '2026-12-01';
export const NOW_MIN = 9 * 60;
export const DAY_START = 9 * 60;
export const DAY_END = 20 * 60;

/** @param {string} d @param {number} n */
export function addDays(d, n) {
	const x = new Date(`${d}T12:00:00Z`);
	x.setUTCDate(x.getUTCDate() + n);
	return x.toISOString().slice(0, 10);
}
/** @param {string} d */
export const toDate = (d) => new Date(`${d}T12:00:00+07:00`);
/** @param {number} m */
export const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`;
/** @param {string} s 'HH.MM' atau 'HH:MM' */
export const toMin = (s) => {
	const [h, m] = s.split(/[.:]/).map(Number);
	return h * 60 + (m || 0);
};

export const SERVICE_CATEGORIES = ['rambut', 'wajah', 'kuku', 'tubuh', 'pengantin'];
export const ROOMS = ['Ruang Melati', 'Ruang Kenanga', 'Ruang Anggrek', 'Kursi Rambut', 'Meja Kuku', 'Ruang Rias'];
/** Ruangan menurut kategori layanan. */
const ROOM_OF = { rambut: 'Kursi Rambut', wajah: 'Ruang Melati', kuku: 'Meja Kuku', tubuh: 'Ruang Anggrek', pengantin: 'Ruang Rias' };

/** [nama, kategori, durasi menit, harga, isi paket (opsional)] */
const SERVICE_SEED = [
	['Potong rambut wanita', 'rambut', 45, 85000],
	['Creambath', 'rambut', 60, 120000],
	['Hair spa', 'rambut', 75, 175000],
	['Smoothing rambut', 'rambut', 180, 650000],
	['Pewarnaan akar', 'rambut', 90, 320000],
	['Highlight setengah kepala', 'rambut', 150, 580000],
	['Blow dry dan catok', 'rambut', 40, 95000],
	['Keratin treatment', 'rambut', 150, 750000],
	['Facial brightening', 'wajah', 75, 225000],
	['Facial acne care', 'wajah', 80, 250000],
	['Microdermabrasi', 'wajah', 60, 350000],
	['Peeling ringan', 'wajah', 50, 300000],
	['Totok wajah', 'wajah', 40, 110000],
	['Facial hydra', 'wajah', 90, 385000],
	['Shaping alis', 'wajah', 20, 55000],
	['Manicure', 'kuku', 40, 70000],
	['Pedicure', 'kuku', 50, 90000],
	['Gel polish', 'kuku', 60, 150000],
	['Nail art per kuku', 'kuku', 15, 15000],
	['Lepas gel', 'kuku', 25, 40000],
	['Lulur tubuh', 'tubuh', 75, 210000],
	['Body massage', 'tubuh', 90, 240000],
	['Mandi rempah', 'tubuh', 60, 185000],
	['Waxing kaki', 'tubuh', 45, 130000],
	['Refleksi kaki', 'tubuh', 45, 100000],
	['Paket Pengantin Melati', 'pengantin', 480, 4800000, 'Rias akad, rias resepsi, sanggul, creambath, lulur, manicure, pedicure'],
	['Paket Pengantin Kenanga', 'pengantin', 540, 6500000, 'Rias akad, rias resepsi, dua kali ganti busana, hair spa, lulur, mandi rempah'],
	['Paket Prewedding Glow', 'pengantin', 240, 1650000, 'Facial hydra, hair spa, rias foto, sanggul sederhana'],
	['Paket Siraman', 'pengantin', 180, 1250000, 'Lulur, mandi rempah, rias siraman, rangkaian bunga'],
	['Rias wisuda', 'pengantin', 90, 450000, 'Rias wajah, sanggul atau tata rambut, kerudung']
];

export function makeServices() {
	return SERVICE_SEED.map(([name, category, duration, price, contents], i) => ({
		id: code(i + 1, 'LYN', 3),
		name,
		category,
		duration,
		price,
		contents: contents ?? '',
		active: i % 11 !== 7
	}));
}

const BRANCHES = ['Dinoyo', 'Sawojajar', 'Araya'];
const SKILLS = ['rambut', 'wajah', 'kuku', 'tubuh', 'rias'];
export const SHIFTS = ['pagi', 'siang', 'penuh'];
export const SHIFT_HOURS = { pagi: '08.00-15.00', siang: '12.00-20.00', penuh: '09.00-18.00' };

export function makeTherapists(count = 26) {
	const rng = createRng(31);
	return Array.from({ length: count }, (_, i) => {
		const p = person(rng);
		const main = rng.pick(SKILLS);
		const second = rng.pick(SKILLS.filter((s) => s !== main));
		const off = rng.int(0, 6);
		return {
			id: code(i + 1, 'TRP', 3),
			name: p.name,
			phone: p.phone,
			branch: i < 10 ? BRANCHES[0] : rng.pick(BRANCHES),
			skills: rng.bool(0.6) ? [main, second] : [main],
			shift: rng.weighted(SHIFTS, [3, 3, 4]),
			days: Array.from({ length: 7 }, (_, d) => d !== off && !(d === (off + 3) % 7 && rng.bool(0.4))),
			commission: rng.pick([20, 25, 25, 30, 30, 35]),
			status: rng.weighted(['active', 'leave', 'sick'], [20, 2, 1]),
			joined: `20${rng.int(19, 26)}-${String(rng.int(1, 12)).padStart(2, '0')}-${String(rng.int(1, 28)).padStart(2, '0')}`
		};
	});
}

const SKILL_OF_CATEGORY = { rambut: 'rambut', wajah: 'wajah', kuku: 'kuku', tubuh: 'tubuh', pengantin: 'rias' };

/** Reservasi 28 Nov sampai 4 Des 2026. Delapan terapis cabang Dinoyo, tanpa jadwal tumpang tindih. */
export function makeReservations() {
	const rng = createRng(77);
	const services = makeServices().filter((s) => s.duration <= 180 && s.active);
	const therapists = makeTherapists().filter((x) => x.branch === 'Dinoyo' && x.status === 'active').slice(0, 8);
	const rows = [];
	let n = 0;
	for (let d = -3; d <= 3; d++) {
		const date = addDays(TODAY, d);
		for (const th of therapists) {
			if (!rng.bool(0.78)) continue;
			let cursor = DAY_START + rng.pick([0, 0, 30, 60, 90]);
			const slots = rng.int(1, 3);
			for (let k = 0; k < slots; k++) {
				const pool = services.filter((s) => th.skills.includes(SKILL_OF_CATEGORY[s.category]));
				if (!pool.length) break;
				const svc = rng.pick(pool);
				if (cursor + svc.duration > DAY_END) break;
				const p = person(rng);
				n++;
				const end = cursor + svc.duration;
				let status;
				if (d < 0) status = rng.weighted(['done', 'cancelled', 'noshow'], [14, 2, 1]);
				else if (d === 0) status = end <= NOW_MIN ? 'done' : cursor <= NOW_MIN ? 'ongoing' : rng.weighted(['confirmed', 'scheduled'], [3, 1]);
				else status = rng.weighted(['scheduled', 'confirmed', 'cancelled'], [5, 4, 1]);
				rows.push({
					id: code(n, 'RSV', 4),
					customer: p.name,
					phone: p.phone,
					serviceId: svc.id,
					service: svc.name,
					category: svc.category,
					therapistId: th.id,
					therapist: th.name,
					room: svc.category === 'pengantin' ? 'Ruang Rias' : ROOM_OF[svc.category],
					date,
					start: cursor,
					end,
					status,
					reminder: d >= 0 && status !== 'cancelled' ? rng.bool(0.7) : false,
					price: svc.price
				});
				cursor = end + rng.pick([15, 15, 30]);
			}
		}
	}
	return { rows, therapists };
}

export const PRODUCT_TYPES = ['pakai', 'jual'];
const PRODUCT_SEED = [
	['Serum vitamin C 30 ml', 'wajah', 'jual', 'botol', 185000],
	['Masker lumpur hijau 100 g', 'wajah', 'pakai', 'pot', 62000],
	['Krim malam peremaja 50 g', 'wajah', 'jual', 'pot', 148000],
	['Toner bunga melati 150 ml', 'wajah', 'jual', 'botol', 79000],
	['Gel lidah buaya 250 g', 'wajah', 'pakai', 'tube', 45000],
	['Pelembap harian SPF 30', 'wajah', 'jual', 'tube', 96000],
	['Cairan pembersih wajah 200 ml', 'wajah', 'pakai', 'botol', 58000],
	['Sampo kelapa 250 ml', 'rambut', 'jual', 'botol', 68000],
	['Kondisioner argan 250 ml', 'rambut', 'jual', 'botol', 74000],
	['Hair mask kemiri 500 g', 'rambut', 'pakai', 'pot', 135000],
	['Minyak rambut zaitun 100 ml', 'rambut', 'jual', 'botol', 88000],
	['Cat rambut cokelat tua 60 g', 'rambut', 'pakai', 'tube', 38000],
	['Cat rambut hitam alami 60 g', 'rambut', 'pakai', 'tube', 38000],
	['Krim pelurus keratin 1 kg', 'rambut', 'pakai', 'pot', 410000],
	['Vitamin rambut 50 ml', 'rambut', 'jual', 'botol', 92000],
	['Cat kuku gel merah marun', 'kuku', 'pakai', 'botol', 55000],
	['Cat kuku gel nude', 'kuku', 'pakai', 'botol', 55000],
	['Base coat dan top coat', 'kuku', 'pakai', 'set', 98000],
	['Pelembut kutikula 15 ml', 'kuku', 'jual', 'botol', 42000],
	['Penghapus cat kuku 100 ml', 'kuku', 'pakai', 'botol', 24000],
	['Lulur bengkoang 500 g', 'tubuh', 'pakai', 'pot', 85000],
	['Body butter kakao 200 g', 'tubuh', 'jual', 'pot', 119000],
	['Minyak pijat sereh 250 ml', 'tubuh', 'pakai', 'botol', 76000],
	['Rempah mandi sachet', 'tubuh', 'pakai', 'sachet', 12000],
	['Lilin waxing hijau 400 g', 'tubuh', 'pakai', 'pot', 89000],
	['Sabun cair lavender 500 ml', 'tubuh', 'jual', 'botol', 64000],
	['Krim tangan shea 75 g', 'tubuh', 'jual', 'tube', 52000],
	['Kapas wajah 100 lembar', 'wajah', 'pakai', 'pak', 18000],
	['Masker lembaran hidrasi', 'wajah', 'jual', 'sachet', 28000],
	['Bedak tabur rias pengantin', 'wajah', 'pakai', 'pot', 215000]
];

export function makeProducts() {
	const rng = createRng(53);
	return PRODUCT_SEED.map(([name, category, type, unit, price], i) => {
		const days = rng.weighted([rng.int(-20, -2), rng.int(3, 60), rng.int(61, 540)], [1, 3, 8]);
		const minStock = rng.pick([4, 5, 6, 8, 10]);
		const stock = rng.weighted([rng.int(0, 1), rng.int(2, minStock), rng.int(minStock + 1, 48)], [1, 3, 8]);
		return {
			id: code(i + 1, 'PRD', 3),
			sku: `TDH-${rng.digits(5)}`,
			name,
			category,
			type,
			unit,
			price,
			stock,
			minStock,
			expiry: addDays(TODAY, days),
			expiryDays: days
		};
	});
}

/** Sisa hari menuju kedaluwarsa dari TODAY. @param {string} d */
export function daysLeft(d) {
	return Math.round((toDate(d).getTime() - toDate(TODAY).getTime()) / 86400000);
}
/** @param {{ expiry: string }} p @returns {'expired'|'soon'|'ok'} */
export function expiryState(p) {
	const n = daysLeft(p.expiry);
	return n < 0 ? 'expired' : n <= 60 ? 'soon' : 'ok';
}

export const MEMBER_PACKAGES = [
	{ id: 'facial10', name: 'Facial 10 sesi', sessions: 10, price: 1950000 },
	{ id: 'hairspa6', name: 'Hair spa 6 sesi', sessions: 6, price: 900000 },
	{ id: 'glow12', name: 'Paket Glow 12 sesi', sessions: 12, price: 3400000 },
	{ id: 'cream8', name: 'Creambath 8 sesi', sessions: 8, price: 800000 },
	{ id: 'nail6', name: 'Manicure pedicure 6 sesi', sessions: 6, price: 780000 },
	{ id: 'body5', name: 'Body spa 5 sesi', sessions: 5, price: 950000 }
];
export const MEMBER_LEVELS = ['melati', 'kenanga', 'anggrek'];

export function makeMembers() {
	const rng = createRng(91);
	const services = makeServices();
	const therapists = makeTherapists();
	return Array.from({ length: 28 }, (_, i) => {
		const p = person(rng);
		const pkg = rng.pick(MEMBER_PACKAGES);
		const used = rng.int(0, pkg.sessions);
		const joinedAgo = rng.int(20, 400);
		const history = Array.from({ length: Math.min(used, 6) }, (_, k) => ({
			date: addDays(TODAY, -(k * rng.int(9, 24) + rng.int(1, 6))),
			service: rng.pick(services.filter((s) => s.duration <= 120)).name,
			therapist: rng.pick(therapists).name
		}));
		return {
			id: code(i + 1, 'MBR', 3),
			name: p.name,
			phone: p.phone,
			city: p.city,
			packageId: pkg.id,
			package: pkg.name,
			total: pkg.sessions,
			used,
			left: pkg.sessions - used,
			level: rng.weighted(MEMBER_LEVELS, [6, 3, 1]),
			joined: addDays(TODAY, -joinedAgo),
			validUntil: addDays(TODAY, rng.int(-12, 240)),
			paid: pkg.price,
			history
		};
	});
}
