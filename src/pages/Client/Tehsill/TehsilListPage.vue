<template>
    <q-page>
      <q-table
        title="Tehsil"
        :columns="columns"
        :rows="data"
        row-key="id"
        v-model:pagination="pagination"
        :loading="loading"
        @request="onRequest"
      >
        <template #top-right>
          <NoRecordActions :api="() => api" :actions="actions" base-model="Tehsil">
            <template #create="{ action, closeDialog }">
              <AddTehsilPage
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
              base-model="Tehsil"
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
  import { api } from 'boot/axios';
  import ACLComponent from 'src/components/ACLComponent.vue';
import AddTehsilPage from './AddTehsilPage.vue';
  
  interface Tehsil {
    id: number;
    city_id: number;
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
  } = useBackendDataTable<Tehsil>('Tehsil');
  
  fetchOptions.value = {
    attributes: ['id','name_hi','name_en','city_id'],include:[{'model':'City',as:'city',attributes:['id','name_hi','name_en']}],
  };
  
  onMounted(fetchData);
  
  const columns: QTableColumn[] = [
    { name:'name_hi', label:'Name (Hindi)', field:'name_hi' },
    { name:'name_en', label:'Name (English)', field:'name_en' },
    { name:'City', label:'City', field:(row)=>row?.city?.name_hi },
    { name:'actions', label:'Actions', field:'actions', align:'right' }
  ];
  </script>
  