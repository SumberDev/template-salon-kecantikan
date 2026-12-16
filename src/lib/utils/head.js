import { watchEffect } from 'vue';

/**
 * Judul tab per halaman (pengganti <svelte:head><title>). Reaktif: ikut berganti bahasa.
 * Panggil di <script setup>: useTitle(() => `${t('nav.dashboard')} · ${t('brand.name')}`)
 * @param {() => string} getter
 */
export function useTitle(getter) {
	watchEffect(() => {
		document.title = getter();
	});
}
