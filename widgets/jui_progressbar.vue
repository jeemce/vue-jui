<template>
	<div ref="progressbarRef" class="jui-progressbar">
		<slot />
	</div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

/**
 * JuiProgressbar - Vue wrapper untuk jQuery UI Progressbar
 *
 * @see https://api.jqueryui.com/progressbar/
 * @see https://jqueryui.com/progressbar/
 */

const props = defineProps({
	// v-model value (0-100)
	modelValue: {
		type: Number,
		default: 0,
	},
	disabled: {
		type: Boolean,
		default: false,
	},
	max: {
		type: Number,
		default: 100,
	},
	value: {
		type: Number,
		default: 0,
	},
	// Event handlers
	onChange: {
		type: Function,
		default: null,
	},
	onComplete: {
		type: Function,
		default: null,
	},
	onCreate: {
		type: Function,
		default: null,
	},
});

const emit = defineEmits([
	'change',
	'complete',
	'create',
	'update:modelValue',
]);

const progressbarRef = ref(null);
let progressbarInstance = null;

const buildOptions = () => {
	const options = {
		disabled: props.disabled,
		max: props.max,
		value: props.modelValue !== undefined ? props.modelValue : props.value,
	};

	// Setup event callbacks
	options.change = (event, ui) => {
		emit('change', { event, ui });
		if (props.onChange) props.onChange(event, ui);
	};

	options.complete = (event, ui) => {
		emit('complete', { event, ui });
		if (props.onComplete) props.onComplete(event, ui);
	};

	options.create = (event, ui) => {
		emit('create', { event, ui });
		if (props.onCreate) props.onCreate(event, ui);
	};

	return options;
};

const initProgressbar = () => {
	if (!progressbarRef.value) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.progressbar) {
		console.error('[vue-jui] jQuery UI Progressbar not found.');
		return;
	}

	if (progressbarInstance) {
		destroyProgressbar();
	}

	const $element = $(progressbarRef.value);
	const options = buildOptions();

	$element.progressbar(options);
	progressbarInstance = $element.data('ui-progressbar');

	console.log('[vue-jui] Progressbar initialized.');
};

const destroyProgressbar = () => {
	if (!progressbarRef.value || !progressbarInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.progressbar) return;

	try {
		$(progressbarRef.value).progressbar('destroy');
	} catch (e) {
		// Already destroyed
	}

	progressbarInstance = null;
};

// Watch untuk perubahan props
watch(() => props.modelValue, (newVal) => {
	if (progressbarInstance && newVal !== undefined) {
		const $ = window.jQuery || window.$;
		const currentValue = $(progressbarRef.value).progressbar('value');
		if (currentValue !== newVal) {
			$(progressbarRef.value).progressbar('value', newVal);
		}
	}
});

watch(() => props.max, (newVal) => {
	if (progressbarInstance) {
		const $ = window.jQuery || window.$;
		$(progressbarRef.value).progressbar('option', 'max', newVal);
	}
});

watch(() => props.disabled, (newVal) => {
	if (progressbarInstance) {
		const $ = window.jQuery || window.$;
		$(progressbarRef.value).progressbar('option', 'disabled', newVal);
	}
});

// Lifecycle
onMounted(() => {
	initProgressbar();
});

onUnmounted(() => {
	destroyProgressbar();
});

// Expose methods
defineExpose({
	getInstance: () => progressbarInstance,
	getValue: () => {
		if (progressbarInstance) {
			const $ = window.jQuery || window.$;
			return $(progressbarRef.value).progressbar('value');
		}
		return null;
	},
	destroy: destroyProgressbar,
});
</script>

<style scoped>
.jui-progressbar {
	box-sizing: border-box;
}
</style>
