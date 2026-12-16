<script setup>
/**
 * Modal berbasis <dialog> (fokus terkunci, Esc menutup, klik latar menutup, lapisan atas, gulir halaman terkunci).
 * Props: v-model:open, title, description, size. Slot: default dan footer.
 */
import { ref, useId, watch, onMounted } from 'vue';
import { X } from '@lucide/vue';
import { t } from '../i18n/index.js';

const open = defineModel('open', { type: Boolean, default: false });
defineProps({
	title: { type: String, required: true },
	description: { type: String, default: undefined },
	/** @type {import('vue').PropType<'sm'|'md'|'lg'>} */
	size: { type: String, default: 'md' }
});
const emit = defineEmits(['close']);

/** @type {import('vue').Ref<HTMLDialogElement | null>} */
const dialog = ref(null);
const titleId = useId();
const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' };

function sync() {
	const d = dialog.value;
	if (!d) return;
	if (open.value && !d.open) d.showModal();
	else if (!open.value && d.open) d.close();
}
onMounted(sync);
watch(open, sync, { flush: 'post' });

function onClose() {
	open.value = false;
	emit('close');
}
/** @param {MouseEvent} e */
function onClick(e) {
	if (e.target === dialog.value) open.value = false;
}
</script>

<template>
	<dialog
		ref="dialog"
		:aria-labelledby="titleId"
		:class="[
			'm-auto w-[calc(100%-2rem)] rounded-[18px] border border-line bg-surface p-0 text-fg shadow-2xl backdrop:bg-[oklch(0.2_0.02_125/0.55)]',
			widths[size] ?? widths.md
		]"
		@close="onClose"
		@click="onClick"
	>
		<div v-if="open" class="flex max-h-[85dvh] flex-col">
			<header class="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
				<div class="min-w-0">
					<h2 :id="titleId" class="font-display text-xl leading-snug font-semibold">{{ title }}</h2>
					<p v-if="description" class="mt-0.5 text-sm text-muted">{{ description }}</p>
				</div>
				<button
					type="button"
					class="-mt-1 -mr-2 grid size-10 shrink-0 place-items-center rounded-[12px] text-muted hover:bg-surface-2 hover:text-fg"
					:aria-label="t('action.close')"
					@click="open = false"
				>
					<X class="size-4" aria-hidden="true" />
				</button>
			</header>
			<div class="overflow-y-auto px-5 py-4">
				<slot />
			</div>
			<footer v-if="$slots.footer" class="flex flex-wrap justify-end gap-2 border-t border-line px-5 py-3">
				<slot name="footer" />
			</footer>
		</div>
	</dialog>
</template>
