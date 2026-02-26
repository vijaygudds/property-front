<template>
  <AutoSelect
    :api="() => api"
    :base-model="baseModel"
    :model-value="modelValue"
    :label="label"
    :attributes="attributes ?? ['id', 'state_id','name_hi','name_en']"
    :include="[
      {
        model: 'State',
        as: 'stateData',
        attributes: ['id', 'name_hi', 'name_en','code'],
      },
    ]"
    :where="
  where ??
  ((val) => {
    const terms = val.trim().split(' ');
    return {
      $or: [
        { name_hi: { $like: `%${val}%` } },
        { name_en: { $like: `%${val}%` } },
        { '$stateData.name_hi$': { $like: `%${val}%` } },
        { '$stateData.name_en$': { $like: `%${val}%` } },
        { '$stateData.code$': { $like: `%${val}%` } },
        { id: `${val}` },
        ...(terms.length > 1
          ? [
              {
                $and: [
                  { name_hi: { $like: `%${terms[0]}%` } },
                  { '$stateData.name_hi$': { $like: `%${terms[1]}%` } },
                ],
              },
              {
                $and: [
                  { name_en: { $like: `%${terms[0]}%` } },
                  { '$stateData.name_en$': { $like: `%${terms[1]}%` } },
                ],
              },
            ]
          : []),
      ],
    };
  })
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
    <!-- ((val) => ({
        $or: [
          { '$member.name$': { $like: `%${val}%` } },
          { id: `${val}` },
          {
            code_no: { $like: `%${val.split(' ')[0]}%` },
            '$member.name$': { $like: `%${val.split(' ')[1]}%` },
          },
        ],
      })) -->
    <template
      v-for="(slotName, index) in Object.keys($slots)"
      :key="index"
      #[slotName]="slotProps"
    >
      <slot :name="slotName" v-bind="slotProps"></slot>
    </template>
    <template v-slot:selected-item="{ opt }">
      <!-- <q-item v-bind="itemProps"> -->
      <q-item-section avatar>
        <q-icon name="warning" color="red" />
      </q-item-section>
      <q-item-section>
        <q-item-label>{{ (opt as any).id }}</q-item-label>
    <q-item-label>
      {{ (opt as any).name_hi }} : {{ (opt as any).name_en }}
    </q-item-label>
    <q-item-label caption>
      {{ (opt as any).stateData?.name_hi }} [{{ (opt as any).stateData?.code }}]
    </q-item-label>
      </q-item-section>
      <!-- </q-item> -->
    </template> 
    <template v-slot:no-option>
      <q-item>
        <q-item-section class="text-italic text-grey">
          No Account Found
        </q-item-section>
      </q-item>
    </template>
    <template v-slot:option="{ itemProps, opt }">
  <q-item v-bind="itemProps">
    <q-item-section>
      <q-item-label>
        {{ (opt as any).name_hi }} : {{ (opt as any).name_en }}
      </q-item-label>
      <q-item-label caption>
        {{ (opt as any).stateData?.name_hi }} [{{ (opt as any).stateData?.code }}]
      </q-item-label>
    </q-item-section>
  </q-item>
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
    default: 'City',
  },
  label: {
    type: String,
    default: 'City',
  },
  valueFieldName: {
    type: String,
    default: 'id',
  },
  labelFieldName: {
    type: String,
    default: 'name_hi',
  },
});

// const getMemberModelOptionFn = (val: string): ModelOptions => ({
//   attributes: [props.valueFieldName, props.labelFieldName, 'FatherName'],
//   where: {
//     [props.labelFieldName]: { $like: `%${val}%` },
//   },
// });
</script>
