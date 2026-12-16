/**
 * Menu sidebar dashboard (daftar datar, teks saja). `label` = KUNCI i18n. `href` tanpa base path.
 * `count` = angka hitungan contoh di kanan menu.
 */

/** @typedef {{ href: string, label: string, count: number }} NavItem */

/** @type {NavItem[]} */
export const NAV = [
	{ href: '/dashboard', label: 'nav.dashboard', count: 6 },
	{ href: '/dashboard/reservasi', label: 'nav.reservasi', count: 14 },
	{ href: '/dashboard/layanan', label: 'nav.layanan', count: 18 },
	{ href: '/dashboard/terapis', label: 'nav.terapis', count: 7 },
	{ href: '/dashboard/member', label: 'nav.member', count: 126 },
	{ href: '/dashboard/produk', label: 'nav.produk', count: 32 }
];

export const NAV_LABELS = Object.fromEntries(NAV.map((i) => [i.href, i.label]));
