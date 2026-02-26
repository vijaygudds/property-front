<template>
  <q-select
    :label="props.label"
    :model-value="props.modelValue"
    v-bind="$attrs"
    :options="options"
    :error="props.error"
    :error-message="props.errorMessage"
    :placeholder="props.placeholder"
  >
  </q-select>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  modelValue: String,
  label: {
    type: String,
    default: 'Relation',
  },
  error: Boolean,
  errorMessage: String,
  placeholder: String,
});

const options = ref([
  'Father',
  'Mother',
  'Husband',
  'Wife',
  'Brother',
  'Sister',
  'Son',
  'Daughter',
  'Other',
]);
</script>

<style scoped></style>
