<script setup>
/**
 * Tata letak auth "editorial-polos": satu kolom sempit, tanpa panel/ilustrasi. Tampilan saja, tanpa backend.
 * Dipakai otomatis untuk rute dengan meta.layout = 'auth'.
 */
import Logo from '../../lib/layout/Logo.vue';
import ThemeToggle from '../../lib/layout/ThemeToggle.vue';
import LangToggle from '../../lib/layout/LangToggle.vue';
import { t } from '../../lib/i18n/index.js';
</script>

<template>
	<div class="flex min-h-dvh flex-col px-5 py-5 sm:px-10">
		<div class="mx-auto flex w-full max-w-md items-center justify-between gap-3">
			<Logo />
			<div class="flex items-center gap-0.5">
				<LangToggle />
				<ThemeToggle />
			</div>
		</div>
		<main id="main" class="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
			<slot />
		</main>
		<p class="mx-auto w-full max-w-md border-t border-line pt-4 text-xs text-muted">{{ t('auth.demoNote') }}</p>
	</div>
</template>
