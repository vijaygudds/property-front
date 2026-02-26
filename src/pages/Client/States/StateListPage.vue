<template>
    <q-page>
      <q-table
        title="States"
        :columns="columns"
        :rows="data"
        row-key="id"
        v-model:pagination="pagination"
        :loading="loading"
        @request="onRequest"
      >
        <template #top-right>
          <NoRecordActions :api="() => api" :actions="actions" base-model="State">
            <template #create="{ action, closeDialog }">
              <AddStatePage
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
              base-model="State"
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
  import AddStatePage from './AddStatePage.vue';
  import { api } from 'boot/axios';
  import ACLComponent from 'src/components/ACLComponent.vue';
  
  interface State {
    id: number;
    name_hi: string;
    name_en: string;
    code: string;
    is_active: boolean;
  }
  
  const {
    fetchOptions,
    data,
    pagination,
    loading,
    fetchData,
    onRequest,
    actions
  } = useBackendDataTable<State>('State');
  
  fetchOptions.value = {
    attributes: ['id','name_hi','name_en','code','is_active']
  };
  
  onMounted(fetchData);
  
  const columns: QTableColumn[] = [
    { name:'name_hi', label:'Name (Hindi)', field:'name_hi' },
    { name:'name_en', label:'Name (English)', field:'name_en' },
    { name:'code', label:'Code', field:'code' },
    { name:'is_active', label:'Active', field:'is_active' },
    { name:'actions', label:'Actions', field:'actions', align:'right' }
  ];
  </script>
  