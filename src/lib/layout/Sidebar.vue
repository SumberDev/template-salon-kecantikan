<script setup>
/**
 * Sidebar dashboard. Desktop: bisa diciutkan. Mobile/tablet (< 1024px): drawer.
 * data-testid="sidebar" + data-state WAJIB dipertahankan (dipakai QA).
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { X } from '@lucide/vue';
import Logo from './Logo.vue';
import { NAV } from '../config/nav.js';
import { ui } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

const route = useRoute();
const current = computed(() => (route.path.length > 1 ? route.path.replace(/\/$/, '') : route.path));
/** @param {string} href */
const isActive = (href) =>
	href === '/dashboard' ? current.value === href : current.value === href || current.value.startsWith(`${href}/`);

const query = ref('');
const searchEl = ref(null);
const items = computed(() => {
	const q = query.value.trim().toLowerCase();
	return q ? NAV.filter((i) => t(i.label).toLowerCase().includes(q)) : NAV;
});
/** @param {KeyboardEvent} e */
function onKey(e) {
	if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
		e.preventDefault();
		if (!ui.desktop && !ui.mobileOpen) ui.toggleSidebar();
		searchEl.value?.focus();
	}
}
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
</script>

<template>
	<button
		v-if="ui.mobileOpen && !ui.desktop"
		type="button"
		class="fixed inset-0 z-40 bg-[oklch(0.2_0.02_125/0.5)] lg:hidden"
		:aria-label="t('a11y.closeMenu')"
		@click="ui.closeMobile()"
	></button>

	<aside
		id="app-sidebar"
		data-testid="sidebar"
		:data-state="ui.sidebarState"
		:inert="!ui.desktop && !ui.mobileOpen"
		:aria-label="t('a11y.sidebar')"
		:class="[
			'fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-line bg-surface transition-[translate,width] duration-200 ease-out',
			ui.mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full',
			'lg:sticky lg:top-0 lg:z-30 lg:h-dvh lg:w-64 lg:translate-x-0 lg:shadow-none lg:sidebar-collapsed:w-[4.75rem]'
		]"
	>
		<div
			class="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-line px-4 lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0"
		>
			<Logo :href="link('/dashboard')" class="lg:sidebar-collapsed:[&>span:last-child]:sr-only" />
			<button
				type="button"
				class="grid size-10 place-items-center rounded-[12px] text-muted hover:bg-surface-2 hover:text-fg lg:hidden"
				:aria-label="t('a11y.closeMenu')"
				@click="ui.closeMobile()"
			>
				<X class="size-5" aria-hidden="true" />
			</button>
		</div>

		<div class="shrink-0 space-y-3 border-b border-line px-4 py-4 lg:sidebar-collapsed:hidden">
			<label class="block">
				<span class="text-xs text-muted">{{ t('sidebar.branch') }}</span>
				<select
					class="mt-1 h-10 w-full rounded-none border-0 border-b border-line bg-transparent px-0 text-sm font-semibold text-fg outline-none focus:border-primary"
				>
					<option>{{ t('sidebar.b1') }}</option>
					<option>{{ t('sidebar.b2') }}</option>
					<option>{{ t('sidebar.b3') }}</option>
				</select>
			</label>
			<label class="relative block">
				<span class="sr-only">{{ t('sidebar.search') }}</span>
				<input
					ref="searchEl"
					v-model="query"
					type="search"
					:placeholder="t('sidebar.searchHint')"
					class="h-10 w-full rounded-[10px] border border-line bg-page pr-14 pl-3 text-sm text-fg outline-none placeholder:text-muted focus:border-primary"
				/>
				<kbd class="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded border border-line px-1.5 py-0.5 text-[11px] text-muted">{{ t('sidebar.shortcut') }}</kbd>
			</label>
		</div>

		<nav class="flex-1 overflow-y-auto px-3 py-3" :aria-label="t('a11y.mainNav')">
			<ul class="grid grid-cols-1 gap-0.5">
				<li v-for="item in items" :key="item.href">
					<a
						:href="link(item.href)"
						:title="t(item.label)"
						:aria-current="isActive(item.href) ? 'page' : undefined"
						:class="[
							'flex h-11 items-center gap-3 rounded-[10px] px-3 text-[15px] transition lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0',
							isActive(item.href) ? 'bg-primary-soft font-semibold text-primary-soft-fg' : 'text-muted hover:bg-surface-2 hover:text-fg'
						]"
					>
						<span class="hidden font-display text-lg lg:sidebar-collapsed:block" aria-hidden="true">{{ t(item.label).charAt(0) }}</span>
						<span class="min-w-0 flex-1 truncate lg:sidebar-collapsed:sr-only">{{ t(item.label) }}</span>
						<span class="text-xs tabular-nums lg:sidebar-collapsed:sr-only">{{ item.count }}</span>
					</a>
				</li>
			</ul>
			<p v-if="!items.length" class="px-3 py-2 text-sm text-muted">{{ t('sidebar.empty') }}</p>
		</nav>

		<a
			:href="link('/login')"
			class="mx-3 mb-3 flex h-10 shrink-0 items-center rounded-[10px] px-3 text-sm text-muted hover:bg-surface-2 hover:text-fg lg:sidebar-collapsed:hidden"
			>{{ t('sidebar.logout') }}</a
		>
	</aside>
</template>
