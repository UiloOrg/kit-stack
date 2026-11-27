# UStack Stack

English | [简体中文](https://github.com/UiloOrg/kit-stack/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Flex layout that arranges children in one direction.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-stack](https://github.com/UiloOrg/kit-stack)
- Documentation：[uilo.dev/components/stack](https://uilo.dev/components/stack)

## Install

```bash
pnpm add @uilo/kit-stack
```

## Usage

```ts
import { UStack } from '@uilo/kit-stack';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UStack } from '@uilo/kit-stack';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">Horizontal stack</h3>
    <UStack direction="row" gap="md">
      <span>First</span>
      <span>Second</span>
    </UStack>
  </section>
</template>

<style scoped>
.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

### Horizontal stack

```vue
<script setup lang="ts">
import { UStack } from '@uilo/kit-stack';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">Horizontal stack</h3>
    <UStack direction="row" align="center" justify="space-between" wrap gap="sm">
      <span>First</span>
      <span>Second</span>
      <span>Third</span>
    </UStack>
  </section>
</template>

<style scoped>
.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## API

### Props

| Prop         | Type             | Default     | Description           |
| ------------ | ---------------- | ----------- | --------------------- |
| `direction?` | `StackDirection` | `'column'`  | Direction.            |
| `gap?`       | `StackGap`       | `'md'`      | Gap.                  |
| `align?`     | `StackAlign`     | `'stretch'` | Cross-axis alignment. |
| `justify?`   | `StackJustify`   | `'start'`   | Main-axis alignment.  |
| `wrap?`      | `boolean`        | `false`     | Whether to wrap.      |

### Slots

| Slot      | Payload | Description |
| --------- | ------- | ----------- |
| `default` | —       | Children.   |

### Type definitions

#### `StackDirection`

Stack direction.

```ts
'row' | 'column';
```

#### `StackGap`

Gap.

```ts
'none' | 'sm' | 'md' | 'lg';
```

#### `StackAlign`

Cross-axis alignment.

```ts
'start' | 'center' | 'end' | 'stretch';
```

#### `StackJustify`

Main-axis alignment.

```ts
'start' | 'center' | 'end' | 'between';
```
