<script setup>
/** Member: paket prabayar, sisa sesi (titik), masa berlaku, dan riwayat treatment di modal. */
import { computed, reactive, ref } from 'vue';
import { Plus, Pencil, Trash2, History } from '@lucide/vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import Card from '../../lib/components/Card.vue';
import DataTable from '../../lib/components/DataTable.vue';
import Badge from '../../lib/components/Badge.vue';
import Button from '../../lib/components/Button.vue';
import Modal from '../../lib/components/Modal.vue';
import ConfirmDelete from '../../lib/components/ConfirmDelete.vue';
import Input from '../../lib/components/Input.vue';
import Select from '../../lib/components/Select.vue';
import SessionDots from '../../lib/components/SessionDots.vue';
import { makeMembers, MEMBER_PACKAGES, MEMBER_LEVELS, toDate, daysLeft, addDays, TODAY } from '../../lib/data/salon.js';
import { code } from '../../lib/data/dummy.js';
import { formatDate, formatRupiah } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.member')} · ${t('brand.name')}`);

const list = ref(makeMembers());
const watch = ref('all');
let seq = list.value.length + 1;
const LEVEL_TONE = { melati: 'neutral', kenanga: 'accent', anggrek: 'primary' };

const decorated = computed(() => list.value.map((m) => ({ ...m, expired: daysLeft(m.validUntil) < 0, left: m.total - m.used })));
const rows = computed(() => decorated.value.filter((m) => watch.value === 'all' || (watch.value === 'low' ? m.left <= 2 && m.left > 0 : watch.value === 'expired' ? m.expired : m.left === 0)));
const watchOptions = computed(() => [
	{ value: 'all', label: t('mbr.watch.all') },
	{ value: 'low', label: t('mbr.watch.low') },
	{ value: 'expired', label: t('mbr.watch.expired') },
	{ value: 'empty', label: t('mbr.watch.empty') }
]);
const columns = computed(() => [
	{ key: 'name', label: t('mbr.col.name'), sortable: true },
	{ key: 'level', label: t('mbr.col.level'), hideBelow: 'lg' },
	{ key: 'package', label: t('mbr.col.package'), sortable: true, hideBelow: 'md' },
	{ key: 'left', label: t('mbr.col.left'), sortable: true },
	{ key: 'validUntil', label: t('mbr.col.valid'), sortable: true, hideBelow: 'sm' }
]);
const packageOptions = MEMBER_PACKAGES.map((p) => ({ value: p.id, label: `${p.name} (${formatRupiah(p.price)})` }));
const levelOptions = computed(() => MEMBER_LEVELS.map((l) => ({ value: l, label: t(`mbr.level.${l}`) })));

const open = ref(false);
const confirmOpen = ref(false);
const historyOpen = ref(false);
const editingId = ref(/** @type {string | null} */ (null));
const deleting = ref(/** @type {any} */ (null));
const viewing = ref(/** @type {any} */ (null));
const empty = () => ({ name: '', phone: '', packageId: MEMBER_PACKAGES[0].id, level: 'melati', used: '0', validUntil: addDays(TODAY, 180) });
const form = reactive(empty());
/** @type {Record<string, string>} */
const errors = reactive({});
const clearErrors = () => Object.keys(errors).forEach((k) => delete errors[k]);

function openNew() {
	editingId.value = null;
	Object.assign(form, empty());
	clearErrors();
	open.value = true;
}
/** @param {any} row */
function openEdit(row) {
	editingId.value = row.id;
	Object.assign(form, { name: row.name, phone: row.phone, packageId: row.packageId, level: row.level, used: String(row.used), validUntil: row.validUntil });
	clearErrors();
	open.value = true;
}
function save() {
	clearErrors();
	const pkg = MEMBER_PACKAGES.find((p) => p.id === form.packageId) ?? MEMBER_PACKAGES[0];
	const used = Number(form.used);
	if (form.name.trim().length < 3) errors.name = t('validation.required');
	if (!/^08\d{2}[-\s]?\d{4}[-\s]?\d{3,4}$/.test(form.phone.trim())) errors.phone = t('validation.phone');
	if (!Number.isInteger(used) || used < 0 || used > pkg.sessions) errors.used = t('mbr.errUsed', { max: pkg.sessions });
	if (!form.validUntil) errors.validUntil = t('validation.required');
	if (Object.keys(errors).length) return;
	const patch = { name: form.name.trim(), phone: form.phone.trim(), packageId: pkg.id, package: pkg.name, total: pkg.sessions, used, level: form.level, validUntil: form.validUntil, paid: pkg.price };
	if (editingId.value) {
		list.value = list.value.map((m) => (m.id === editingId.value ? { ...m, ...patch } : m));
		toast.success(t('toast.updated'));
	} else {
		list.value = [{ id: code(seq++, 'MBR', 3), city: 'Malang', joined: TODAY, history: [], ...patch }, ...list.value];
		toast.success(t('toast.created'));
	}
	open.value = false;
}
function remove() {
	list.value = list.value.filter((m) => m.id !== deleting.value?.id);
	confirmOpen.value = false;
	toast.success(t('toast.deleted'));
}
</script>

