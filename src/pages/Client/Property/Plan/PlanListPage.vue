<template>
  <q-page>
    <q-table
      title="Plan"
      :columns="columns"
      :rows="data"
      row-key="id"
      v-model:pagination="pagination"
      :loading="loading"
      @request="onRequest"
    >
      <template #top-right>
        <NoRecordActions :api="() => api" :actions="actions" base-model="Plan">
          <template #create="{ action, closeDialog }">
            <AddPlanPage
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
            base-model="Plan"
            :api="() => api"
            @action-completed="fetchData"
          >
            <!-- :custom-actions="customActions" -->
            <template #planDraw="{ action, closeDialog }">
            <edit-plan-image-draw-page
              :action="action"
              :record="props.row"
              :close-dialog="closeDialog"
              :fetch-function="fetchData"
            ></edit-plan-image-draw-page>
          </template>
            </SingleRecordActions>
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
import AddPlanPage from './AddPlanPage.vue';
import EditPlanImageDrawPage from './EditPlanImageDrawPage.vue';
import { api } from 'boot/axios';

// const customActions = {
//   planDraw: (action, record) => {
//     openPlanDrawPage(record.id);
//   },
// };


interface Plan {
  id: number;
  name_hi: string;
  name_en: string;
  total_plots: number;
  property: any;
}


const {
  fetchOptions,
  data,
  pagination,
  loading,
  fetchData,
  onRequest,
  actions
} = useBackendDataTable<Plan>('Plan');

fetchOptions.value = {
  attributes: [
    'id',
    'name_hi',
    'name_en',
    // 'total_plots',
    'plan_image_url'
  ],
  include: [
    {
      model: 'Property',
      as: 'property',
      attributes: ['property_name']
    }
  ]
};

onMounted(fetchData);

const openPlanDrawPage = (id: number) => {
  const url = `/client/edit-plan-image/${id}`; // Replace with your actual edit page URL
  window.open(url, '_blank');
};

const columns: QTableColumn[] = [
  {
    name: 'name_hi',
    label: 'Plan Name (Hindi)',
    field: 'name_hi'
  },
  {
    name: 'name_en',
    label: 'Plan Name (English)',
    field: 'name_en'
  },
  {
    name: 'property',
    label: 'Property',
    field: (row) => row?.property?.property_name
  },
//   {
//     name: 'total_plots',
//     label: 'Total Plots',
//     field: 'total_plots'
//   },
  {
    name: 'actions',
    label: 'Actions',
    field: 'actions',
    align: 'right'
  }
];

</script>