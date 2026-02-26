<template>
  <AutoSelect
    :api="() => api"
    :base-model="baseModel"
    :model-value="modelValue"
    :label="label"
    :attributes="attributes ?? ['id', 'client_id','username']"
    :include="[
      {
        model: 'Client',
        as: 'client',
        attributes: ['id', 'name', 'company_name','client_code'],
      },
    ]"
    :where="
      where ??
      ((val) => {
        const terms = val.split(' ');
        return {
          $or: [
            { '$client.name$': { $like: `%${val}%` } },
            { id: `${val}` },
            { code_no: { $like: `%${val}%` } },
            ...(terms.length > 1
              ? [
                  {
                    $and: [
                      { code_no: { $like: `%${terms[0]}%` } },
                      {
                        '$client.name$': {
                          $like: `%${terms.slice(1).join(' ')}%`,
                        },
                      },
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
        <q-item-label caption>
          [{{ (opt as any).client_code }}] {{ (opt as any).client?.name }}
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
        <!-- <q-item-section avatar>
          <q-icon name="warning" color="red" />
        </q-item-section> -->
        <q-item-section>
          <!-- <q-item-label>{{ (opt as any).id }}</q-item-label> -->
          <q-item-label caption>
            [BCCSAG-{{ (opt as any).client_code }}] {{ (opt as any).client?.name }}
          </q-item-label>
          <!-- <q-item-label caption>{{ (opt as any).member.name }}</q-item-label> -->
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
    default: 'Staff',
  },
  label: {
    type: String,
    default: 'Staff',
  },
  valueFieldName: {
    type: String,
    default: 'id',
  },
  labelFieldName: {
    type: String,
    default: 'client.name',
  },
});

// const getMemberModelOptionFn = (val: string): ModelOptions => ({
//   attributes: [props.valueFieldName, props.labelFieldName, 'FatherName'],
//   where: {
//     [props.labelFieldName]: { $like: `%${val}%` },
//   },
// });
</script>