<template>
	<PageHeader :title="t('mbr.title')" :description="t('mbr.subtitle')" :folio="t('mbr.folio')">
		<template #actions>
			<Button data-testid="open-modal" @click="openNew">
				<Plus class="size-4" aria-hidden="true" />
				{{ t('mbr.add') }}
			</Button>
		</template>
	</PageHeader>

	<Card>
		<DataTable :rows="rows" :columns="columns" :search-keys="['id', 'name', 'phone', 'package']" :search-placeholder="t('mbr.search')">
			<template #toolbar>
				<Select v-model="watch" :options="watchOptions" :aria-label="t('mbr.filterWatch')" class="w-full sm:w-56" />
			</template>
			<template #cell="{ row, col }">
				<template v-if="col.key === 'name'">
					<span class="block font-medium">{{ row.name }}</span>
					<span class="block text-xs text-muted tabular-nums">{{ row.phone }}</span>
				</template>
				<Badge v-else-if="col.key === 'level'" :tone="LEVEL_TONE[row.level]">{{ t(`mbr.level.${row.level}`) }}</Badge>
				<span v-else-if="col.key === 'package'" class="text-sm">{{ row.package }}</span>
				<template v-else-if="col.key === 'left'">
					<SessionDots :used="row.used" :total="row.total" size="sm" />
					<span :class="['mt-1 block text-xs tabular-nums', row.left === 0 ? 'text-bad' : 'text-muted']">{{ t('mbr.leftOf', { left: row.left, total: row.total }) }}</span>
				</template>
				<template v-else-if="col.key === 'validUntil'">
					<span class="block text-sm whitespace-nowrap tabular-nums">{{ formatDate(toDate(row.validUntil), 'medium', i18n.intl) }}</span>
					<Badge v-if="row.expired" tone="danger" class="mt-1">{{ t('mbr.expired') }}</Badge>
				</template>
			</template>
			<template #actions="{ row }">
				<div class="inline-flex gap-1">
					<Button variant="ghost" size="icon" :aria-label="t('mbr.history')" :title="t('mbr.history')" @click="viewing = row; historyOpen = true"><History class="size-4" aria-hidden="true" /></Button>
					<Button variant="ghost" size="icon" :aria-label="t('action.edit')" :title="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
					<Button variant="ghost" size="icon" class="text-bad" :aria-label="t('action.delete')" :title="t('action.delete')" @click="deleting = row; confirmOpen = true"><Trash2 class="size-4" aria-hidden="true" /></Button>
				</div>
			</template>
		</DataTable>
	</Card>

	<Modal v-model:open="open" :title="editingId ? t('mbr.edit') : t('mbr.add')" :description="t('toast.demoHint')">
		<form id="mbr-form" class="grid grid-cols-1 gap-4" novalidate @submit.prevent="save">
			<Input v-model="form.name" :label="t('mbr.col.name')" required autocomplete="off" :error="errors.name" />
			<Input v-model="form.phone" :label="t('form.phone')" type="tel" required autocomplete="off" :placeholder="t('form.phonePlaceholder')" :error="errors.phone" />
			<Select v-model="form.packageId" :label="t('mbr.col.package')" :options="packageOptions" />
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Select v-model="form.level" :label="t('mbr.col.level')" :options="levelOptions" />
				<Input v-model="form.used" :label="t('mbr.used')" type="number" min="0" required :error="errors.used" />
			</div>
			<Input v-model="form.validUntil" :label="t('mbr.col.valid')" type="date" required :error="errors.validUntil" />
		</form>
		<template #footer>
			<Button variant="outline" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="mbr-form">{{ t('action.save') }}</Button>
		</template>
	</Modal>

	<Modal v-model:open="historyOpen" :title="t('mbr.historyTitle', { name: viewing?.name ?? '' })" :description="viewing?.package ?? ''">
		<ol v-if="viewing && viewing.history.length" class="grid grid-cols-1 divide-y divide-dotted divide-line">
			<li v-for="(h, i) in viewing.history" :key="i" class="flex items-baseline justify-between gap-4 py-3">
				<span class="min-w-0">
					<span class="block text-sm font-medium">{{ h.service }}</span>
					<span class="block text-xs text-muted">{{ h.therapist }}</span>
				</span>
				<span class="shrink-0 text-xs whitespace-nowrap text-muted tabular-nums">{{ formatDate(toDate(h.date), 'medium', i18n.intl) }}</span>
			</li>
		</ol>
		<p v-else class="py-6 text-center text-sm text-muted">{{ t('mbr.historyEmpty') }}</p>
		<template #footer><Button variant="outline" @click="historyOpen = false">{{ t('action.close') }}</Button></template>
	</Modal>

	<ConfirmDelete v-model:open="confirmOpen" :item="deleting?.name ?? ''" @confirm="remove" />
</template>
