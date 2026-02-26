<template>
  <AutoSelect
    :api="() => api"
    :base-model="props.baseModel"
    :model-value="props.modelValue"
    :label="props.label"
    :get-model-options-fn="props.getModelOptionsFn"
    :get-fetch-initial-value-options-fn="props.getFetchInitialValueOptionsFn"
    :value-field-name="props.valueFieldName"
    :label-field-name="props.labelFieldName"
    :placeholder="props.placeholder"
    :error="props.error"
    :error-message="props.errorMessage"
    :where="props.where ?? undefined"
    v-bind="$attrs"
  >
    <!-- Providing slots from the parent component -->
    <template
      v-for="(slotName, index) in Object.keys($slots)"
      :key="index"
      #[slotName]="slotProps"
    >
      <slot :name="slotName" v-bind="slotProps"></slot>
    </template>
  </AutoSelect>
</template>

<script setup lang="ts">
import AutoSelect from 'components/qnatk/components/AutoSelect.vue';
import { api } from 'boot/axios';
import { autoCompletePropTypes } from 'components/qnatk/QnatkListDTO';

const props = defineProps({
  ...autoCompletePropTypes,
  baseModel: {
    type: String,
    default: 'QRoles',
  },
  label: {
    type: String,
    default: 'QRoles',
  },
  valueFieldName: {
    type: String,
    default: 'id',
  },
  labelFieldName: {
    type: String,
    default: 'name',
  },
});
</script>
