<template>
  <q-select
    v-model="selectedFY"
    :options="fyOptions"
    :label="label"
    option-label="label"
    option-value="value"
    emit-value
    map-options
    @update:model-value="onFYChange"
  >
    <template #selected> FY {{ selectedFYLabel }} </template>
  </q-select>
</template>

<script setup lang="ts">
import { ref, computed, watch, defineProps, defineEmits } from 'vue';

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ from: null, to: null }),
  },
  label: {
    type: String,
    default: 'Financial Year',
  },
  yearRange: {
    type: Number,
    default: 16, // 👈 default 10 years
  },
});

const emit = defineEmits(['update:modelValue']);

const today = new Date();
const currentFY =
  today.getMonth() + 1 >= 4 ? today.getFullYear() : today.getFullYear() - 1;

// 🧠 Generate FY options dynamically based on yearRange prop
const fyOptions = ref(
  Array.from({ length: props.yearRange }, (_, i) => {
    const startYear = currentFY - i;
    const endYear = startYear + 1;
    return {
      label: `${String(startYear).slice(2)}-${String(endYear).slice(2)}`,
      value: { from: `${startYear}-04-01`, to: `${endYear}-03-31` },
    };
  })
);

const selectedFY = ref(props.modelValue);

const selectedFYLabel = computed(() => {
  if (!selectedFY.value?.from) return '';
  const fromYear = selectedFY.value.from.slice(2, 4);
  const toYear = selectedFY.value.to.slice(2, 4);
  return `${fromYear}-${toYear}`;
});

watch(
  () => props.modelValue,
  (val) => {
    selectedFY.value = val;
  }
);

function onFYChange(val: { from: string; to: string }) {
  emit('update:modelValue', val);
}
</script>
