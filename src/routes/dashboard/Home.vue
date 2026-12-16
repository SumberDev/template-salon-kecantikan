<script setup>
/**
 * Beranda "Kotak masuk operasional": daftar hal masuk di kiri (booking, ubah jadwal, keluhan, pengingat),
 * panel detail dengan aksi di kanan. Grafik kecil hanya muncul di panel detail bila relevan.
 */
import { computed, ref } from 'vue';
import { ArrowLeft, CheckCheck, Phone, CalendarPlus } from '@lucide/vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import Card from '../../lib/components/Card.vue';
import Badge from '../../lib/components/Badge.vue';
import Button from '../../lib/components/Button.vue';
import Segmented from '../../lib/components/Segmented.vue';
import SessionDots from '../../lib/components/SessionDots.vue';
import HourBars from '../../lib/charts/HourBars.vue';
import ExpiryRuler from '../../lib/charts/ExpiryRuler.vue';
import { makeInbox } from '../../lib/data/inbox.js';
import { makeReservations, hhmm, toDate, addDays, TODAY } from '../../lib/data/salon.js';
import { formatDate } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.dashboard')} · ${t('brand.name')}`);

const items = ref(makeInbox());
const { rows: reservations } = makeReservations();
const filter = ref('all');
const selectedId = ref(/** @type {string | null} */ (null));
const doneIds = ref(/** @type {string[]} */ ([]));

const GROUP = { booking: 'booking', change: 'booking', complaint: 'complaint', reminder: 'reminder' };
const TONE = { booking: 'primary', change: 'info', complaint: 'danger', reminder: 'warning' };

const filtered = computed(() => items.value.filter((i) => filter.value === 'all' || GROUP[i.type] === filter.value));
const filterOptions = computed(() => [
	{ value: 'all', label: t('inbox.filter.all'), count: items.value.length },
	{ value: 'booking', label: t('inbox.filter.booking'), count: items.value.filter((i) => GROUP[i.type] === 'booking').length },
	{ value: 'complaint', label: t('inbox.filter.complaint'), count: items.value.filter((i) => i.type === 'complaint').length },
	{ value: 'reminder', label: t('inbox.filter.reminder'), count: items.value.filter((i) => i.type === 'reminder').length }
]);
const current = computed(() => items.value.find((i) => i.id === selectedId.value) ?? filtered.value[0] ?? null);
const unread = computed(() => items.value.filter((i) => i.unread && !doneIds.value.includes(i.id)).length);
const open = computed(() => items.value.filter((i) => !doneIds.value.includes(i.id)).length);
const isDone = (/** @type {any} */ it) => doneIds.value.includes(it.id);

function select(/** @type {any} */ it) {
	selectedId.value = it.id;
	it.unread = false;
}

/** @param {any} it */
function vars(it) {
	const p = it.product;
	const m = it.member;
	const tomorrow = addDays(TODAY, 1);
	return {
		name: it.from ?? m?.name ?? '',
		service: it.service ?? '',
		date: it.date ? formatDate(toDate(it.date), 'medium', i18n.intl) : '',
		oldDate: it.oldDate ? formatDate(toDate(it.oldDate), 'medium', i18n.intl) : '',
		time: it.start != null ? hhmm(it.start) : '',
		oldTime: it.oldStart != null ? hhmm(it.oldStart) : '',
		therapist: it.therapist ?? '',
		room: it.room ?? '',
		product: p?.name ?? '',
		days: p ? Math.abs(p.expiryDays) : 0,
		stock: p?.stock ?? 0,
		unit: p?.unit ?? '',
		package: m?.package ?? '',
		left: m?.left ?? 0,
		total: m?.total ?? 0,
		count: reservations.filter((r) => r.date === tomorrow && r.status !== 'cancelled' && !r.reminder).length
	};
}
const subject = (/** @type {any} */ it) => t(`inbox.${it.id}.subject`, vars(it));
const body = (/** @type {any} */ it) => t(`inbox.${it.id}.body`, vars(it));
const sender = (/** @type {any} */ it) => it.from ?? t(`inbox.sender.${it.detail}`);
const whenShort = (/** @type {any} */ it) => (it.day === 0 ? it.time : it.day === -1 ? t('inbox.yesterday') : formatDate(toDate(addDays(TODAY, it.day)), 'short', i18n.intl));
const whenLong = (/** @type {any} */ it) => (it.day === 0 ? `${t('inbox.today')}, ${it.time}` : it.day === -1 ? `${t('inbox.yesterday')}, ${it.time}` : `${formatDate(toDate(addDays(TODAY, it.day)), 'medium', i18n.intl)}, ${it.time}`);

