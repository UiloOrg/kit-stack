# UStack Stack

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Flex layout that arranges children in one direction.

- Category：Layout
- Since：0.1.0
- Docs：[stack](../../../docs/en/components/stack.md)

## Install

```bash
pnpm add @uilo/kit-stack
```

Import styles：

```ts
import '@uilo/kit-stack/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UStack } from '@uilo/kit-stack';
</script>

<template>
  <UStack direction="row" gap="md">
    <span>First</span>
    <span>Second</span>
  </UStack>
</template>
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

| Slot      | Description |
| --------- | ----------- |
| `default` | Children.   |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
