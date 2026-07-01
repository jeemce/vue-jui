<template>
	<div ref="accordionRef" class="jui-accordion">
		<slot />
	</div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from 'vue';

/**
 * JuiAccordion - Vue wrapper untuk jQuery UI Accordion
 *
 * @see https://api.jqueryui.com/accordion/
 * @see https://jqueryui.com/accordion/
 */

const props = defineProps({
	// Opsi aktif (panel mana yang terbuka)
	active: {
		type: [Number, Boolean],
		default: 0,
	},
	// Animasi saat membuka/menutup
	animate: {
		type: [Boolean, Number, String, Object],
		default: 200,
	},
	// Collapsible - bisa menutup semua panel
	collapsible: {
		type: Boolean,
		default: false,
	},
	// Disabled state
	disabled: {
		type: Boolean,
		default: false,
	},
	// Event yang trigger open
	event: {
		type: String,
		default: 'click',
	},
	// Header selector
	header: {
		type: String,
		default: '> li > :first-child, > :not(li):even',
	},
	// Height style
	heightStyle: {
		type: String,
		default: 'auto',
	},
	// Icons untuk header
	icons: {
		type: Object,
		default: () => ({
			header: 'ui-icon-triangle-1-e',
			activeHeader: 'ui-icon-triangle-1-s',
		}),
	},
	// Event handlers
	onActivate: {
		type: Function,
		default: null,
	},
	onBeforeActivate: {
		type: Function,
		default: null,
	},
	onCreate: {
		type: Function,
		default: null,
	},
});

const emit = defineEmits([
	'activate',
	'before-activate',
	'create',
	'update:active',
]);

// Refs
const accordionRef = ref(null);
let accordionInstance = null;

// Computed options untuk widget
const widgetOptions = computed(() => ({
	active: props.active,
	animate: props.animate,
	collapsible: props.collapsible,
	disabled: props.disabled,
	event: props.event,
	header: props.header,
	heightStyle: props.heightStyle,
	icons: props.icons,
}));

/**
 * Inisialisasi Accordion
 */
function initAccordion() {
	if (!accordionRef.value) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.accordion) {
		console.error('[vue-jui] jQuery UI Accordion not found.');
		return;
	}

	// Destroy existing instance
	if (accordionInstance) {
		destroyAccordion();
	}

	const $element = $(accordionRef.value);

	// Setup options dengan event callbacks
	const options = {
		...widgetOptions.value,
		activate: (event, ui) => {
			emit('activate', { event, ui });
			emit('update:active', ui.newHeader.length ? $element.accordion('option', 'active') : false);
			if (props.onActivate) props.onActivate(event, ui);
		},
		beforeActivate: (event, ui) => {
			emit('before-activate', { event, ui });
			if (props.onBeforeActivate) props.onBeforeActivate(event, ui);
		},
		create: (event, ui) => {
			emit('create', { event, ui });
			if (props.onCreate) props.onCreate(event, ui);
		},
	};

	// Initialize accordion
	$element.accordion(options);

	// Store instance
	accordionInstance = $element.data('ui-accordion');

	console.log('[vue-jui] Accordion initialized.');
}

/**
 * Destroy Accordion
 */
function destroyAccordion() {
	if (!accordionRef.value || !accordionInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.accordion) return;

	const $element = $(accordionRef.value);

	try {
		$element.accordion('destroy');
	} catch (e) {
		// Sudah di-destroy
	}

	accordionInstance = null;
}

// Watch untuk perubahan options
watch(
	() => props.disabled,
	(newVal) => {
		if (accordionInstance) {
			const $ = window.jQuery || window.$;
			$(accordionRef.value).accordion('option', 'disabled', newVal);
		}
	}
);

watch(
	() => props.active,
	(newVal) => {
		if (accordionInstance) {
			const $ = window.jQuery || window.$;
			$(accordionRef.value).accordion('option', 'active', newVal);
		}
	}
);

// Lifecycle
onMounted(() => {
	initAccordion();
});

onUnmounted(() => {
	destroyAccordion();
});

// Expose methods and properties
defineExpose({
	$widget: accordionInstance,
	getInstance: () => accordionInstance,
	refresh: () => {
		if (accordionInstance) {
			const $ = window.jQuery || window.$;
			$(accordionRef.value).accordion('refresh');
		}
	},
	destroy: destroyAccordion,
});
</script>

<style scoped>
.jui-accordion {
	display: contents;
}
</style>
