<script setup>
/** Reservasi: papan jadwal per terapis dan jam (geser di dalam wadahnya) + daftar yang bisa dicari. Form di modal dengan cek bentrok. */
import { computed, reactive, ref } from 'vue';
import { Plus, Pencil, Trash2, ChevronLeft, ChevronRight, BellRing } from '@lucide/vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import Card from '../../lib/components/Card.vue';
import DataTable from '../../lib/components/DataTable.vue';
import Badge from '../../lib/components/Badge.vue';
import Button from '../../lib/components/Button.vue';
import Modal from '../../lib/components/Modal.vue';
import ConfirmDelete from '../../lib/components/ConfirmDelete.vue';
import Input from '../../lib/components/Input.vue';
import Select from '../../lib/components/Select.vue';
import Checkbox from '../../lib/components/Checkbox.vue';
import { makeReservations, makeServices, hhmm, toMin, toDate, addDays, TODAY, DAY_START, DAY_END, ROOMS } from '../../lib/data/salon.js';
import { code } from '../../lib/data/dummy.js';
import { formatDate, formatRupiah } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.reservasi')} · ${t('brand.name')}`);

const data = makeReservations();
const therapists = data.therapists;
const services = makeServices().filter((s) => s.active);
const list = ref(data.rows);
const day = ref(TODAY);
const status = ref('all');
let seq = list.value.length + 1;

const STATUS = ['scheduled', 'confirmed', 'ongoing', 'done', 'cancelled', 'noshow'];
const TONE = { scheduled: 'warning', confirmed: 'info', ongoing: 'primary', done: 'success', cancelled: 'neutral', noshow: 'danger' };
const BLOCK = {
	scheduled: 'border-l-2 border-accent-ink bg-accent/25 text-accent-ink',
	confirmed: 'border-l-2 border-info bg-info-soft text-info',
	ongoing: 'border-l-2 border-primary bg-primary text-primary-fg',
	done: 'border-l-2 border-ok bg-ok-soft text-ok',
	cancelled: 'hatch border border-dashed border-line text-muted line-through',
	noshow: 'border-l-2 border-bad bg-bad-soft text-bad'
};

const rows = computed(() =>
	(status.value === 'all' ? list.value : list.value.filter((r) => r.status === status.value)).map((r) => ({ ...r, when: toDate(r.date).getTime() / 60000 + r.start }))
);
const statusOptions = computed(() => [{ value: 'all', label: t('res.allStatus') }, ...STATUS.map((s) => ({ value: s, label: t(`res.status.${s}`) }))]);
const columns = computed(() => [
	{ key: 'id', label: t('res.col.id'), sortable: true, hideBelow: 'md' },
	{ key: 'when', label: t('res.col.when'), sortable: true },
	{ key: 'customer', label: t('res.col.customer'), sortable: true },
	{ key: 'therapist', label: t('res.col.therapist'), hideBelow: 'lg' },
	{ key: 'room', label: t('res.col.room'), hideBelow: 'lg' },
	{ key: 'status', label: t('res.col.status'), sortable: true },
	{ key: 'reminder', label: t('res.col.reminder'), hideBelow: 'md' }
]);

// --- papan jadwal ---
const SPAN = DAY_END - DAY_START;
const hours = Array.from({ length: (DAY_END - DAY_START) / 60 }, (_, i) => 9 + i);
const dayRows = computed(() => list.value.filter((r) => r.date === day.value));
const board = computed(() => therapists.map((th) => ({ th, items: dayRows.value.filter((r) => r.therapistId === th.id) })));
const minDay = addDays(TODAY, -3);
const maxDay = addDays(TODAY, 3);
const step = (/** @type {number} */ n) => {
	const next = addDays(day.value, n);
	if (next >= minDay && next <= maxDay) day.value = next;
};
const pos = (/** @type {any} */ r) => ({ left: `${((r.start - DAY_START) / SPAN) * 100}%`, width: `calc(${((r.end - r.start) / SPAN) * 100}% - 2px)`, minWidth: '4.25rem' });

// --- form ---
const open = ref(false);
const confirmOpen = ref(false);
const editingId = ref(/** @type {string | null} */ (null));
const deletingId = ref(/** @type {string | null} */ (null));
const empty = () => ({ customer: '', phone: '', serviceId: services[0].id, therapistId: therapists[0].id, date: TODAY, time: '10:00', status: 'scheduled', reminder: true });
const form = reactive(empty());
/** @type {Record<string, string>} */
const errors = reactive({});
const clearErrors = () => Object.keys(errors).forEach((k) => delete errors[k]);
const serviceOptions = computed(() => services.map((s) => ({ value: s.id, label: `${s.name} (${s.duration} ${t('unit.min')})` })));
const therapistOptions = therapists.map((x) => ({ value: x.id, label: x.name }));
const formStatusOptions = computed(() => STATUS.map((s) => ({ value: s, label: t(`res.status.${s}`) })));

