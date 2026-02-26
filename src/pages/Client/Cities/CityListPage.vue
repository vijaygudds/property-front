<template>
    <q-page>
      <q-table
        title="City"
        :columns="columns"
        :rows="data"
        row-key="id"
        v-model:pagination="pagination"
        :loading="loading"
        @request="onRequest"
      >
        <template #top-right>
          <NoRecordActions :api="() => api" :actions="actions" base-model="City">
            <template #create="{ action, closeDialog }">
              <AddCityPage
                :action="action"
                :close-dialog="closeDialog"
                @action-completed="fetchData"
              />
            </template>
          </NoRecordActions>
          <ACLComponent />
        </template>
  
        <template #body-cell-actions="props">
          <q-td :props="props">
            <SingleRecordActions
              :record="props.row"
              :actions="actions"
              base-model="City"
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
  import AddCityPage from './AddCityPage.vue';
  import { api } from 'boot/axios';
  import ACLComponent from 'src/components/ACLComponent.vue';
  
  interface City {
    id: number;
    state_id: number;
    name_hi: string;
    name_en: string;
  }
  
  const {
    fetchOptions,
    data,
    pagination,
    loading,
    fetchData,
    onRequest,
    actions
  } = useBackendDataTable<City>('City');
  
  fetchOptions.value = {
    attributes: ['id','name_hi','name_en','state_id'],include:[{'model':'State',as:'stateData',attributes:['id','name_hi','name_en']}],
  };
  
  onMounted(fetchData);
  
  const columns: QTableColumn[] = [
    { name:'name_hi', label:'Name (Hindi)', field:'name_hi' },
    { name:'name_en', label:'Name (English)', field:'name_en' },
    { name:'state', label:'State', field:(row)=>row?.stateData?.name_hi },
    { name:'actions', label:'Actions', field:'actions', align:'right' }
  ];
  </script>
  