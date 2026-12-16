<script setup>
import { computed } from 'vue';
/** Navbar dashboard. data-testid="sidebar-toggle" WAJIB dipertahankan (dipakai QA). */
import { Menu, PanelLeftClose, PanelLeftOpen } from '@lucide/vue';
import Breadcrumb from './Breadcrumb.vue';
import ThemeToggle from './ThemeToggle.vue';
import LangToggle from './LangToggle.vue';
import { ui } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';
import { initials, formatDate } from '../utils/format.js';
import { REF_DATE } from '../data/dummy.js';
import { i18n } from '../i18n/index.js';

const today = computed(() => formatDate(REF_DATE, 'full', i18n.locale === 'en' ? 'en-US' : 'id-ID'));
const userName = 'Maharani Kusuma';
</script>

<template>
	<header class="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b border-line bg-page/90 px-3 backdrop-blur-md sm:px-5 lg:px-6">
		<button
			type="button"
			data-testid="sidebar-toggle"
			class="grid size-10 shrink-0 place-items-center rounded-[12px] text-muted transition hover:bg-surface-2 hover:text-fg"
			aria-controls="app-sidebar"
			:aria-expanded="ui.desktop ? !ui.collapsed : ui.mobileOpen"
			:aria-label="t('a11y.toggleSidebar')"
			@click="ui.toggleSidebar()"
		>
			<Menu class="size-5 lg:hidden" aria-hidden="true" />
			<PanelLeftClose class="hidden size-5 lg:block lg:sidebar-collapsed:hidden" aria-hidden="true" />
			<PanelLeftOpen class="hidden size-5 lg:sidebar-collapsed:block" aria-hidden="true" />
		</button>

		<Breadcrumb class="flex-1" />

		<p class="hidden shrink-0 text-sm text-muted xl:block">
			<span class="font-medium text-fg">{{ t('sidebar.today') }}:</span> {{ today }} · {{ t('sidebar.shift') }}
		</p>
		<div class="flex shrink-0 items-center gap-1">
			<a
				:href="link('/dashboard/reservasi')"
				class="hidden h-10 items-center border-b-2 border-primary px-2 text-sm font-semibold text-fg hover:text-primary sm:inline-flex"
				>{{ t('sidebar.quick') }}</a
			>
			<LangToggle />
			<ThemeToggle />
			<span
				class="leaf ml-1 grid size-9 place-items-center bg-primary-soft text-xs font-semibold text-primary-soft-fg"
				role="img"
				:aria-label="t('navbar.profile')"
				:title="userName"
			>
				{{ initials(userName) }}
			</span>
		</div>
	</header>
</template>
