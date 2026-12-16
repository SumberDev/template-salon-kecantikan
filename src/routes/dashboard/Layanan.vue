<script setup>
/** Layanan dan paket: daftar menu treatment per kategori (rambut, wajah, kuku, tubuh, paket pengantin) dengan durasi dan harga. */
import { computed, reactive, ref } from 'vue';
import { Plus, Pencil, Trash2 } from '@lucide/vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import Card from '../../lib/components/Card.vue';
import DataTable from '../../lib/components/DataTable.vue';
import Badge from '../../lib/components/Badge.vue';
import Button from '../../lib/components/Button.vue';
import Modal from '../../lib/components/Modal.vue';
import ConfirmDelete from '../../lib/components/ConfirmDelete.vue';
import Input from '../../lib/components/Input.vue';
import Select from '../../lib/components/Select.vue';
import Textarea from '../../lib/components/Textarea.vue';
import Checkbox from '../../lib/components/Checkbox.vue';
import Segmented from '../../lib/components/Segmented.vue';
import { makeServices, SERVICE_CATEGORIES } from '../../lib/data/salon.js';
import { code } from '../../lib/data/dummy.js';
import { formatRupiah } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.layanan')} · ${t('brand.name')}`);

const list = ref(makeServices());
const cat = ref('all');
let seq = list.value.length + 1;
const TONE = { rambut: 'primary', wajah: 'accent', kuku: 'info', tubuh: 'success', pengantin: 'danger' };

const rows = computed(() => (cat.value === 'all' ? list.value : list.value.filter((s) => s.category === cat.value)));
const catOptions = computed(() => [
	{ value: 'all', label: t('svc.allCategories'), count: list.value.length },
	...SERVICE_CATEGORIES.map((c) => ({ value: c, label: t(`svc.cat.${c}`), count: list.value.filter((s) => s.category === c).length }))
]);
const columns = computed(() => [
	{ key: 'name', label: t('svc.col.name'), sortable: true },
	{ key: 'category', label: t('svc.col.category'), sortable: true, hideBelow: 'md' },
	{ key: 'duration', label: t('svc.col.duration'), sortable: true, align: 'right', hideBelow: 'sm' },
	{ key: 'price', label: t('svc.col.price'), sortable: true, align: 'right' },
	{ key: 'active', label: t('svc.col.status'), hideBelow: 'lg' }
]);
const formCatOptions = computed(() => SERVICE_CATEGORIES.map((c) => ({ value: c, label: t(`svc.cat.${c}`) })));

const open = ref(false);
const confirmOpen = ref(false);
const editingId = ref(/** @type {string | null} */ (null));
const deleting = ref(/** @type {any} */ (null));
const empty = () => ({ name: '', category: 'rambut', duration: '60', price: '', contents: '', active: true });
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
	Object.assign(form, { name: row.name, category: row.category, duration: String(row.duration), price: String(row.price), contents: row.contents, active: row.active });
	clearErrors();
	open.value = true;
}
function save() {
	clearErrors();
	const duration = Number(form.duration);
	const price = Number(form.price);
	if (form.name.trim().length < 3) errors.name = t('validation.required');
	if (!Number.isFinite(duration) || duration < 5) errors.duration = t('validation.positive');
	if (!Number.isFinite(price) || price <= 0) errors.price = t('validation.positive');
	if (Object.keys(errors).length) return;
	const patch = { name: form.name.trim(), category: form.category, duration, price, contents: form.category === 'pengantin' ? form.contents : '', active: form.active };
	if (editingId.value) {
		list.value = list.value.map((s) => (s.id === editingId.value ? { ...s, ...patch } : s));
		toast.success(t('toast.updated'));
	} else {
		list.value = [{ id: code(seq++, 'LYN', 3), ...patch }, ...list.value];
		toast.success(t('toast.created'));
	}
	open.value = false;
}
function remove() {
	list.value = list.value.filter((s) => s.id !== deleting.value?.id);
	confirmOpen.value = false;
	toast.success(t('toast.deleted'));
}
</script>

<template>
	<PageHeader :title="t('svc.title')" :description="t('svc.subtitle')" :folio="t('svc.folio')">
		<template #actions>
			<Button data-testid="open-modal" @click="openNew">
				<Plus class="size-4" aria-hidden="true" />
				{{ t('svc.add') }}
			</Button>
		</template>
	</PageHeader>

	<div class="mb-4"><Segmented v-model="cat" :options="catOptions" :aria-label="t('svc.filterCategory')" /></div>

	<Card>
		<DataTable :rows="rows" :columns="columns" :search-keys="['id', 'name', 'contents']" :search-placeholder="t('svc.search')">
			<template #cell="{ row, col }">
				<template v-if="col.key === 'name'">
					<span class="block font-medium">{{ row.name }}</span>
					<span v-if="row.contents" class="mt-0.5 block max-w-md text-xs leading-snug text-muted">{{ row.contents }}</span>
					<span v-else class="block font-mono text-xs text-muted">{{ row.id }}</span>
				</template>
				<Badge v-else-if="col.key === 'category'" :tone="TONE[row.category]">{{ t(`svc.cat.${row.category}`) }}</Badge>
				<span v-else-if="col.key === 'duration'" class="text-sm whitespace-nowrap tabular-nums">{{ row.duration }} {{ t('unit.min') }}</span>
				<span v-else-if="col.key === 'price'" class="font-display text-base font-semibold whitespace-nowrap tabular-nums">{{ formatRupiah(row.price) }}</span>
				<Badge v-else-if="col.key === 'active'" :tone="row.active ? 'success' : 'neutral'" dot>{{ row.active ? t('status.active') : t('status.inactive') }}</Badge>
			</template>
			<template #actions="{ row }">
				<div class="inline-flex gap-1">
					<Button variant="ghost" size="icon" :aria-label="t('action.edit')" :title="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
					<Button variant="ghost" size="icon" class="text-bad" :aria-label="t('action.delete')" :title="t('action.delete')" @click="deleting = row; confirmOpen = true"><Trash2 class="size-4" aria-hidden="true" /></Button>
				</div>
			</template>
		</DataTable>
	</Card>

	<Modal v-model:open="open" :title="editingId ? t('svc.edit') : t('svc.add')" :description="t('toast.demoHint')">
		<form id="svc-form" class="grid grid-cols-1 gap-4" novalidate @submit.prevent="save">
			<Input v-model="form.name" :label="t('svc.col.name')" required autocomplete="off" :error="errors.name" />
			<Select v-model="form.category" :label="t('svc.col.category')" :options="formCatOptions" />
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Input v-model="form.duration" :label="`${t('svc.col.duration')} (${t('unit.min')})`" type="number" min="5" step="5" required :error="errors.duration" />
				<Input v-model="form.price" :label="t('svc.col.price')" type="number" min="0" step="1000" required :error="errors.price" :hint="t('svc.priceHint')" />
			</div>
			<Textarea v-if="form.category === 'pengantin'" v-model="form.contents" :label="t('svc.contents')" :rows="3" :hint="t('svc.contentsHint')" />
			<Checkbox v-model="form.active" :label="t('svc.activeLabel')" />
		</form>
		<template #footer>
			<Button variant="outline" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="svc-form">{{ t('action.save') }}</Button>
		</template>
	</Modal>

	<ConfirmDelete v-model:open="confirmOpen" :item="deleting?.name ?? ''" @confirm="remove" />
</template>
