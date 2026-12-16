<script setup>
/** Terapis: keahlian, shift, hari kerja (tujuh kotak kecil), dan persen komisi. */
import { computed, reactive, ref } from 'vue';
import { Plus, Pencil, Trash2, Phone } from '@lucide/vue';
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
import { makeTherapists, SHIFTS, SHIFT_HOURS } from '../../lib/data/salon.js';
import { code } from '../../lib/data/dummy.js';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.terapis')} · ${t('brand.name')}`);

const SKILLS = ['rambut', 'wajah', 'kuku', 'tubuh', 'rias'];
const BRANCHES = ['Dinoyo', 'Sawojajar', 'Araya'];
const TONE = { active: 'success', leave: 'warning', sick: 'danger' };
const list = ref(makeTherapists());
const branch = ref('all');
let seq = list.value.length + 1;

const rows = computed(() => (branch.value === 'all' ? list.value : list.value.filter((x) => x.branch === branch.value)));
const branchOptions = computed(() => [{ value: 'all', label: t('trp.allBranches') }, ...BRANCHES.map((b) => ({ value: b, label: `${t('trp.branch')} ${b}` }))]);
const formBranchOptions = BRANCHES.map((b) => ({ value: b, label: b }));
const shiftOptions = computed(() => SHIFTS.map((s) => ({ value: s, label: `${t(`trp.shift.${s}`)} (${SHIFT_HOURS[s]})` })));
const statusOptions = computed(() => ['active', 'leave', 'sick'].map((s) => ({ value: s, label: t(`trp.status.${s}`) })));
const columns = computed(() => [
	{ key: 'name', label: t('trp.col.name'), sortable: true },
	{ key: 'skills', label: t('trp.col.skills'), hideBelow: 'md' },
	{ key: 'shift', label: t('trp.col.shift'), sortable: true, hideBelow: 'lg' },
	{ key: 'days', label: t('trp.col.days'), hideBelow: 'sm' },
	{ key: 'commission', label: t('trp.col.commission'), sortable: true, align: 'right' },
	{ key: 'status', label: t('trp.col.status'), sortable: true, hideBelow: 'sm' }
]);

const open = ref(false);
const confirmOpen = ref(false);
const editingId = ref(/** @type {string | null} */ (null));
const deleting = ref(/** @type {any} */ (null));
const empty = () => ({ name: '', phone: '', branch: 'Dinoyo', shift: 'penuh', commission: '30', status: 'active', skills: ['rambut'] });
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
	Object.assign(form, { name: row.name, phone: row.phone, branch: row.branch, shift: row.shift, commission: String(row.commission), status: row.status, skills: [...row.skills] });
	clearErrors();
	open.value = true;
}
/** @param {string} s */
function toggleSkill(s) {
	form.skills = form.skills.includes(s) ? form.skills.filter((x) => x !== s) : [...form.skills, s];
}
function save() {
	clearErrors();
	const commission = Number(form.commission);
	if (form.name.trim().length < 3) errors.name = t('validation.required');
	if (!/^08\d{2}[-\s]?\d{4}[-\s]?\d{3,4}$/.test(form.phone.trim())) errors.phone = t('validation.phone');
	if (!Number.isFinite(commission) || commission < 0 || commission > 60) errors.commission = t('trp.errCommission');
	if (!form.skills.length) errors.skills = t('trp.errSkills');
	if (Object.keys(errors).length) return;
	const patch = { name: form.name.trim(), phone: form.phone.trim(), branch: form.branch, shift: form.shift, commission, status: form.status, skills: [...form.skills] };
	if (editingId.value) {
		list.value = list.value.map((x) => (x.id === editingId.value ? { ...x, ...patch } : x));
		toast.success(t('toast.updated'));
	} else {
		list.value = [{ id: code(seq++, 'TRP', 3), days: [true, true, true, true, true, true, false], joined: '2026-12-01', ...patch }, ...list.value];
		toast.success(t('toast.created'));
	}
	open.value = false;
}
function remove() {
	list.value = list.value.filter((x) => x.id !== deleting.value?.id);
	confirmOpen.value = false;
	toast.success(t('toast.deleted'));
}
</script>

