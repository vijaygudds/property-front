<template>
  <q-input
    :model-value="modelValue"
    @update:model-value="updateModelValue"
    :label="label"
    :min="min"
    :max="max"
    :type="inputType"
    :rules="combinedRules"
    v-bind="$attrs"
    @keydown.up.prevent=""
    @keydown.down.prevent=""
    ref="inputRef"
  >
    <template
      v-for="(slotName, index) in Object.keys($slots)"
      :key="index"
      v-slot:[slotName]="scope"
    >
      <slot :name="slotName" v-bind="scope"></slot>
    </template>
    <template v-slot:prepend> ₹</template>
  </q-input>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
  modelValue: Number,
  label: String,
  min: Number,
  max: Number,
  takeDecimal: Boolean,
  inMultipleOf: Number,
  rules: {
    type: Array,
    default: () => [],
  },
});

const emits = defineEmits(['update:modelValue']);

const inputRef = ref<HTMLElement | null>(null);

const updateModelValue = (value: string) => {
  emits('update:modelValue', parseFloat(value));
};

const inputType = computed(() => (props.takeDecimal ? 'text' : 'number'));

const combinedRules = computed(() => {
  const rules = [...props.rules];
  if (props.inMultipleOf) {
    const inMultipleOfRule = (val) => {
      if (val === '' || val === null) return true;
      const number = props.takeDecimal ? parseFloat(val) : parseInt(val, 10);
      return (
        number % props.inMultipleOf === 0 ||
        `The value must be in multiples of ${props.inMultipleOf}`
      );
    };
    rules.push(inMultipleOfRule);
  }
  return rules;
});

const preventWheelChange = (event: MouseEvent) => {
  event.preventDefault();
};

onMounted(() => {
  const input = inputRef.value.$el.querySelector('input');
  if (input) {
    input.addEventListener('wheel', preventWheelChange, { passive: false });
  }
});

onBeforeUnmount(() => {
  const input = inputRef.value.$el.querySelector('input');
  if (input) {
    input.removeEventListener('wheel', preventWheelChange);
  }
});
</script>
