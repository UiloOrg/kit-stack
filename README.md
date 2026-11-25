# UStack Stack

English | [简体中文](https://github.com/UiloOrg/kit-stack/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Flex layout that arranges children in one direction.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-stack](https://github.com/UiloOrg/kit-stack)

## Install

```bash
pnpm add @uilo/kit-stack
```

## Usage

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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Horizontal stack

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

堆叠方向。

```ts
'row' | 'column';
```

#### `StackGap`

间距。

```ts
'none' | 'sm' | 'md' | 'lg';
```

#### `StackAlign`

交叉轴对齐。

```ts
'start' | 'center' | 'end' | 'stretch';
```

#### `StackJustify`

主轴对齐。

```ts
'start' | 'center' | 'end' | 'between';
```
