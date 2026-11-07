# UStack 堆叠布局

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

按方向排列子元素的弹性布局。

- 分类：布局
- 起始版本：0.1.0
- 文档：[stack](../../../docs/components/stack.md)

## 安装

```bash
pnpm add @uilo/kit-stack
```

按需引入样式：

```ts
import '@uilo/kit-stack/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UStack } from '@uilo/kit-stack';
</script>

<template>
  <UStack direction="row" gap="md">
    <span>第一项</span>
    <span>第二项</span>
  </UStack>
</template>
```

## API

### 属性

| 属性         | 类型             | 默认值      | 说明         |
| ------------ | ---------------- | ----------- | ------------ |
| `direction?` | `StackDirection` | `'column'`  | 排列方向。   |
| `gap?`       | `StackGap`       | `'md'`      | 间距。       |
| `align?`     | `StackAlign`     | `'stretch'` | 交叉轴对齐。 |
| `justify?`   | `StackJustify`   | `'start'`   | 主轴对齐。   |
| `wrap?`      | `boolean`        | `false`     | 是否换行。   |

### 插槽

| 插槽      | 说明     |
| --------- | -------- |
| `default` | 子元素。 |

## 示例

- `BasicDemo.vue`：基础用法
