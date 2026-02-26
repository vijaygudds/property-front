<template>
  <AutoSelect
    :api="() => api"
    :base-model="baseModel"
    :model-value="modelValue"
    :label="label"
    :attributes="attributes ?? ['id', 'property_name','property_code','state_id','city_id','tehsil_id','village_id']"
    :include="[
      {
        model: 'Tehsil',
        as: 'tehsilData',
        attributes: ['id', 'name_hi', 'name_en'],
      },
    ]"
    :where="
  where ??
  ((val) => {
    const terms = val.trim().split(' ');
    return {
      $or: [
        { property_code: { $like: `%${val}%` } },
        { property_name: { $like: `%${val}%` } },
        { '$tehsilData.name_hi$': { $like: `%${val}%` } },
        { '$tehsilData.name_en$': { $like: `%${val}%` } },
        { id: `${val}` },
        ...(terms.length > 1
          ? [
              {
                $and: [
                  { property_code: { $like: `%${terms[0]}%` } },
                  { '$tehsilData.name_hi$': { $like: `%${terms[1]}%` } },
                ],
              },
              {
                $and: [
                  { property_name: { $like: `%${terms[0]}%` } },
                  { '$tehsilData.name_en$': { $like: `%${terms[1]}%` } },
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
      {{ (opt as any).property_name }} : {{ (opt as any).property_code }}
    </q-item-label>
    <q-item-label caption>
      {{ (opt as any).tehsilData?.name_hi }} [{{ (opt as any).tehsilData?.name_en }}]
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
        {{ (opt as any).property_name }} : {{ (opt as any).property_code }}
      </q-item-label>
      <q-item-label caption>
        {{ (opt as any).tehsilData?.name_hi }} [{{ (opt as any).tehsilData?.name_en }}]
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
    default: 'Property',
  },
  label: {
    type: String,
    default: 'Property',
  },
  valueFieldName: {
    type: String,
    default: 'id',
  },
  labelFieldName: {
    type: String,
    default: 'property_name',
  },
});

// const getMemberModelOptionFn = (val: string): ModelOptions => ({
//   attributes: [props.valueFieldName, props.labelFieldName, 'FatherName'],
//   where: {
//     [props.labelFieldName]: { $like: `%${val}%` },
//   },
// });
</script>
