/**
 * Shared composable for jQuery UI widget initialization.
 * Extracts common patterns from individual Jui widget implementations.
 */
import { shallowRef, computed, watch } from 'vue';

/**
 * Ensure jQuery and jQuery UI are available.
 * @param {string} widgetName - JUI widget name ('accordion', 'datepicker', etc.)
 * @returns {{ $: Function, valid: boolean }}
 */
export function ensureJQueryUI(widgetName) {
	const $ = window.jQuery || window.$;

	if (!$ || !$.fn || !$.fn[widgetName]) {
		return { $: null, valid: false };
	}

	return { $, valid: true };
}

/**
 * Use a jQuery UI widget within a Vue component.
 *
 * @param {Object} options
 * @param {import('vue').Ref<HTMLElement>} options.el - Ref to the host DOM element
 * @param {string} options.widgetName - JUI widget name
 * @param {import('vue').Ref<{}>} [options.extraOptions] - Additional options to merge (reactive)
 * @param {Function} [options.getDefault] - Factory function returning default options object
 * @param {Function} [options.emit] - Vue emit function
 * @returns {Object} - Instance and utility methods
 */
export function useJuiWidget({ el, widgetName, extraOptions, getDefault, emit }) {
	const instance = shallowRef(null);

	const mergedOptions = computed(() => {
		const base = getDefault ? getDefault() : {};
		const extra = extraOptions?.value || {};
		return { ...base, ...extra };
	});

	/**
	 * Initialize (or re-initialize) the jQuery UI widget.
	 */
	function init(options = mergedOptions.value) {
		const { $, valid } = ensureJQueryUI(widgetName);

		if (!valid) {
			console.error(
				`[vue-jui] jQuery or widget "${widgetName}" not found. Make sure jQuery UI is loaded.`
			);
			return;
		}

		if (!el?.value) return;

		// Destroy existing instance if present
		destroy();

		const $element = $(el.value);
		$element[widgetName](options);

		instance.value = $element.data(`ui-${widgetName}`) || $element.data(widgetName);

		if (emit) {
			emit('widget-ready', {
				widgetName,
				instance: instance.value,
				element: el.value,
			});
		}
	}

	/**
	 * Destroy the jQuery UI widget.
	 */
	function destroy() {
		if (!instance.value || !el?.value) return;

		const { $, valid } = ensureJQueryUI(widgetName);
		if (!valid) return;

		const $element = $(el.value);

		try {
			if (typeof $element[widgetName] === 'function') {
				$element[widgetName]('destroy');
			}
		} catch {
			// Widget might already be destroyed
		}

		instance.value = null;

		if (emit) {
			emit('widget-destroy', { widgetName, element: el.value });
		}
	}

	/**
	 * Call a jQuery UI widget method.
	 */
	function method(name, ...args) {
		if (!instance.value || !el?.value) return null;

		const { $, valid } = ensureJQueryUI(widgetName);
		if (!valid) return null;

		const $element = $(el.value);
		return $element[widgetName](name, ...args);
	}

	/**
	 * Set a single widget option.
	 */
	function setOption(key, value) {
		return method('option', key, value);
	}

	/**
	 * Get a single widget option.
	 */
	function getOption(key) {
		return method('option', key);
	}

	// Watch for options changes
	if (extraOptions) {
		watch(
			() => extraOptions.value,
			(newOpts, oldOpts) => {
				if (!instance.value || !newOpts) return;

				// Only update changed keys using individual option() calls
				const prev = oldOpts || {};
				for (const key of Object.keys(newOpts)) {
					const prevVal = prev[key];
					const nextVal = newOpts[key];
					if (prevVal === nextVal) continue;

					// Skip function callbacks — they are event handlers, not options
					if (typeof nextVal === 'function') continue;

					setOption(key, nextVal);
				}
			},
			{ deep: true }
		);
	}

	return {
		instance,
		mergedOptions,
		init,
		destroy,
		method,
		setOption,
		getOption,
	};
}
