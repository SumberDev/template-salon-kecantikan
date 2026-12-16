<script setup>
/** <Checkbox v-model="remember" :label="t('auth.login.remember')" /> : label boleh diganti slot default. */
import { computed, useAttrs, useId } from 'vue';

defineOptions({ inheritAttrs: false });
const checked = defineModel({ type: Boolean, default: false });
const props = defineProps({
	label: { type: String, default: undefined },
	id: { type: String, default: undefined }
});
const attrs = useAttrs();
const uid = useId();
const inputId = computed(() => props.id ?? uid);
const rest = computed(() => {
	const { class: _c, style: _s, ...other } = attrs;
	return other;
});
</script>

<template>
	<label :for="inputId" :class="['inline-flex min-h-10 cursor-pointer items-center gap-2.5 text-sm text-fg', attrs.class]" :style="attrs.style">
		<input
			:id="inputId"
			v-model="checked"
			type="checkbox"
			class="size-[18px] shrink-0 cursor-pointer rounded border-line accent-[var(--primary)]"
			v-bind="rest"
		/>
		<span><slot>{{ label }}</slot></span>
	</label>
</template>