<template>
	<PageHeader :title="t('trp.title')" :description="t('trp.subtitle')" :folio="t('trp.folio')">
		<template #actions>
			<Button data-testid="open-modal" @click="openNew">
				<Plus class="size-4" aria-hidden="true" />
				{{ t('trp.add') }}
			</Button>
		</template>
	</PageHeader>

	<Card>
		<DataTable :rows="rows" :columns="columns" :search-keys="['id', 'name', 'phone']" :search-placeholder="t('trp.search')">
			<template #toolbar>
				<Select v-model="branch" :options="branchOptions" :aria-label="t('trp.filterBranch')" class="w-full sm:w-52" />
			</template>
			<template #cell="{ row, col }">
				<template v-if="col.key === 'name'">
					<span class="flex items-center gap-3">
						<span class="leaf grid size-9 shrink-0 place-items-center bg-primary-soft text-xs font-semibold text-primary-soft-fg" aria-hidden="true">{{ row.name.split(' ').map((p) => p[0]).slice(0, 2).join('') }}</span>
						<span class="min-w-0">
							<span class="block font-medium">{{ row.name }}</span>
							<span class="flex items-center gap-1 text-xs whitespace-nowrap text-muted tabular-nums"><Phone class="size-3 shrink-0" aria-hidden="true" />{{ row.phone }}</span>
							<span class="block text-xs text-muted">{{ t('trp.branch') }} {{ row.branch }}</span>
						</span>
					</span>
				</template>
				<span v-else-if="col.key === 'skills'" class="flex flex-wrap gap-1">
					<Badge v-for="s in row.skills" :key="s" tone="primary">{{ t(`skill.${s}`) }}</Badge>
				</span>
				<template v-else-if="col.key === 'shift'">
					<span class="block text-sm">{{ t(`trp.shift.${row.shift}`) }}</span>
					<span class="block text-xs text-muted tabular-nums">{{ SHIFT_HOURS[row.shift] }}</span>
				</template>
				<span v-else-if="col.key === 'days'" class="flex gap-1" role="img" :aria-label="t('trp.daysAria')">
					<span
						v-for="(on, i) in row.days"
						:key="i"
						:class="['grid size-6 place-items-center rounded-[6px] text-[10px] font-semibold', on ? 'bg-primary text-primary-fg' : 'border border-dashed border-line text-muted']"
						aria-hidden="true"
					>{{ t(`weekday.${i}`).slice(0, 1) }}</span>
				</span>
				<span v-else-if="col.key === 'commission'" class="font-display text-base font-semibold tabular-nums">{{ row.commission }}%</span>
				<Badge v-else-if="col.key === 'status'" :tone="TONE[row.status]" dot>{{ t(`trp.status.${row.status}`) }}</Badge>
			</template>
			<template #actions="{ row }">
				<div class="inline-flex gap-1">
					<Button variant="ghost" size="icon" :aria-label="t('action.edit')" :title="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
					<Button variant="ghost" size="icon" class="text-bad" :aria-label="t('action.delete')" :title="t('action.delete')" @click="deleting = row; confirmOpen = true"><Trash2 class="size-4" aria-hidden="true" /></Button>
				</div>
			</template>
		</DataTable>
	</Card>

	<Modal v-model:open="open" :title="editingId ? t('trp.edit') : t('trp.add')" :description="t('toast.demoHint')">
		<form id="trp-form" class="grid grid-cols-1 gap-4" novalidate @submit.prevent="save">
			<Input v-model="form.name" :label="t('trp.col.name')" required autocomplete="off" :error="errors.name" />
			<Input v-model="form.phone" :label="t('form.phone')" type="tel" required autocomplete="off" :placeholder="t('form.phonePlaceholder')" :error="errors.phone" />
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Select v-model="form.branch" :label="t('trp.branch')" :options="formBranchOptions" />
				<Select v-model="form.status" :label="t('trp.col.status')" :options="statusOptions" />
			</div>
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				<Select v-model="form.shift" :label="t('trp.col.shift')" :options="shiftOptions" />
				<Input v-model="form.commission" :label="`${t('trp.col.commission')} (%)`" type="number" min="0" max="60" required :error="errors.commission" />
			</div>
			<fieldset>
				<legend class="mb-2 text-sm font-medium">{{ t('trp.col.skills') }}</legend>
				<div class="flex flex-wrap gap-x-5 gap-y-3">
					<Checkbox v-for="s in SKILLS" :key="s" :model-value="form.skills.includes(s)" :label="t(`skill.${s}`)" @update:model-value="toggleSkill(s)" />
				</div>
				<p v-if="errors.skills" class="mt-1 text-xs text-bad">{{ errors.skills }}</p>
			</fieldset>
		</form>
		<template #footer>
			<Button variant="outline" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="trp-form">{{ t('action.save') }}</Button>
		</template>
	</Modal>

	<ConfirmDelete v-model:open="confirmOpen" :item="deleting?.name ?? ''" @confirm="remove" />
</template>
