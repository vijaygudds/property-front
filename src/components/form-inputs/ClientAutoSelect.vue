<template>
  <AutoSelect
    :api="() => api"
    :base-model="baseModel"
    :model-value="modelValue"
    :label="label"
    :attributes="attributes ?? ['id', 'company_name','client_code']"
    :where="
      where ??
      ((val) => ({
        $or: {
          name: { $like: `%${val}%` },
        },
      }))
    "
    :get-model-options-fn="getModelOptionsFn"
    :get-fetch-initial-value-options-fn="getFetchInitialValueOptionsFn"
    :value-field-name="valueFieldName"
    :label-field-name="labelFieldName"
    :placeholder="placeholder"
    :error="error"
    :error-message="errorMessage"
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
    <template v-slot:option="{ itemProps, opt }">
      <q-item v-bind="itemProps">
        <q-item-section avatar>
          <q-icon name="warning" color="red" />
        </q-item-section>
        <q-item-section>
          <q-item-label>{{ (opt as any).id }}</q-item-label>
          <q-item-label caption>
            {{ (opt as any).company_name }}
          </q-item-label>
          <q-item-label caption>({{ (opt as any).client_code }})</q-item-label>
        </q-item-section>
      </q-item>
    </template>
  </AutoSelect>
</template>

<script setup lang="ts">
import AutoSelect from 'components/qnatk/components/AutoSelect.vue';
import { api } from 'boot/axios';
import { autoCompletePropTypes } from 'components/qnatk/QnatkListDTO';

defineProps({
  ...autoCompletePropTypes,
  baseModel: {
    type: String,
    default: 'Client',
  },
  label: {
    type: String,
    default: 'Client',
  },
  valueFieldName: {
    type: String,
    default: 'id',
  },
  labelFieldName: {
    type: String,
    default: 'company_name',
  },
});

// const getMemberModelOptionFn = (val: string): ModelOptions => ({
//   attributes: [props.valueFieldName, props.labelFieldName, 'FatherName'],
//   where: {
//     [props.labelFieldName]: { $like: `%${val}%` },
//   },
// });
</script>
