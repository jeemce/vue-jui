<template>
	<input
		ref="autocompleteRef"
		type="text"
		class="jui-autocomplete"
		:value="modelValue"
		@input="handleInput"
	/>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

/**
 * JuiAutocomplete - Vue wrapper untuk jQuery UI Autocomplete
 *
 * @see https://api.jqueryui.com/autocomplete/
 * @see https://jqueryui.com/autocomplete/
 */

const props = defineProps({
	modelValue: {
		type: String,
		default: '',
	},
	// Data source for autocomplete
	source: {
		type: [Array, String, Function],
		default: () => [],
	},
	// Options
	appendTo: {
		type: [String, Object],
		default: null,
	},
	autoFocus: {
		type: Boolean,
		default: false,
	},
	classes: {
		type: Object,
		default: () => ({}),
	},
	delay: {
		type: Number,
		default: 300,
	},
	disabled: {
		type: Boolean,
		default: false,
	},
	minLength: {
		type: Number,
		default: 1,
	},
	position: {
		type: Object,
		default: () => ({}),
	},
	// Event handlers
	onChange: {
		type: Function,
		default: null,
	},
	onClose: {
		type: Function,
		default: null,
	},
	onCreate: {
		type: Function,
		default: null,
	},
	onFocus: {
		type: Function,
		default: null,
	},
	onOpen: {
		type: Function,
		default: null,
	},
	onResponse: {
		type: Function,
		default: null,
	},
	onSearch: {
		type: Function,
		default: null,
	},
	onSelect: {
		type: Function,
		default: null,
	},
});

const emit = defineEmits([
	'change',
	'close',
	'create',
	'focus',
	'open',
	'response',
	'search',
	'select',
	'update:modelValue',
]);

const autocompleteRef = ref(null);
let autocompleteInstance = null;

const buildOptions = () => {
	const options = {
		source: props.source,
		appendTo: props.appendTo,
		autoFocus: props.autoFocus,
		classes: props.classes,
		delay: props.delay,
		disabled: props.disabled,
		minLength: props.minLength,
		position: props.position,
	};

	// Filter out null/undefined values
	Object.keys(options).forEach((key) => {
		if (options[key] === null || options[key] === undefined) {
			delete options[key];
		}
	});

	// Setup event callbacks
	const eventMap = {
		change: 'change',
		close: 'close',
		create: 'create',
		focus: 'focus',
		open: 'open',
		response: 'response',
		search: 'search',
		select: 'select',
	};

	Object.keys(eventMap).forEach((key) => {
		const handler = props[`on${key.charAt(0).toUpperCase() + key.slice(1)}`];
		if (handler) {
			options[key] = (event, ui) => {
				emit(eventMap[key], { event, ui });
				handler(event, ui);
			};
		}
	});

	return options;
};

const handleInput = (event) => {
	emit('update:modelValue', event.target.value);
};

const initAutocomplete = () => {
	if (!autocompleteRef.value) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.autocomplete) {
		console.error('[vue-jui] jQuery UI Autocomplete not found.');
		return;
	}

	if (autocompleteInstance) {
		destroyAutocomplete();
	}

	const $element = $(autocompleteRef.value);
	const options = buildOptions();

	$element.autocomplete(options);
	autocompleteInstance = $element.data('ui-autocomplete');

	console.log('[vue-jui] Autocomplete initialized.');
};

const destroyAutocomplete = () => {
	if (!autocompleteRef.value || !autocompleteInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.autocomplete) return;

	try {
		$(autocompleteRef.value).autocomplete('destroy');
	} catch (e) {
		// Already destroyed
	}

	autocompleteInstance = null;
};

// Watch untuk perubahan props
watch(() => props.source, (newVal) => {
	if (autocompleteInstance) {
		const $ = window.jQuery || window.$;
		$(autocompleteRef.value).autocomplete('option', 'source', newVal);
	}
}, { deep: true });

watch(() => props.disabled, (newVal) => {
	if (autocompleteInstance) {
		const $ = window.jQuery || window.$;
		$(autocompleteRef.value).autocomplete('option', 'disabled', newVal);
	}
});

// Lifecycle
onMounted(() => {
	initAutocomplete();
});

onUnmounted(() => {
	destroyAutocomplete();
});

// Expose methods
defineExpose({
	getInstance: () => autocompleteInstance,
	search: (value) => {
		if (autocompleteInstance) {
			const $ = window.jQuery || window.$;
			$(autocompleteRef.value).autocomplete('search', value);
		}
	},
	close: () => {
		if (autocompleteInstance) {
			const $ = window.jQuery || window.$;
			$(autocompleteRef.value).autocomplete('close');
		}
	},
	destroy: destroyAutocomplete,
});
</script>

<style scoped>
.jui-button {
	cursor: pointer;
}
</style>
