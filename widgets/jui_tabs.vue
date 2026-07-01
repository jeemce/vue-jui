<template>
	<div ref="tabsRef" class="jui-tabs">
		<slot />
	</div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from 'vue';

/**
 * JuiTabs - Vue wrapper untuk jQuery UI Tabs
 *
 * @see https://api.jqueryui.com/tabs/
 * @see https://jqueryui.com/tabs/
 */

const props = defineProps({
	active: {
		type: [Number, String],
		default: 0,
	},
	collapsible: {
		type: Boolean,
		default: false,
	},
	disabled: {
		type: [Boolean, Array],
		default: false,
	},
	event: {
		type: String,
		default: 'click',
	},
	heightStyle: {
		type: String,
		default: 'content',
	},
	hide: {
		type: [Boolean, Number, String, Object],
		default: null,
	},
	show: {
		type: [Boolean, Number, String, Object],
		default: null,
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
	onBeforeLoad: {
		type: Function,
		default: null,
	},
	onCreate: {
		type: Function,
		default: null,
	},
	onLoad: {
		type: Function,
		default: null,
	},
});

const emit = defineEmits([
	'activate',
	'before-activate',
	'before-load',
	'create',
	'load',
	'update:active',
]);

const tabsRef = ref(null);
let tabsInstance = null;

const widgetOptions = computed(() => ({
	active: props.active,
	collapsible: props.collapsible,
	disabled: props.disabled,
	event: props.event,
	heightStyle: props.heightStyle,
	hide: props.hide,
	show: props.show,
}));

const initTabs = () => {
	if (!tabsRef.value) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.tabs) {
		console.error('[vue-jui] jQuery UI Tabs not found.');
		return;
	}

	if (tabsInstance) {
		destroyTabs();
	}

	const $element = $(tabsRef.value);
	const options = {
		...widgetOptions.value,
		activate: (event, ui) => {
			emit('activate', { event, ui });
			emit('update:active', $element.tabs('option', 'active'));
			if (props.onActivate) props.onActivate(event, ui);
		},
		beforeActivate: (event, ui) => {
			emit('before-activate', { event, ui });
			if (props.onBeforeActivate) props.onBeforeActivate(event, ui);
		},
		beforeLoad: (event, ui) => {
			emit('before-load', { event, ui });
			if (props.onBeforeLoad) props.onBeforeLoad(event, ui);
		},
		create: (event, ui) => {
			emit('create', { event, ui });
			if (props.onCreate) props.onCreate(event, ui);
		},
		load: (event, ui) => {
			emit('load', { event, ui });
			if (props.onLoad) props.onLoad(event, ui);
		},
	};

	$element.tabs(options);
	tabsInstance = $element.data('ui-tabs');

	console.log('[vue-jui] Tabs initialized.');
};

const destroyTabs = () => {
	if (!tabsRef.value || !tabsInstance) return;

	const $ = window.jQuery || window.$;
	if (!$ || !$.fn || !$.fn.tabs) return;

	try {
		$(tabsRef.value).tabs('destroy');
	} catch (e) {
		// Already destroyed
	}

	tabsInstance = null;
};

// Watch untuk perubahan options
watch(() => props.active, (newVal) => {
	if (tabsInstance) {
		const $ = window.jQuery || window.$;
		$(tabsRef.value).tabs('option', 'active', newVal);
	}
});

watch(() => props.disabled, (newVal) => {
	if (tabsInstance) {
		const $ = window.jQuery || window.$;
		$(tabsRef.value).tabs('option', 'disabled', newVal);
	}
});

// Lifecycle
onMounted(() => {
	initTabs();
});

onUnmounted(() => {
	destroyTabs();
});

// Expose methods
defineExpose({
	getInstance: () => tabsInstance,
	refresh: () => {
		if (tabsInstance) {
			const $ = window.jQuery || window.$;
			$(tabsRef.value).tabs('refresh');
		}
	},
	destroy: destroyTabs,
});
</script>

<style scoped>
.jui-tabs {
	display: contents;
}
</style>