/** Jumlah ruangan terpakai per jam pada tanggal tertentu. */
function occupancy(/** @type {string} */ date) {
	return Array.from({ length: 11 }, (_, i) => {
		const h = 9 + i;
		const value = reservations.filter((r) => r.date === date && r.status !== 'cancelled' && r.start < (h + 1) * 60 && r.end > h * 60).length;
		return { hour: h, value: Math.min(value, 6) };
	});
}

const ACTIONS = {
	booking: [
		{ key: 'confirm', variant: 'primary' },
		{ key: 'offerOther', variant: 'outline' },
		{ key: 'decline', variant: 'ghost' }
	],
	change: [
		{ key: 'approve', variant: 'primary' },
		{ key: 'decline', variant: 'ghost' }
	],
	complaint: [
		{ key: 'reply', variant: 'primary' },
		{ key: 'voucher', variant: 'outline' },
		{ key: 'done', variant: 'ghost' }
	],
	stok: [
		{ key: 'useFirst', variant: 'primary' },
		{ key: 'done', variant: 'ghost' }
	],
	member: [
		{ key: 'offerPack', variant: 'primary' },
		{ key: 'done', variant: 'ghost' }
	],
	h1: [{ key: 'sendAll', variant: 'primary' }]
};
const actionsOf = (/** @type {any} */ it) => (it.type === 'reminder' ? ACTIONS[it.detail] : ACTIONS[it.type]);

function act(/** @type {any} */ it, /** @type {string} */ key) {
	if (!doneIds.value.includes(it.id)) doneIds.value = [...doneIds.value, it.id];
	toast.success(t(`inbox.toast.${key}`));
}
</script>

