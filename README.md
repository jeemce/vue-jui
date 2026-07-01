# vue-jui

Vue 3 Single-File Components wrapper for jQuery UI widgets.

## Installation

```bash
npm install vue-jui
# or
yarn add vue-jui
```

## Requirements

- Vue 3.x
- jQuery 1.12+ / 2.x / 3.x
- jQuery UI 1.12+

## Usage

### Global Registration

```javascript
import { createApp } from 'vue';
import { createVueJui } from 'vue-jui';

const app = createApp(App);

const vueJui = createVueJui({
	// Global options
});

app.use(vueJui);
app.mount('#app');
```

### Individual Import

```vue
<template>
	<JuiAccordion :active="0" @activate="onActivate">
		<h3>Section 1</h3>
		<div>Content 1</div>
		<h3>Section 2</h3>
		<div>Content 2</div>
	</JuiAccordion>
</template>

<script setup>
import { JuiAccordion } from 'vue-jui';

const onActivate = (event, ui) => {
	console.log('Activated:', ui);
};
</script>
```

## Available Widgets

| Widget | Component | Plugin Config |
|--------|-----------|---------------|
| Accordion | `JuiAccordion` | `accordion_default.json` |
| Autocomplete | `JuiAutocomplete` | `autocomplete_default.json` |
| Button | `JuiButton` | `button_default.json` |
| Datepicker | `JuiDatepicker` | `datepicker_default.json` |
| Dialog | `JuiDialog` | `dialog_default.json` |
| Menu | `JuiMenu` | `menu_default.json` |
| Progressbar | `JuiProgressbar` | `progressbar_default.json` |
| Selectmenu | `JuiSelectmenu` | `selectmenu_default.json` |
| Slider | `JuiSlider` | `slider_default.json` |
| Spinner | `JuiSpinner` | `spinner_default.json` |
| Tabs | `JuiTabs` | `tabs_default.json` |
| Tooltip | `JuiTooltip` | `tooltip_default.json` |

## Configuration

### Using JSON Plugin Config

Each widget can load default options from a JSON file:

```vue
<template>
	<JuiAccordion :plugin-config-path="'./plugins/accordion_default.json'" />
</template>
```

### Plugin JSON Structure

```json
{
	"widgetName": "accordion",
	"version": "1.12.1",
	"description": "Default configuration for jQuery UI Accordion widget",
	"options": {
		"active": 0,
		"animate": 200,
		"collapsible": false
	},
	"events": ["activate", "beforeActivate", "create"],
	"methods": ["destroy", "disable", "enable", "option", "refresh", "widget"]
}
```

## Component Props

All components support these common props:

- `options` (Object): Widget-specific options
- `disabled` (Boolean): Disable the widget
- `events` (Object): Event handlers mapping
- `pluginConfigPath` (String): Path to JSON config file
- `autoDestroy` (Boolean): Auto destroy on unmount (default: true)

## Events

All components emit Vue events corresponding to jQuery UI widget events:

```vue
<template>
	<JuiAccordion
		@activate="onActivate"
		@before-activate="onBeforeActivate"
		@create="onCreate"
	/>
</template>
```

## Exposed Methods

Components expose methods via template refs:

```vue
<template>
	<JuiAccordion ref="accordionRef" />
	<button @click="refreshAccordion">Refresh</button>
</template>

<script setup>
import { ref } from 'vue';

const accordionRef = ref(null);

const refreshAccordion = () => {
	accordionRef.value?.refresh();
};
</script>
```

## TypeScript Support

TypeScript definitions are included for all components and utilities.

## License

MIT

## Contributing

Contributions are welcome! Please read our contributing guide for details.

## Changelog

See CHANGELOG.md for version history.
