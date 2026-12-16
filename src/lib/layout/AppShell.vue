<script setup>
/** Kerangka dashboard: sidebar + navbar + konten (slot default). Dipakai oleh src/App.vue untuk rute dengan meta.layout = 'dashboard'. */
import { onBeforeUnmount, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import Sidebar from './Sidebar.vue';
import Navbar from './Navbar.vue';
import { ui } from '../stores/ui.js';
import { t } from '../i18n/index.js';

const route = useRoute();
// Setelah pindah halaman, drawer mobile ditutup.
watch(
	() => route.fullPath,
	() => ui.closeMobile()
);

/** @param {KeyboardEvent} e */
function onKey(e) {
	if (e.key === 'Escape' && ui.mobileOpen) ui.closeMobile();
}
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
</script>

<template>
	<a
		href="#main"
		class="sr-only z-[60] rounded-lg bg-primary text-primary-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-2"
		>{{ t('a11y.skipToContent') }}</a
	>

	<div class="flex min-h-dvh">
		<Sidebar />
		<div class="flex min-w-0 flex-1 flex-col">
			<Navbar />
			<main id="main" class="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
				<div class="mx-auto w-full max-w-7xl">
					<slot />
				</div>
			</main>
		</div>
	</div>
</template>
