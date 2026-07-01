/**
 * Vitest Setup File with Real jQuery and jQuery UI
 * 
 * Loads actual jQuery and jQuery UI for testing
 */

import { vi } from 'vitest';

// ============================================================================
// Load jQuery and jQuery UI
// ============================================================================

// Load jQuery first
import jQuery from 'jquery';

// Set jQuery in global scope BEFORE loading jQuery UI
global.jQuery = jQuery;
global.$ = jQuery;

// Create window object for browser compatibility
global.window = {
	jQuery: jQuery,
	$: jQuery,
	document: global.document,
};

// Load jQuery UI - it will find jQuery in global scope
await import('jquery-ui/dist/jquery-ui');

// Get reference to jQuery (now enhanced with UI)
const $ = global.jQuery || global.$;

// Log jQuery versions for debugging
console.log(`[vue-jui] jQuery version: ${$.fn.jquery}`);
console.log(`[vue-jui] jQuery UI version: ${$.ui?.version || 'not loaded'}`);

// Check available widgets
const availableWidgets = [
	'accordion', 'autocomplete', 'button', 'datepicker', 'dialog',
	'menu', 'progressbar', 'selectmenu', 'slider', 'spinner',
	'tabs', 'tooltip'
].filter(widget => typeof $.fn[widget] === 'function');

console.log(`[vue-jui] Available jQuery UI widgets: ${availableWidgets.join(', ')}`);

// ============================================================================
// Vitest Hooks
// ============================================================================

beforeAll(() => {
	console.log('[vue-jui] Starting test suite with real jQuery UI');
});

beforeEach(() => {
	// Reset state before each test
});

afterEach(() => {
	// Cleanup after each test
	vi.clearAllMocks();
});

afterAll(() => {
	console.log('[vue-jui] Test suite completed');
});

// ============================================================================
// Export
// ============================================================================

export { $, jQuery };
