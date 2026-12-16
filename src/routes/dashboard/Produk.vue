<script setup>
/** Stok produk: produk pakai (di ruang treatment) dan produk jual (etalase), stok dengan batas minimum, dan tanggal kedaluwarsa. */
import { computed, reactive, ref } from 'vue';
import { Plus, Pencil, Trash2, TriangleAlert } from '@lucide/vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import Card from '../../lib/components/Card.vue';
import DataTable from '../../lib/components/DataTable.vue';
import Badge from '../../lib/components/Badge.vue';
import Button from '../../lib/components/Button.vue';
import Modal from '../../lib/components/Modal.vue';
import ConfirmDelete from '../../lib/components/ConfirmDelete.vue';
import Input from '../../lib/components/Input.vue';
import Select from '../../lib/components/Select.vue';
import Segmented from '../../lib/components/Segmented.vue';
import { makeProducts, expiryState, daysLeft, toDate, TODAY } from '../../lib/data/salon.js';
import { code } from '../../lib/data/dummy.js';
import { formatDate, formatRupiah } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.produk')} · ${t('brand.name')}`);

const CATS = ['wajah', 'rambut', 'kuku', 'tubuh'];
const list = ref(makeProducts().map((p) => ({ ...p })));
const type = ref('all');
const watch = ref('all');
let seq = list.value.length + 1;

const withState = computed(() => list.value.map((p) => ({ ...p, state: expiryState(p), left: daysLeft(p.expiry), low: p.stock <= p.minStock })));
const rows = computed(() =>
	withState.value.filter((p) => (type.value === 'all' || p.type === type.value) && (watch.value === 'all' || (watch.value === 'low' ? p.low : p.state === watch.value)))
);
const typeOptions = computed(() => [
	{ value: 'all', label: t('prd.allTypes'), count: list.value.length },
	{ value: 'pakai', label: t('prd.type.pakai'), count: list.value.filter((p) => p.type === 'pakai').length },
	{ value: 'jual', label: t('prd.type.jual'), count: list.value.filter((p) => p.type === 'jual').length }
]);
const watchOptions = computed(() => [
	{ value: 'all', label: t('prd.watch.all') },
	{ value: 'soon', label: t('prd.watch.soon') },
	{ value: 'expired', label: t('prd.watch.expired') },
	{ value: 'low', label: t('prd.watch.low') }
]);
const columns = computed(() => [
	{ key: 'name', label: t('prd.col.name'), sortable: true },
	{ key: 'type', label: t('prd.col.type'), hideBelow: 'lg' },
	{ key: 'stock', label: t('prd.col.stock'), sortable: true },
	{ key: 'expiry', label: t('prd.col.expiry'), sortable: true },
	{ key: 'price', label: t('prd.col.price'), sortable: true, align: 'right', hideBelow: 'md' }
]);
const catOptions = computed(() => CATS.map((c) => ({ value: c, label: t(`svc.cat.${c}`) })));
const formTypeOptions = computed(() => ['pakai', 'jual'].map((x) => ({ value: x, label: t(`prd.type.${x}`) })));
const EXPIRY_TONE = { ok: 'success', soon: 'warning', expired: 'danger' };
const alertCount = computed(() => withState.value.filter((p) => p.state !== 'ok' || p.low).length);

const open = ref(false);
const confirmOpen = ref(false);
const editingId = ref(/** @type {string | null} */ (null));
const deleting = ref(/** @type {any} */ (null));
const empty = () => ({ name: '', type: 'pakai', category: 'wajah', unit: 'botol', stock: '', minStock: '5', expiry: '', price: '' });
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
	Object.assign(form, { name: row.name, type: row.type, category: row.category, unit: row.unit, stock: String(row.stock), minStock: String(row.minStock), expiry: row.expiry, price: String(row.price) });
	clearErrors();
	open.value = true;
}
function save() {
	clearErrors();
	const stock = Number(form.stock);
	const minStock = Number(form.minStock);
	const price = Number(form.price);
	if (form.name.trim().length < 3) errors.name = t('validation.required');
	if (form.stock === '' || !Number.isInteger(stock) || stock < 0) errors.stock = t('validation.integer');
	if (!Number.isInteger(minStock) || minStock < 0) errors.minStock = t('validation.integer');
	if (!form.expiry) errors.expiry = t('validation.required');
	if (!Number.isFinite(price) || price <= 0) errors.price = t('validation.positive');
	if (Object.keys(errors).length) return;
	const patch = { name: form.name.trim(), type: form.type, category: form.category, unit: form.unit.trim() || 'pcs', stock, minStock, expiry: form.expiry, price, expiryDays: daysLeft(form.expiry) };
	if (editingId.value) {
		list.value = list.value.map((p) => (p.id === editingId.value ? { ...p, ...patch } : p));
		toast.success(t('toast.updated'));
	} else {
		list.value = [{ id: code(seq, 'PRD', 3), sku: `TDH-${String(90000 + seq++)}`, ...patch }, ...list.value];
		toast.success(t('toast.created'));
	}
	open.value = false;
}
function remove() {
	list.value = list.value.filter((p) => p.id !== deleting.value?.id);
	confirmOpen.value = false;
	toast.success(t('toast.deleted'));
}
</script>

