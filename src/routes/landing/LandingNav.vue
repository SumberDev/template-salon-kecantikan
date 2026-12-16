<script setup>
/** Navbar landing: menempel di atas, berisi toggle bahasa dan tema (data-testid dari komponen toggle). */
import Logo from '../../lib/layout/Logo.vue';
import ThemeToggle from '../../lib/layout/ThemeToggle.vue';
import LangToggle from '../../lib/layout/LangToggle.vue';
import Button from '../../lib/components/Button.vue';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
</script>

<template>
	<header class="sticky top-0 z-40 border-b border-line bg-page">
		<div class="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-2 px-4 sm:px-8">
			<Logo />
			<nav :aria-label="t('landing.nav.menu')" class="hidden items-center gap-8 md:flex">
				<a href="#rubrik" class="text-sm text-muted transition hover:text-fg">{{ t('landing.nav.rubrik') }}</a>
				<a href="#tarif" class="text-sm text-muted transition hover:text-fg">{{ t('landing.nav.tarif') }}</a>
				<a href="#faq" class="text-sm text-muted transition hover:text-fg">{{ t('landing.nav.faq') }}</a>
			</nav>
			<div class="flex items-center gap-0.5 sm:gap-1">
				<LangToggle />
				<ThemeToggle />
				<Button :href="link('/login')" variant="outline" size="sm" class="ml-1 hidden min-[420px]:inline-flex">{{ t('landing.nav.login') }}</Button>
				<Button :href="link('/dashboard')" size="sm" class="ml-1 hidden sm:inline-flex">{{ t('landing.nav.demo') }}</Button>
			</div>
		</div>
	</header>
</template>
