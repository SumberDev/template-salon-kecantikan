<script setup>
/** Kolofon (impressum) sebagai penutup halaman, bukan blok ajakan berwarna penuh. */
import Logo from '../../lib/layout/Logo.vue';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
</script>

<template>
	<footer class="border-t border-fg/30">
		<div class="mx-auto max-w-[84rem] px-4 py-12 sm:px-8">
			<h2 class="folio">{{ t('landing.colophon.title') }}</h2>
			<div class="mt-6 grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
				<div>
					<Logo />
					<p class="mt-4 max-w-sm text-sm leading-relaxed text-muted">{{ t('landing.colophon.about') }}</p>
				</div>
				<div>
					<p class="folio mb-3">{{ t('landing.colophon.address') }}</p>
					<p class="text-sm leading-relaxed">{{ t('landing.colophon.addressText') }}</p>
					<p class="mt-1 text-sm leading-relaxed tabular-nums">{{ t('landing.colophon.phone') }}</p>
					<p class="mt-1 text-sm leading-relaxed">{{ t('landing.colophon.email') }}</p>
				</div>
				<div>
					<p class="folio mb-3">{{ t('landing.rubrik.label') }}</p>
					<ul class="grid grid-cols-1 gap-1 text-sm">
						<li><a href="#rubrik" class="inline-flex min-h-10 items-center hover:underline">{{ t('landing.nav.rubrik') }}</a></li>
						<li><a href="#tarif" class="inline-flex min-h-10 items-center hover:underline">{{ t('landing.nav.tarif') }}</a></li>
						<li><a href="#faq" class="inline-flex min-h-10 items-center hover:underline">{{ t('landing.nav.faq') }}</a></li>
					</ul>
				</div>
				<div>
					<p class="folio mb-3">{{ t('landing.colophon.access') }}</p>
					<ul class="grid grid-cols-1 gap-1 text-sm">
						<li><a :href="link('/login')" class="inline-flex min-h-10 items-center hover:underline">{{ t('landing.nav.login') }}</a></li>
						<li><a :href="link('/register')" class="inline-flex min-h-10 items-center hover:underline">{{ t('landing.colophon.register') }}</a></li>
						<li><a :href="link('/dashboard')" class="inline-flex min-h-10 items-center hover:underline">{{ t('landing.nav.demo') }}</a></li>
					</ul>
				</div>
			</div>
			<div class="mt-10 flex flex-col justify-between gap-2 border-t border-line pt-5 text-xs text-muted sm:flex-row">
				<p>{{ t('landing.colophon.printed') }}</p>
				<p><a href="https://sumberdev.com" rel="noopener" class="underline underline-offset-2 hover:text-fg">{{ t('landing.colophon.credit') }}</a></p>
			</div>
		</div>
	</footer>
</template>
