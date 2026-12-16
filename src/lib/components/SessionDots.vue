<script setup>
/** Sisa sesi paket prabayar: titik terisi = terpakai, titik kosong = masih ada. */
import { computed } from 'vue';
import { t } from '../i18n/index.js';

const props = defineProps({
	used: { type: Number, required: true },
	total: { type: Number, required: true },
	size: { type: String, default: 'md' }
});
const left = computed(() => props.total - props.used);
</script>

<template>
	<span class="inline-flex items-center gap-2" role="img" :aria-label="t('member.sessionsAria', { left, total })">
		<span class="inline-flex flex-wrap gap-1" aria-hidden="true">
			<span
				v-for="n in total"
				:key="n"
				:class="[size === 'sm' ? 'size-2' : 'size-3.5', 'rounded-full border border-primary', n <= used ? 'bg-primary' : 'bg-transparent']"
			></span>
		</span>
	</span>
</template>
