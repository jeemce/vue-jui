<template>
	<span ref="tooltipRef" class="jui-tooltip" :title="content">
		<slot />
	</span>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

/**
 * JuiTooltip - Vue wrapper untuk jQuery UI Tooltip
 *
 * @see https://api.jqueryui.com/tooltip/
 * @see https://jqueryui.com/tooltip/
 */

const props = defineProps({
	// Tooltip content (used if slot not provided)
	content: {
		type: String,
		default: '',
	},
	// Tooltip options
	classes: {
		type: Object,
		default: () => ({}),
	},
	content: {
		type: [String, Function],
		default: null,
	},
	disabled: {
		type: Boolean,
		default: false,
	},
	hide: {
		type: [Boolean, Number, String, Object],
		default: true,
	},
	items: {
		type: String,
		default: '[title]:not([disabled])',
	},
	position: {
		type: Object,
		default: () => ({
			my: 'left top+15',
			at: 'left bottom',
			collision: 'flipfit flip',
		}),
	},
	show: {
		type: [Boolean, Number, String, Object],
		default: true,
	},
	// Event handlers
	onClose: {
		type: Function,
		default: null,
	},
	onCreate: {
		type: Function,
		default: null,
	},
	onOpen: {
		type: Function,
		default: null,
	},
});

const emit = defineEmits([
	'close',
	'create',
	'open',
]);

const tooltipRef = ref(null);
let tooltipInstance = null;

const buildOptions = () => {
	const options = {
		classes: props.classes,
		disabled: props.disabled,
		hide: props.hide,
		items: props.items,
		position: props.position,
		show: props.show,
	};

	// Content can be string or function
	if (props.content) {
		options.content = props.content;
	}

	// Filter out null values
	Object.keys(options).forEach((key) => {
		if (options[key] === null) {
			delete options[key];
		}
	});

	// Event callbacks
	const eventMap = {
		close: 'close',
		create: 'create',
		open: 'open',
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

const initTooltip = () => {
	if (!tooltipRef.value) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.tooltip) {
		console.error('[vue-jui] jQuery UI Tooltip not found.');
		return;
	}

	if (tooltipInstance) {
		destroyTooltip();
	}

	const $element = $(tooltipRef.value);
	const options = buildOptions();

	$element.tooltip(options);
	tooltipInstance = $element.data('ui-tooltip');

	console.log('[vue-jui] Tooltip initialized.');
};

const destroyTooltip = () => {
	if (!tooltipRef.value || !tooltipInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.tooltip) return;

	try {
		$(tooltipRef.value).tooltip('destroy');
	} catch (e) {
		// Already destroyed
	}

	tooltipInstance = null;
};

// Watch untuk perubahan props
watch(() => props.disabled, (newVal) => {
	if (tooltipInstance) {
		const $ = window.jQuery || window.$;
		$(tooltipRef.value).tooltip('option', 'disabled', newVal);
	}
});

watch(() => props.content, () => {
	if (tooltipInstance) {
		initTooltip();
	}
});

// Lifecycle
onMounted(() => {
	initTooltip();
});

onUnmounted(() => {
	destroyTooltip();
});

// Expose methods
defineExpose({
	getInstance: () => tooltipInstance,
	open: () => {
		if (tooltipInstance) {
			const $ = window.jQuery || window.$;
			$(tooltipRef.value).tooltip('open');
		}
	},
	close: () => {
		if (tooltipInstance) {
			const $ = window.jQuery || window.$;
			$(tooltipRef.value).tooltip('close');
		}
	},
	destroy: destroyTooltip,
});
</script>

<style scoped>
.jui-tooltip {
	display: inline-flex;
}
</style>