function openNew() {
	editingId.value = null;
	Object.assign(form, empty(), { date: day.value });
	clearErrors();
	open.value = true;
}
/** @param {any} row */
function openEdit(row) {
	editingId.value = row.id;
	Object.assign(form, {
		customer: row.customer,
		phone: row.phone,
		serviceId: row.serviceId,
		therapistId: row.therapistId,
		date: row.date,
		time: hhmm(row.start).replace('.', ':'),
		status: row.status,
		reminder: row.reminder
	});
	clearErrors();
	open.value = true;
}
/** @param {any} row */
function askDelete(row) {
	deletingId.value = row.id;
	confirmOpen.value = true;
}
function save() {
	clearErrors();
	const svc = services.find((s) => s.id === form.serviceId) ?? services[0];
	const th = therapists.find((x) => x.id === form.therapistId) ?? therapists[0];
	if (form.customer.trim().length < 3) errors.customer = t('validation.required');
	if (!form.date) errors.date = t('validation.required');
	if (!form.time) errors.time = t('validation.required');
	const start = form.time ? toMin(form.time) : 0;
	const end = start + svc.duration;
	if (form.time && (start < DAY_START || end > DAY_END)) errors.time = t('res.errHours');
	const room = svc.category === 'pengantin' ? ROOMS[5] : { rambut: ROOMS[3], wajah: ROOMS[0], kuku: ROOMS[4], tubuh: ROOMS[2] }[svc.category];
	if (!errors.time && !errors.date && form.status !== 'cancelled') {
		const clash = list.value.filter((r) => r.id !== editingId.value && r.date === form.date && r.status !== 'cancelled' && r.start < end && r.end > start);
		if (clash.some((r) => r.therapistId === th.id)) errors.therapistId = t('res.errTherapist');
		else if (clash.some((r) => r.room === room)) errors.time = t('res.errRoom', { room });
	}
	if (Object.keys(errors).length) return;
	const patch = {
		customer: form.customer.trim(),
		phone: form.phone,
		serviceId: svc.id,
		service: svc.name,
		category: svc.category,
		therapistId: th.id,
		therapist: th.name,
		room,
		date: form.date,
		start,
		end,
		status: form.status,
		reminder: form.reminder,
		price: svc.price
	};
	if (editingId.value) {
		list.value = list.value.map((r) => (r.id === editingId.value ? { ...r, ...patch } : r));
		toast.success(t('toast.updated'));
	} else {
		list.value = [{ id: code(seq++, 'RSV', 4), ...patch }, ...list.value];
		toast.success(t('toast.created'));
	}
	if (form.date >= minDay && form.date <= maxDay) day.value = form.date;
	open.value = false;
}
function remove() {
	list.value = list.value.filter((r) => r.id !== deletingId.value);
	confirmOpen.value = false;
	toast.success(t('toast.deleted'));
}
</script>

