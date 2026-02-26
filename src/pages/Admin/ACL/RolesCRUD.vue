<template>
  <div>
    <q-form @submit.prevent="validateAndSubmit" class="q-gutter-md">
      <q-card-section>
        <h1 class="text-h6">Add Role</h1>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <div class="row">
          <div class="col-6">
            <q-input
              v-model="values.name"
              label="New Role"
              :error="!!errors.name"
              :error-message="errors.name ? errors.name.join('; ') : ''"
              :rules="[(val:string) => !!val || 'Please enter a role']"
            />
          </div>
          <div class="col-6">
            <q-btn :loading="isLoading" label="Add Role" type="submit" />
          </div>
        </div>
      </q-card-section>
    </q-form>
    <q-table
      :columns="columns"
      :rows="data"
      :loading="loading"
      :rows-per-page-options="[0]"
      @request="onRequest"
      @row-click="
        ($event, row, index) => $emit('rowClicked', $event, row, index)
      "
    >
      <template #body-cell-actions="props">
        <q-td key="action" :props="props">
          <SingleRecordActions
            :record="props.row"
            :actions="actions"
            base-model="QRoles"
            :api="() => api"
            @action-completed="fetchData"
          >
            <template #edit="{ action, closeDialog }">
              <edit-role-page
                :action="action"
                :record="props.row"
                :close-dialog="closeDialog"
                :fetch-function="fetchData"
                @action-completed="fetchData"
              ></edit-role-page>
            </template>
            <template #duplicate="{ action, closeDialog }">
              <duplicate-role-page
                :action="action"
                :record="props.row"
                :close-dialog="closeDialog"
                :fetch-function="fetchData"
                @action-completed="fetchData"
              ></duplicate-role-page>
            </template>
          </SingleRecordActions>
        </q-td>
      </template>
    </q-table>
  </div>
</template>
<script setup lang="ts">
import { useBackendForm } from 'src/composibles/use-backend-form';
import { useBackendDataTable } from 'src/composibles/use-backend-datatable';
import NoRecordActions from 'components/qnatk/components/NoRecordActions.vue';
import SingleRecordActions from 'components/qnatk/components/SingleRecordActions.vue';
import EditRolePage from './EditRolePage.vue';
import DuplicateRolePage from './DuplicateRolePage.vue';
import { onMounted } from 'vue';
import { api } from 'boot/axios';
import { QTableColumn } from 'quasar';

defineEmits(['rowClicked']);

const { values, validateAndSubmit, errors, isLoading, callbacks } =
  useBackendForm('qnatk/QRoles/create', {
    name: '',
  });

callbacks.onSuccess = () => {
  fetchData();
};

const {
  data,
  loading,
  pagination,
  onRequest,
  fetchOptions,
  fetchData,
  actions,
} = useBackendDataTable('QRoles');
pagination.value.rowsPerPage = undefined;
fetchOptions.value = {
  attributes: ['id', 'name', 'permissions'],
};

onMounted(() => {
  fetchData();
});
const columns: QTableColumn[] = [
  {
    name: 'Sno',
    label: 'S. No.',
    field: 's_no',
    // sortable: true,
  },
  {
    name: 'name',
    label: 'Name',
    field: 'name',
    align: 'left',
    sortable: true,
  },
  {
    name: 'actions',
    label: 'Actions',
    field: 'actions',
    sortable: false,
    align: 'right',
  },
];
</script>

<style scoped></style>
