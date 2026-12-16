<script setup>
/**
 * Tombol serbaguna. Dengan `href` dirender sebagai <a>.
 * <Button variant="primary" size="md" @click="...">{{ t('action.save') }}</Button>
 * <Button :href="link('/login')" variant="secondary">...</Button>
 * Atribut lain (data-testid, aria-label, title, form, @click) diteruskan ke elemen akar.
 */
import { computed, useAttrs } from 'vue';
import { LoaderCircle } from '@lucide/vue';

defineOptions({ inheritAttrs: false });

const props = defineProps({
	/** @type {import('vue').PropType<'primary'|'secondary'|'ghost'|'accent'|'danger'|'outline'>} */
	variant: { type: String, default: 'primary' },
	/** @type {import('vue').PropType<'sm'|'md'|'lg'|'icon'>} */
	size: { type: String, default: 'md' },
	href: { type: String, default: undefined },
	/** @type {import('vue').PropType<'button'|'submit'|'reset'>} */
	type: { type: String, default: 'button' },
	loading: { type: Boolean, default: false },
	disabled: { type: Boolean, default: false },
	block: { type: Boolean, default: false }
});
const attrs = useAttrs();

const variants = {
	primary: 'bg-primary text-primary-fg hover:brightness-110 active:brightness-95',
	accent: 'bg-accent text-accent-fg hover:brightness-105 active:brightness-95',
	secondary: 'bg-surface-2 text-fg hover:bg-line/70',
	outline: 'border border-fg/25 bg-transparent text-fg hover:bg-surface-2',
	ghost: 'text-fg hover:bg-surface-2',
	danger: 'bg-bad text-page hover:brightness-110 active:brightness-95'
};
const sizes = {
	sm: 'h-9 gap-1.5 rounded-[10px] px-3 text-sm',
	md: 'h-11 gap-2 rounded-[14px] px-5 text-sm',
	lg: 'h-12 gap-2 rounded-[14px] px-6 text-base',
	icon: 'size-10 rounded-[12px]'
};

const klass = computed(() => (typeof attrs.class === 'string' ? attrs.class : ''));
const rest = computed(() => {
	const { class: _c, ...other } = attrs;
	return other;
});
// Kelas `hidden` dari pemanggil (mis. "hidden sm:inline-flex") harus menang atas display bawaan.
const classes = computed(() =>
	[
		/(^|\s)hidden(\s|$)/.test(klass.value) ? '' : 'inline-flex',
		'shrink-0 items-center justify-center font-medium whitespace-nowrap transition duration-300 select-none',
		'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50',
		variants[props.variant] ?? variants.primary,
		sizes[props.size] ?? sizes.md,
		props.block ? 'w-full' : '',
		klass.value
	].join(' ')
);
</script>

<template>
	<a v-if="href" :href="href" :class="classes" :aria-disabled="disabled || undefined" v-bind="rest">
		<slot />
	</a>
	<button
		v-else
		:type="type"
		:class="classes"
		:disabled="disabled || loading"
		:aria-busy="loading || undefined"
		v-bind="rest"
	>
		<LoaderCircle v-if="loading" class="size-4 animate-spin" aria-hidden="true" />
		<slot />
	</button>
</template>