<template>
	<PageHeader :title="t('res.title')" :description="t('res.subtitle')" :folio="t('res.folio')">
		<template #actions>
			<Button data-testid="open-modal" @click="openNew">
				<Plus class="size-4" aria-hidden="true" />
				{{ t('res.add') }}
			</Button>
		</template>
	</PageHeader>

	<Card :title="t('res.boardTitle')" :description="formatDate(toDate(day), 'full', i18n.intl)" class="mb-6">
		<template #actions>
			<div class="flex items-center gap-1">
				<Button variant="outline" size="icon" :disabled="day <= minDay" :aria-label="t('res.prevDay')" @click="step(-1)"><ChevronLeft class="size-4" aria-hidden="true" /></Button>
				<Button variant="outline" :disabled="day === TODAY" @click="day = TODAY">{{ t('res.today') }}</Button>
				<Button variant="outline" size="icon" :disabled="day >= maxDay" :aria-label="t('res.nextDay')" @click="step(1)"><ChevronRight class="size-4" aria-hidden="true" /></Button>
			</div>
		</template>
		<div class="relative overflow-x-auto">
			<div class="min-w-[74rem]">
				<div class="grid grid-cols-[9.5rem_1fr] border-b border-line pb-2">
					<span class="folio self-end">{{ t('res.col.therapist') }}</span>
					<div class="relative grid text-xs text-muted tabular-nums" :style="{ gridTemplateColumns: `repeat(${hours.length}, 1fr)` }">
						<span v-for="h in hours" :key="h">{{ String(h).padStart(2, '0') }}.00</span>
					</div>
				</div>
				<div v-for="b in board" :key="b.th.id" class="grid grid-cols-[9.5rem_1fr] border-b border-dotted border-line last:border-b-0">
					<div class="min-w-0 py-3 pr-2">
						<p class="truncate text-sm font-medium">{{ b.th.name }}</p>
						<p class="truncate text-xs text-muted">{{ b.th.skills.map((s) => t(`skill.${s}`)).join(', ') }}</p>
					</div>
					<div
						class="relative h-16 py-1.5"
						:style="{ backgroundImage: 'repeating-linear-gradient(90deg, var(--line) 0 1px, transparent 1px calc(100% / ' + hours.length + '))' }"
					>
						<button
							v-for="r in b.items"
							:key="r.id"
							type="button"
							:class="['absolute top-1.5 bottom-1.5 min-w-0 overflow-hidden rounded-[8px] px-1.5 py-1 text-left text-[11px] leading-[1.15] transition hover:brightness-95', BLOCK[r.status]]"
							:style="pos(r)"
							:title="`${r.customer}, ${r.service}, ${hhmm(r.start)}-${hhmm(r.end)}`"
							:aria-label="`${r.customer}, ${r.service}, ${hhmm(r.start)}`"
							@click="openEdit(r)"
						>
							<span class="line-clamp-1 font-semibold">{{ r.customer }}</span>
							<span class="line-clamp-2">{{ r.service }}</span>
						</button>
					</div>
				</div>
			</div>
		</div>
		<ul class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
			<li v-for="s in ['scheduled', 'confirmed', 'ongoing', 'done', 'noshow']" :key="s" class="inline-flex items-center gap-1.5">
				<span :class="['inline-block h-3 w-5 rounded-[3px]', BLOCK[s]]" aria-hidden="true"></span>{{ t(`res.status.${s}`) }}
			</li>
		</ul>
	</Card>

	<Card :title="t('res.listTitle')">
		<DataTable :rows="rows" :columns="columns" :search-keys="['id', 'customer', 'therapist', 'service']" :search-placeholder="t('res.search')">
			<template #toolbar>
				<Select v-model="status" :options="statusOptions" :aria-label="t('res.filterStatus')" class="w-full sm:w-52" />
			</template>
			<template #cell="{ row, col }">
				<span v-if="col.key === 'id'" class="font-mono text-xs text-muted">{{ row.id }}</span>
				<template v-else-if="col.key === 'when'">
					<span class="block text-sm font-medium whitespace-nowrap tabular-nums">{{ hhmm(row.start) }}-{{ hhmm(row.end) }}</span>
					<span class="block text-xs whitespace-nowrap text-muted">{{ formatDate(toDate(row.date), 'medium', i18n.intl) }}</span>
				</template>
				<template v-else-if="col.key === 'customer'">
					<span class="block font-medium">{{ row.customer }}</span>
					<span class="block text-xs text-muted">{{ row.service }}</span>
				</template>
				<span v-else-if="col.key === 'therapist'" class="text-sm">{{ row.therapist }}</span>
				<span v-else-if="col.key === 'room'" class="text-sm text-muted">{{ row.room }}</span>
				<Badge v-else-if="col.key === 'status'" :tone="TONE[row.status]" dot>{{ t(`res.status.${row.status}`) }}</Badge>
				<span v-else-if="col.key === 'reminder'" :class="['inline-flex items-center gap-1 text-xs', row.reminder ? 'text-ok' : 'text-muted']">
					<BellRing class="size-3.5" aria-hidden="true" />{{ row.reminder ? t('res.reminderSent') : t('res.reminderNone') }}
				</span>
			</template>
			<template #actions="{ row }">
				<div class="inline-flex gap-1">
					<Button variant="ghost" size="icon" :aria-label="t('action.edit')" :title="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
					<Button variant="ghost" size="icon" class="text-bad" :aria-label="t('action.delete')" :title="t('action.delete')" @click="askDelete(row)"><Trash2 class="size-4" aria-hidden="true" /></Button>
				</div>
			</template>
		</DataTable>
	</Card>

	<Modal v-model:open="open" :title="editingId ? t('res.edit') : t('res.add')" :description="t('res.formHint')">
		<form id="res-form" class="grid grid-cols-1 gap-4" novalidate @submit.prevent="save">
			<Input v-model="form.customer" :label="t('res.col.customer')" autocomplete="off" required :error="errors.customer" />
			<Input v-model="form.phone" :label="t('form.phone')" type="tel" autocomplete="off" />
			<Select v-model="form.serviceId" :label="t('res.col.service')" :options="serviceOptions" />
			<Select v-model="form.therapistId" :label="t('res.col.therapist')" :options="therapistOptions" :error="errors.therapistId" />
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Input v-model="form.date" :label="t('res.date')" type="date" required :error="errors.date" />
				<Input v-model="form.time" :label="t('res.time')" type="time" step="900" required :error="errors.time" />
			</div>
			<Select v-model="form.status" :label="t('res.col.status')" :options="formStatusOptions" />
			<Checkbox v-model="form.reminder" :label="t('res.reminderH1')" />
		</form>
		<template #footer>
			<Button variant="outline" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="res-form">{{ t('action.save') }}</Button>
		</template>
	</Modal>

	<ConfirmDelete v-model:open="confirmOpen" :item="deletingId ?? ''" @confirm="remove" />
</template>