<template>
	<PageHeader :title="t('prd.title')" :description="t('prd.subtitle')" :folio="t('prd.folio')">
		<template #actions>
			<Button data-testid="open-modal" @click="openNew">
				<Plus class="size-4" aria-hidden="true" />
				{{ t('prd.add') }}
			</Button>
		</template>
	</PageHeader>

	<p class="mb-4 flex items-center gap-2 border-y border-line py-2.5 text-sm text-muted">
		<TriangleAlert class="size-4 shrink-0 text-warn" aria-hidden="true" />
		{{ t('prd.alertLine', { n: alertCount, date: formatDate(toDate(TODAY), 'long', i18n.intl) }) }}
	</p>
	<div class="mb-4"><Segmented v-model="type" :options="typeOptions" :aria-label="t('prd.filterType')" /></div>

	<Card>
		<DataTable :rows="rows" :columns="columns" :search-keys="['id', 'name', 'sku']" :search-placeholder="t('prd.search')">
			<template #toolbar>
				<Select v-model="watch" :options="watchOptions" :aria-label="t('prd.filterWatch')" class="w-full sm:w-56" />
			</template>
			<template #cell="{ row, col }">
				<template v-if="col.key === 'name'">
					<span class="block font-medium">{{ row.name }}</span>
					<span class="block font-mono text-xs text-muted">{{ row.sku }} · {{ t(`svc.cat.${row.category}`) }}</span>
				</template>
				<Badge v-else-if="col.key === 'type'" :tone="row.type === 'jual' ? 'accent' : 'primary'">{{ t(`prd.type.${row.type}`) }}</Badge>
				<template v-else-if="col.key === 'stock'">
					<span class="flex items-center gap-2.5">
						<span class="hidden h-1.5 w-14 shrink-0 overflow-hidden rounded-full bg-surface-2 sm:block" aria-hidden="true">
							<span :class="['block h-full rounded-full', row.low ? 'bg-bad' : 'bg-primary']" :style="{ width: `${Math.min(100, (row.stock / Math.max(1, row.minStock * 3)) * 100)}%` }"></span>
						</span>
						<span :class="['text-sm whitespace-nowrap tabular-nums', row.low ? 'font-semibold text-bad' : '']">{{ row.stock }} {{ row.unit }}</span>
					</span>
					<span v-if="row.low" class="mt-0.5 block text-xs text-bad">{{ t('prd.lowStock', { min: row.minStock }) }}</span>
				</template>
				<template v-else-if="col.key === 'expiry'">
					<span class="block text-sm whitespace-nowrap tabular-nums">{{ formatDate(toDate(row.expiry), 'medium', i18n.intl) }}</span>
					<Badge :tone="EXPIRY_TONE[row.state]" class="mt-1">{{ row.state === 'expired' ? t('prd.expiredAgo', { n: Math.abs(row.left) }) : row.state === 'soon' ? t('prd.soonIn', { n: row.left }) : t('prd.okState') }}</Badge>
				</template>
				<span v-else-if="col.key === 'price'" class="text-sm whitespace-nowrap tabular-nums">{{ formatRupiah(row.price) }}</span>
			</template>
			<template #actions="{ row }">
				<div class="inline-flex gap-1">
					<Button variant="ghost" size="icon" :aria-label="t('action.edit')" :title="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
					<Button variant="ghost" size="icon" class="text-bad" :aria-label="t('action.delete')" :title="t('action.delete')" @click="deleting = row; confirmOpen = true"><Trash2 class="size-4" aria-hidden="true" /></Button>
				</div>
			</template>
		</DataTable>
	</Card>

	<Modal v-model:open="open" :title="editingId ? t('prd.edit') : t('prd.add')" :description="t('toast.demoHint')">
		<form id="prd-form" class="grid grid-cols-1 gap-4" novalidate @submit.prevent="save">
			<Input v-model="form.name" :label="t('prd.col.name')" required autocomplete="off" :error="errors.name" />
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Select v-model="form.type" :label="t('prd.col.type')" :options="formTypeOptions" />
				<Select v-model="form.category" :label="t('prd.category')" :options="catOptions" />
			</div>
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
				<Input v-model="form.stock" :label="t('prd.col.stock')" type="number" min="0" required :error="errors.stock" />
				<Input v-model="form.minStock" :label="t('prd.minStock')" type="number" min="0" required :error="errors.minStock" />
				<Input v-model="form.unit" :label="t('prd.unit')" autocomplete="off" />
			</div>
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Input v-model="form.expiry" :label="t('prd.col.expiry')" type="date" required :error="errors.expiry" />
				<Input v-model="form.price" :label="t('prd.col.price')" type="number" min="0" step="1000" required :error="errors.price" />
			</div>
		</form>
		<template #footer>
			<Button variant="outline" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="prd-form">{{ t('action.save') }}</Button>
		</template>
	</Modal>

	<ConfirmDelete v-model:open="confirmOpen" :item="deleting?.name ?? ''" @confirm="remove" />
</template>
