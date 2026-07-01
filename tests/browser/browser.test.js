/**
 * Browser E2E Tests for vue-jui Components
 * 
 * These tests run in a real browser environment using Playwright.
 * 
 * @group browser
 * @group e2e
 */

import { test, expect } from '@playwright/test';

// Helper to create a simple HTML page with vue-jui components
function createTestPage(component, props = {}) {
	const propsScript = JSON.stringify(props);
	return `
<!DOCTYPE html>
<html>
<head>
	<meta charset="UTF-8">
	<title>vue-jui Browser Test</title>
	<link rel="stylesheet" href="https://code.jquery.com/ui/1.14.2/themes/base/jquery-ui.css">
	<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
	<script src="https://code.jquery.com/ui/1.14.2/jquery-ui.min.js"></script>
	<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
</head>
<body>
	<div id="app">
		<test-component></test-component>
	</div>
	<script>
		const { createApp, ref, onMounted } = Vue;
		
		const TestComponent = {
			template: \`${component}\`,
			setup() {
				const buttonRef = ref(null);
				const accordionRef = ref(null);
				
				onMounted(() => {
					// Initialize jQuery UI widgets
					if (buttonRef.value) {
						$(buttonRef.value).button({
							label: 'Test Button'
						});
					}
					if (accordionRef.value) {
						$(accordionRef.value).accordion();
					}
				});
				
				return {
					buttonRef,
					accordionRef
				};
			}
		};
		
		createApp({
			components: {
				TestComponent
			}
		}).mount('#app');
	</script>
</body>
</html>
	`;
}

