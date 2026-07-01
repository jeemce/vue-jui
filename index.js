/**
 * vue-jui - Vue 3 Single-File Components wrapper for jQuery UI
 *
 * @description Paket Vue SFC untuk wrapping jQuery UI widgets
 * @version 0.1.0
 * @license MIT
 */

// Export komponen dasar
export { default as JuiWidget } from './widgets/jui_widget.vue';

// Export widget spesifik
export { default as JuiAccordion } from './widgets/jui_accordion.vue';
export { default as JuiAutocomplete } from './widgets/jui_autocomplete.vue';
export { default as JuiButton } from './widgets/jui_button.vue';
export { default as JuiDatepicker } from './widgets/jui_datepicker.vue';
export { default as JuiDialog } from './widgets/jui_dialog.vue';
export { default as JuiMenu } from './widgets/jui_menu.vue';
export { default as JuiProgressbar } from './widgets/jui_progressbar.vue';
export { default as JuiSelectmenu } from './widgets/jui_selectmenu.vue';
export { default as JuiSlider } from './widgets/jui_slider.vue';
export { default as JuiSpinner } from './widgets/jui_spinner.vue';
export { default as JuiTabs } from './widgets/jui_tabs.vue';
export { default as JuiTooltip } from './widgets/jui_tooltip.vue';

// Helper untuk load plugin configs
export async function loadPluginConfig(widgetName) {
	try {
		const response = await fetch(`./plugins/${widgetName}_default.json`);
		if (response.ok) {
			return await response.json();
		}
	} catch (error) {
		console.warn(`[vue-jui] Failed to load plugin config for ${widgetName}:`, error);
	}
	return { options: {} };
}

// Vue plugin installer
export function createVueJui(options = {}) {
	return {
		install(app) {
			// Register all components globally
			app.component('JuiWidget', JuiWidget);
			app.component('JuiAccordion', JuiAccordion);
			app.component('JuiAutocomplete', JuiAutocomplete);
			app.component('JuiButton', JuiButton);
			app.component('JuiDatepicker', JuiDatepicker);
			app.component('JuiDialog', JuiDialog);
			app.component('JuiMenu', JuiMenu);
			app.component('JuiProgressbar', JuiProgressbar);
			app.component('JuiSelectmenu', JuiSelectmenu);
			app.component('JuiSlider', JuiSlider);
			app.component('JuiSpinner', JuiSpinner);
			app.component('JuiTabs', JuiTabs);
			app.component('JuiTooltip', JuiTooltip);

			// Provide global options
			app.provide('vueJuiOptions', options);
		},
	};
}

// Default export
export default {
	createVueJui,
	loadPluginConfig,
};
