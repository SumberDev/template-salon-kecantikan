/**
 * Isi kotak masuk operasional (deterministik). Teks pesan ada di i18n (inbox.m<n>); di sini hanya fakta dan rujukan data.
 * type: booking | change | complaint | reminder. detail: jenis panel (jadwal, keluhan, stok, member, h1).
 */
import { makeReservations, makeProducts, makeMembers, makeTherapists, addDays, TODAY, daysLeft } from './salon.js';

export function makeInbox() {
	const products = makeProducts();
	const members = makeMembers();
	const therapists = makeReservations().therapists;
	const soon = [...products].filter((p) => p.expiryDays >= 0).sort((a, b) => a.expiryDays - b.expiryDays)[0];
	const over = [...products].sort((a, b) => a.expiryDays - b.expiryDays)[0];
	const lowMember = [...members].filter((m) => m.left > 0).sort((a, b) => a.left - b.left)[0];
	const endedMember = [...members].filter((m) => daysLeft(m.validUntil) < 0 && m.left > 0)[0] ?? members[3];
	const th = (/** @type {number} */ i) => therapists[i % therapists.length].name;

	return [
		{ id: 'm1', type: 'booking', detail: 'jadwal', unread: true, day: 0, time: '08.42', from: 'Citra Wulandari', phone: '0812-3377-5120', service: 'Facial hydra', date: addDays(TODAY, 1), start: 600, therapist: th(1), room: 'Ruang Melati' },
		{ id: 'm2', type: 'complaint', detail: 'keluhan', unread: true, day: 0, time: '08.15', from: 'Farah Utami', phone: '0821-5290-4418', service: 'Highlight setengah kepala', date: addDays(TODAY, -2), therapist: th(0) },
		{ id: 'm3', type: 'reminder', detail: 'stok', unread: true, day: 0, time: '07.50', product: soon },
		{ id: 'm4', type: 'change', detail: 'jadwal', unread: true, day: 0, time: '07.31', from: 'Endah Pratama', phone: '0857-1204-9936', service: 'Gel polish', date: addDays(TODAY, 2), start: 660, therapist: th(2), room: 'Meja Kuku', oldDate: addDays(TODAY, 1), oldStart: 840 },
		{ id: 'm5', type: 'booking', detail: 'jadwal', unread: true, day: 0, time: '06.58', from: 'Rahma Syahputra', phone: '0813-4471-0872', service: 'Hair spa', date: addDays(TODAY, 2), start: 780, therapist: th(0), room: 'Kursi Rambut' },
		{ id: 'm6', type: 'reminder', detail: 'h1', unread: true, day: 0, time: '06.00', date: addDays(TODAY, 1) },
		{ id: 'm7', type: 'reminder', detail: 'member', unread: false, day: -1, time: '17.40', member: lowMember },
		{ id: 'm8', type: 'complaint', detail: 'keluhan', unread: false, day: -1, time: '16.20', from: 'Hesti Nugroho', phone: '0877-6102-3345', service: 'Facial acne care', date: addDays(TODAY, -1), therapist: th(1) },
		{ id: 'm9', type: 'booking', detail: 'jadwal', unread: false, day: -1, time: '15.05', from: 'Tiara Setiawan', phone: '0852-9033-7716', service: 'Paket Pengantin Kenanga', date: addDays(TODAY, 18), start: 480, therapist: th(3), room: 'Ruang Rias' },
		{ id: 'm10', type: 'reminder', detail: 'stok', unread: false, day: -1, time: '14.30', product: over },
		{ id: 'm11', type: 'change', detail: 'jadwal', unread: false, day: -2, time: '12.10', from: 'Gita Firmansyah', phone: '0895-2210-6643', service: 'Creambath', date: addDays(TODAY, 3), start: 540, therapist: th(4), room: 'Kursi Rambut', oldDate: addDays(TODAY, 3), oldStart: 720 },
		{ id: 'm12', type: 'reminder', detail: 'member', unread: false, day: -2, time: '10.45', member: endedMember }
	];
}
