<script setup lang="ts">
import { UStack } from '@uilo/kit-stack';
</script>

<template>
  <section class="demo-item">
    <h3 class="demo-item__title">横向堆叠</h3>
    <UStack direction="row" align="center" justify="between" wrap gap="sm">
      <span>第一项</span>
      <span>第二项</span>
      <span>第三项</span>
    </UStack>
  </section>

  <section class="demo-item">
    <h3 class="demo-item__title">数字间距与基线与分布</h3>
    <UStack direction="row" :gap="24" align="baseline" justify="evenly">
      <span class="stack-chip">短文本</span>
      <span class="stack-chip stack-chip--tall">高文本</span>
      <span class="stack-chip">中文本</span>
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

.stack-chip {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  color: var(--uilo-color-brand-700);
  background: var(--uilo-color-brand-100);
  border-radius: var(--uilo-radius-md);
}

.stack-chip--tall {
  padding-block: var(--uilo-space-4);
}
</style>
