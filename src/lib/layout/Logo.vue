<script setup>
/** Logo Teduh: daun matcha di dalam tile bersudut daun + wordmark serif. */
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

defineProps({
	href: { type: String, default: () => link('/') },
	compact: { type: Boolean, default: false }
});
</script>

<template>
	<a :href="href" class="flex min-w-0 items-center gap-2.5 text-fg">
		<span class="leaf grid size-9 shrink-0 place-items-center bg-primary text-primary-fg">
			<svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<path d="M5 19c0-8 4-13 14-14 0 9-4 14-12 14" />
				<path d="M5 19c3-4 6-7 10-9" />
			</svg>
		</span>
		<span :class="['font-display truncate text-[1.35rem] leading-none font-semibold tracking-tight', compact ? 'sr-only' : '']">{{ t('brand.name') }}</span>
	</a>
</template>