<template>
	<PageHeader :title="t('inbox.title')" :description="t('inbox.subtitle')" :folio="t('inbox.folio')">
		<template #actions>
			<Button :href="link('/dashboard/reservasi')" variant="outline">
				<CalendarPlus class="size-4" aria-hidden="true" />
				{{ t('inbox.toBoard') }}
			</Button>
		</template>
	</PageHeader>

	<p class="mb-5 border-y border-line py-2.5 text-sm text-muted tabular-nums">
		{{ t('inbox.summary', { unread, open }) }}
	</p>

	<div class="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]">
		<!-- Daftar -->
		<section :class="[selectedId ? 'hidden lg:block' : 'block']" :aria-label="t('inbox.listLabel')">
			<div class="mb-3"><Segmented v-model="filter" :options="filterOptions" :aria-label="t('inbox.filterLabel')" /></div>
			<ul class="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
				<li v-for="it in filtered" :key="it.id" class="border-b border-dotted border-line last:border-b-0">
					<button
						type="button"
						:aria-current="current && current.id === it.id ? 'true' : undefined"
						:class="[
							'flex w-full gap-3 border-l-2 px-4 py-3.5 text-left transition-colors',
							current && current.id === it.id ? 'border-primary bg-primary-soft/60' : 'border-transparent hover:bg-surface-2/60'
						]"
						@click="select(it)"
					>
						<span class="mt-2 flex w-2 shrink-0 justify-center">
							<span v-if="it.unread && !isDone(it)" class="size-2 rounded-full bg-accent-ink" :title="t('inbox.unread')"></span>
						</span>
						<span class="min-w-0 flex-1">
							<span class="flex items-baseline justify-between gap-3">
								<span :class="['truncate text-sm', it.unread && !isDone(it) ? 'font-semibold' : 'font-medium']">{{ sender(it) }}</span>
								<span class="shrink-0 text-xs text-muted tabular-nums">{{ whenShort(it) }}</span>
							</span>
							<span class="mt-0.5 block truncate text-sm text-fg/85">{{ subject(it) }}</span>
							<span class="mt-2 flex items-center gap-2">
								<Badge :tone="TONE[it.type]">{{ t(`inbox.type.${it.type}`) }}</Badge>
								<Badge v-if="isDone(it)" tone="success" dot>{{ t('inbox.handled') }}</Badge>
							</span>
						</span>
					</button>
				</li>
				<li v-if="!filtered.length" class="px-4 py-10 text-center text-sm text-muted">{{ t('inbox.empty') }}</li>
			</ul>
		</section>

		<!-- Detail -->
		<section v-if="current" :class="[selectedId ? 'block' : 'hidden lg:block']" :aria-label="t('inbox.detailLabel')">
			<Card>
				<button type="button" class="-mt-1 mb-4 inline-flex min-h-10 items-center gap-1.5 text-sm text-muted hover:text-fg lg:hidden" @click="selectedId = null">
					<ArrowLeft class="size-4" aria-hidden="true" />
					{{ t('inbox.back') }}
				</button>
				<div class="flex flex-wrap items-center gap-2">
					<Badge :tone="TONE[current.type]">{{ t(`inbox.type.${current.type}`) }}</Badge>
					<Badge v-if="isDone(current)" tone="success" dot>{{ t('inbox.handled') }}</Badge>
					<span class="text-xs text-muted tabular-nums">{{ whenLong(current) }}</span>
				</div>
				<h2 class="mt-3 font-display text-2xl leading-snug font-medium text-balance sm:text-[1.75rem]">{{ subject(current) }}</h2>
				<p class="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-muted">
					<span>{{ sender(current) }}</span>
					<span v-if="current.phone" class="inline-flex items-center gap-1 tabular-nums"><Phone class="size-3.5" aria-hidden="true" />{{ current.phone }}</span>
				</p>
				<p class="mt-5 max-w-2xl leading-relaxed">{{ body(current) }}</p>

				<!-- Fakta jadwal -->
				<dl v-if="current.detail === 'jadwal'" class="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5 sm:grid-cols-4">
					<div class="min-w-0">
						<dt class="folio">{{ t('inbox.fact.service') }}</dt>
						<dd class="mt-1 text-sm font-medium">{{ current.service }}</dd>
					</div>
					<div class="min-w-0">
						<dt class="folio">{{ t('inbox.fact.when') }}</dt>
						<dd class="mt-1 text-sm font-medium tabular-nums">{{ formatDate(toDate(current.date), 'medium', i18n.intl) }}, {{ hhmm(current.start) }}</dd>
					</div>
					<div class="min-w-0">
						<dt class="folio">{{ t('inbox.fact.therapist') }}</dt>
						<dd class="mt-1 text-sm font-medium">{{ current.therapist }}</dd>
					</div>
					<div class="min-w-0">
						<dt class="folio">{{ t('inbox.fact.room') }}</dt>
						<dd class="mt-1 text-sm font-medium">{{ current.room }}</dd>
					</div>
				</dl>

				<div v-if="current.detail === 'jadwal' || current.detail === 'h1'" class="mt-6">
					<p class="folio mb-1">{{ t('inbox.chart.rooms', { date: formatDate(toDate(current.date), 'medium', i18n.intl) }) }}</p>
					<div class="max-w-xl">
						<HourBars :data="occupancy(current.date)" :highlight="current.start != null ? current.start / 60 : -1" :aria-label="t('inbox.chart.roomsAria')" />
					</div>
				</div>

				<div v-else-if="current.detail === 'stok'" class="mt-6 border-t border-line pt-5">
					<p class="folio mb-1">{{ t('inbox.chart.expiry') }}</p>
					<div class="max-w-xl"><ExpiryRuler :days="current.product.expiryDays" :aria-label="t('inbox.chart.expiryAria')" /></div>
				</div>

				<div v-else-if="current.detail === 'member'" class="mt-6 border-t border-line pt-5">
					<p class="folio mb-3">{{ t('inbox.chart.sessions', { package: current.member.package }) }}</p>
					<SessionDots :used="current.member.used" :total="current.member.total" />
					<p class="mt-2 text-sm text-muted tabular-nums">{{ t('inbox.chart.sessionsText', { used: current.member.used, total: current.member.total }) }}</p>
				</div>

				<div v-else-if="current.detail === 'keluhan'" class="mt-6 border-t border-line pt-5">
					<p class="folio mb-2">{{ t('inbox.lastVisit') }}</p>
					<p class="text-sm">
						{{ current.service }} · {{ formatDate(toDate(current.date), 'medium', i18n.intl) }} · {{ current.therapist }}
					</p>
				</div>

				<div class="mt-7 flex flex-wrap gap-2 border-t border-line pt-5">
					<template v-if="!isDone(current)">
						<Button v-for="a in actionsOf(current)" :key="a.key" :variant="a.variant" @click="act(current, a.key)">{{ t(`inbox.action.${a.key}`) }}</Button>
					</template>
					<p v-else class="inline-flex items-center gap-2 text-sm text-ok"><CheckCheck class="size-4" aria-hidden="true" />{{ t('inbox.handledNote') }}</p>
				</div>
			</Card>
		</section>
	</div>
</template>
