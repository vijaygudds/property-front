<template>
  <q-page>
    <q-table
      title="Property"
      :columns="columns"
      :rows="data"
      row-key="id"
      v-model:pagination="pagination"
      :loading="loading"
      @request="onRequest"
    >
      <template #top-right>
        <NoRecordActions :api="() => api" :actions="actions" base-model="Property">
          <template #create="{ action, closeDialog }">
            <AddPropertyPage
              :action="action"
              :close-dialog="closeDialog"
              @action-completed="fetchData"
            />
          </template>
        </NoRecordActions>
      </template>

      <template #body-cell-actions="props">
        <q-td :props="props">
          <SingleRecordActions
            :record="props.row"
            :actions="actions"
            base-model="Property"
            :api="() => api"
            @action-completed="fetchData"
          />
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>

<script setup lang="ts">

import { QTableColumn } from 'quasar';
import { useBackendDataTable } from 'src/composibles/use-backend-datatable';
import { onMounted } from 'vue';
import NoRecordActions from 'components/qnatk/components/NoRecordActions.vue';
import SingleRecordActions from 'components/qnatk/components/SingleRecordActions.vue';
import AddPropertyPage from './AddPropertyPage.vue';
import { api } from 'boot/axios';

interface Property {
  id: number;
  property_name: string;
  property_code: string;
  property_type: string;
  status: string;
  stateData: any;
  cityData: any;
}

const {
  fetchOptions,
  data,
  pagination,
  loading,
  fetchData,
  onRequest,
  actions
} = useBackendDataTable<Property>('Property');

fetchOptions.value = {
  attributes: [
    'id',
    'property_name',
    'property_code',
    'property_type',
    'status'
  ],
  include: [
    { model: 'State', as: 'stateData', attributes: ['name_hi'] },
    { model: 'City', as: 'cityData', attributes: ['name_hi'] }
  ]
};

onMounted(fetchData);

const columns: QTableColumn[] = [
  { name: 'property_name', label: 'Property Name', field: 'property_name' },
  { name: 'property_code', label: 'Code', field: 'property_code' },
  { name: 'property_type', label: 'Type', field: 'property_type' },
  { name: 'state', label: 'State', field: row => row?.stateData?.name_hi },
  { name: 'city', label: 'City', field: row => row?.cityData?.name_hi },
  { name: 'status', label: 'Status', field: 'status' },
  { name: 'actions', label: 'Actions', field: 'actions', align: 'right' }
];

</script>