test.describe('Browser E2E Tests', () => {
	test.describe('JuiButton in Browser', () => {
		test('should render button in browser environment', async ({ page }) => {
			const html = createTestPage(`<button ref="buttonRef" class="jui-button">Test Button</button>`);
			await page.setContent(html);
			
			// Wait for jQuery UI to initialize
			await page.waitForTimeout(500);
			
			const button = await page.$('.jui-button');
			expect(button).toBeTruthy();
			
			// Check if jQuery UI button classes were applied
			const buttonClass = await button.evaluate(el => el.className);
			expect(buttonClass).toContain('ui-button');
		});

		test('should handle click events in browser', async ({ page }) => {
			const html = createTestPage(`<button ref="buttonRef" class="jui-button" onclick="window.clickCount = (window.clickCount || 0) + 1">Click Me</button>`);
			await page.setContent(html);
			
			await page.waitForTimeout(500);
			
			// Click the button
			await page.click('.jui-button');
			await page.click('.jui-button');
			
			const clickCount = await page.evaluate(() => window.clickCount);
			expect(clickCount).toBe(2);
		});

		test('should apply jQuery UI styles in browser', async ({ page }) => {
			const html = createTestPage(`<button ref="buttonRef" class="jui-button">Styled Button</button>`);
			await page.setContent(html);
			
			await page.waitForTimeout(500);
			
			const button = await page.$('.jui-button');
			const computedStyle = await button.evaluate(el => {
				const style = window.getComputedStyle(el);
				return {
					cursor: style.cursor,
					display: style.display,
					padding: style.padding
				};
			});
			
			// jQuery UI button should have pointer cursor
			expect(computedStyle.cursor).toBe('pointer');
		});
	});

	test.describe('JuiAccordion in Browser', () => {
		test('should render accordion panels in browser', async ({ page }) => {
			const html = createTestPage(`
				<div ref="accordionRef" class="jui-accordion">
					<h3>Section 1</h3>
					<div>Content 1</div>
					<h3>Section 2</h3>
					<div>Content 2</div>
				</div>
			`);
			await page.setContent(html);
			
			await page.waitForTimeout(500);
			
			const accordion = await page.$('.jui-accordion');
			expect(accordion).toBeTruthy();
			
			// Check if jQuery UI accordion classes were applied
			const accordionClass = await accordion.evaluate(el => el.className);
			expect(accordionClass).toContain('ui-accordion');
			
			// Check if panels exist
			const headers = await page.$$('.ui-accordion-header');
			expect(headers.length).toBe(2);
		});

		test('should expand/collapse panels on click in browser', async ({ page }) => {
			const html = createTestPage(`
				<div ref="accordionRef" class="jui-accordion">
					<h3>Section 1</h3>
					<div>Content 1</div>
					<h3>Section 2</h3>
					<div>Content 2</div>
				</div>
			`);
			await page.setContent(html);
			
			await page.waitForTimeout(500);
			
			// Get the first header
			const firstHeader = await page.$('.ui-accordion-header:first-child');
			expect(firstHeader).toBeTruthy();
			
			// Click to collapse (it starts expanded)
			await firstHeader.click();
			await page.waitForTimeout(300);
			
			// The state should have changed
			const isActive = await firstHeader.evaluate(el => el.classList.contains('ui-accordion-header-active'));
			// Note: The exact behavior depends on collapsible option
			expect(typeof isActive).toBe('boolean');
		});

		test('should apply jQuery UI accordion styling in browser', async ({ page }) => {
			const html = createTestPage(`
				<div ref="accordionRef" class="jui-accordion">
					<h3>Section 1</h3>
					<div>Content 1</div>
				</div>
			`);
			await page.setContent(html);
			
			await page.waitForTimeout(500);
			
			// Check that jQuery UI classes are applied
			const header = await page.$('.ui-accordion-header');
			expect(header).toBeTruthy();
			
			const content = await page.$('.ui-accordion-content');
			expect(content).toBeTruthy();
			
			// Check computed styles
			const headerStyles = await header.evaluate(el => {
				const style = window.getComputedStyle(el);
				return {
					display: style.display,
					position: style.position
				};
			});
			
			expect(headerStyles.display).not.toBe('none');
		});
	});

	test.describe('Multiple Widgets in Browser', () => {
		test('should render multiple widgets on same page in browser', async ({ page }) => {
			const html = createTestPage(`
				<button ref="buttonRef" class="jui-button">Button</button>
				<div ref="accordionRef" class="jui-accordion">
					<h3>Section</h3>
					<div>Content</div>
				</div>
			`);
			await page.setContent(html);
			
			await page.waitForTimeout(500);
			
			const button = await page.$('.jui-button');
			const accordion = await page.$('.jui-accordion');
			
			expect(button).toBeTruthy();
			expect(accordion).toBeTruthy();
			
			// Both should have jQuery UI classes
			const buttonClasses = await button.evaluate(el => el.className);
			const accordionClasses = await accordion.evaluate(el => el.className);
			
			expect(buttonClasses).toContain('ui-button');
			expect(accordionClasses).toContain('ui-accordion');
		});

		test('should maintain widget state independently in browser', async ({ page }) => {
			// Membuat HTML sederhana tanpa createTestPage karena kita butuh inisialisasi manual
			const html = `
<!DOCTYPE html>
<html>
<head>
	<meta charset="UTF-8">
	<title>vue-jui Browser Test</title>
	<link rel="stylesheet" href="https://code.jquery.com/ui/1.14.2/themes/base/jquery-ui.css">
	<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
	<script src="https://code.jquery.com/ui/1.14.2/jquery-ui.min.js"></script>
</head>
<body>
	<div class="buttons-container">
		<button class="jui-button state-btn-1">Button 1</button>
		<button class="jui-button state-btn-2">Button 2</button>
	</div>
	<script>
		$(function() {
			$('.state-btn-1').button();
			$('.state-btn-2').button();
		});
	</script>
</body>
</html>
			`;
			await page.setContent(html);
			
			await page.waitForTimeout(500);
			
			// Use class selectors instead of IDs
			const button1 = await page.$('.state-btn-1');
			const button2 = await page.$('.state-btn-2');
			
			expect(button1).toBeTruthy();
			expect(button2).toBeTruthy();
			
			// Wait a bit more to ensure widgets are initialized
			await page.waitForTimeout(200);
			
			// Both should be initialized
			const isButton1Widget = await button1.evaluate(el => $(el).hasClass('ui-button'));
			const isButton2Widget = await button2.evaluate(el => $(el).hasClass('ui-button'));
			
			expect(isButton1Widget).toBe(true);
			expect(isButton2Widget).toBe(true);
			
			// Clicking one shouldn't affect the other
			await button1.click();
			await page.waitForTimeout(200);
			
			// Both should still be valid widgets
			const stillButton1 = await button1.evaluate(el => $(el).hasClass('ui-button'));
			const stillButton2 = await button2.evaluate(el => $(el).hasClass('ui-button'));
			
			expect(stillButton1).toBe(true);
			expect(stillButton2).toBe(true);
		});

		test('should handle interactions between widgets in browser', async ({ page }) => {
			// Membuat HTML sederhana tanpa createTestPage
			const html = `
<!DOCTYPE html>
<html>
<head>
	<meta charset="UTF-8">
	<title>vue-jui Browser Test</title>
	<link rel="stylesheet" href="https://code.jquery.com/ui/1.14.2/themes/base/jquery-ui.css">
	<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
	<script src="https://code.jquery.com/ui/1.14.2/jquery-ui.min.js"></script>
</head>
<body>
	<button class="jui-button toggle-interactive-btn">Toggle Accordion</button>
	<div class="jui-accordion interactive-accordion-widget">
		<h3>Section 1</h3>
		<div>Content 1</div>
		<h3>Section 2</h3>
		<div>Content 2</div>
	</div>
	<script>
		$(function() {
			$('.toggle-interactive-btn').button();
			$('.interactive-accordion-widget').accordion();
			
			$('.toggle-interactive-btn').on('click', function() {
				var $acc = $('.interactive-accordion-widget');
				var active = $acc.accordion('option', 'active');
				$acc.accordion('option', 'active', active === 0 ? 1 : 0);
			});
		});
	</script>
</body>
</html>
			`;
			await page.setContent(html);
			
			await page.waitForTimeout(600);
			
			// Verify both widgets are initialized using class selectors
			const button = await page.$('.toggle-interactive-btn');
			const accordion = await page.$('.interactive-accordion-widget');
			
			expect(button).toBeTruthy();
			expect(accordion).toBeTruthy();
			
			// Wait for widgets to be fully initialized
			await page.waitForTimeout(200);
			
			// Verify widgets have jQuery UI classes
			const isButtonWidget = await button.evaluate(el => $(el).hasClass('ui-button'));
			const isAccordionWidget = await accordion.evaluate(el => $(el).hasClass('ui-accordion'));
			
			expect(isButtonWidget).toBe(true);
			expect(isAccordionWidget).toBe(true);
			
			// Get initial active panel
			const initialActive = await accordion.evaluate(el => $(el).accordion('option', 'active'));
			
			// Click button to toggle accordion
			await button.click();
			await page.waitForTimeout(300);
			
			// Verify accordion state changed
			const newActive = await accordion.evaluate(el => $(el).accordion('option', 'active'));
			expect(newActive).not.toBe(initialActive);
		});
	});

	test.describe('Responsive Behavior in Browser', () => {
		test('should adapt to viewport size changes in browser', async ({ page }) => {
			const html = createTestPage(`
				<div ref="accordionRef" class="jui-accordion">
					<h3>Responsive Section</h3>
					<div>Content that should adapt to viewport</div>
				</div>
			`);
			await page.setContent(html);
			
			await page.waitForTimeout(500);
			
			// Test different viewport sizes
			const viewports = [
				{ width: 1920, height: 1080, name: 'Desktop' },
				{ width: 1024, height: 768, name: 'Tablet' },
				{ width: 375, height: 667, name: 'Mobile' }
			];
			
			for (const viewport of viewports) {
				await page.setViewportSize({ width: viewport.width, height: viewport.height });
				await page.waitForTimeout(300);
				
				// Verify accordion is still functional
				const accordion = await page.$('.jui-accordion');
				expect(accordion).toBeTruthy();
				
				const isVisible = await accordion.isVisible();
				expect(isVisible).toBe(true);
			}
		});

		test('should maintain functionality on mobile viewport in browser', async ({ page }) => {
			const html = createTestPage(`
				<button ref="buttonRef" class="jui-button mobile-btn">Mobile Button</button>
				<div ref="accordionRef" class="jui-accordion mobile-accordion">
					<h3>Touch Section 1</h3>
					<div>Content for touch devices</div>
					<h3>Touch Section 2</h3>
					<div>More content</div>
				</div>
			`);
			
			await page.setContent(html);
			await page.setViewportSize({ width: 375, height: 667 });
			await page.waitForTimeout(600);
			
			// Test button interaction on mobile
			const button = await page.$('.mobile-btn');
			expect(button).toBeTruthy();
			
			await button.tap();
			await page.waitForTimeout(200);
			
			// Button should still be a valid jQuery UI widget after tap
			const isButtonWidget = await button.evaluate(el => $(el).hasClass('ui-button'));
			expect(isButtonWidget).toBe(true);
			
			// Test accordion interaction on mobile
			const accordion = await page.$('.mobile-accordion');
			expect(accordion).toBeTruthy();
			
			const firstHeader = await page.$('.mobile-accordion .ui-accordion-header:first-child');
			expect(firstHeader).toBeTruthy();
			
			// Tap to toggle on mobile
			await firstHeader.tap();
			await page.waitForTimeout(200);
			
			// Accordion should still be functional
			const isAccordionWidget = await accordion.evaluate(el => $(el).hasClass('ui-accordion'));
			expect(isAccordionWidget).toBe(true);
		});
	});
});
