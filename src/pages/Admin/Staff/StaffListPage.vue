<template>
  <q-page>
    <q-table
      title="Staff"
      :columns="columns"
      :rows="data"
      row-key="id"
      v-model:pagination="pagination"
      :loading="loading"
      @request="onRequest"
    >
      <template #top-right>
        <!-- <filter-menu
          v-model:fetch-data-function="fetchData"
          v-model:fetch-options="fetchOptions"
          v-model:filter-options="filterOptions"
          v-show="!loading"
        /> -->
        <NoRecordActions :api="() => api" :actions="actions" base-model="Staff">
          <template #create="{ action, closeDialog }">
            <add-staff-page
              :action="action"
              :close-dialog="closeDialog"
              @action-completed="fetchData"
            />
          </template>
        </NoRecordActions>
        <q-btn color="primary" icon="download" @click="downloadData" />
        <ACLComponent />
      </template>
      <template #body-cell-branch="props">
        <q-td key="branch" :props="props">
          {{ props.row?.branch?.name }} ({{ props.row?.branch?.id }})
        </q-td>
      </template>

      <template #body-cell-actions="props">
        <q-td key="action" :props="props">
          <SingleRecordActions
            :record="props.row"
            :actions="actions"
            base-model="Staff"
            :api="() => api"
            @action-completed="fetchData"
          >
            <template #edit="{ action, closeDialog }">
              <edit-staff-page
                :action="action"
                :record="props.row"
                :close-dialog="closeDialog"
                :fetch-function="fetchData"
              ></edit-staff-page>
            </template>
          </SingleRecordActions>
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>

<script setup lang="ts">
import { QInput, QTableColumn, QToggle } from 'quasar';
import { useBackendDataTable } from 'src/composibles/use-backend-datatable';
import { onMounted } from 'vue';
import NoRecordActions from 'components/qnatk/components/NoRecordActions.vue';
import SingleRecordActions from 'components/qnatk/components/SingleRecordActions.vue';
import AddStaffPage from 'pages/Admin/Staff/AddStaffPage.vue';
import EditStaffPage from './EditStaffPage.vue';
import { api } from 'boot/axios';
// import FilterMenu from 'components/qnatk/components/FilterMenu.vue';
import ACLComponent from 'src/components/ACLComponent.vue';
import DateInput from 'src/components/form-inputs/DateInput.vue';

interface Staff {
  id: number;
  name: string;
  username: string;
  password: string;
  is_active: boolean;
  AccessLevel: string;
  branch: {
    id: number;
    name: string;
  };
}

const {
  fetchOptions,
  data,
  pagination,
  loading,
  fetchData,
  onRequest,
  actions,
  downloadData,
  callBacks,
} = useBackendDataTable<Staff>('Staff');

fetchOptions.value = {
  attributes: [
    'id',
    'name',
    'username',
    'password',
    'role',
    'is_active',
    // 'AccessLevel',
    'q_role_id',
    // 'permitted_branches',
  ],
  // where: { is_active: true },
  include: [
    // {
    //   model: 'Branch',
    //   as: 'branch',
    //   attributes: ['id', 'name'],
    // },
    {
      model: 'QRoles',
      as: 'qRole',
      attributes: ['id', 'name'],
    },
  ],
};

onMounted(() => {
  fetchData();
});

// const filterOptions: FilterOption[] = [
//   {
//     field: 'created_at',
//     component: DateInput,
//     type: 'date',
//     visible: true,
//     props: {
//       label: 'Created At',
//     },
//     operators: ['$eq', '$between'],
//     where: {
//       created_at: { $$op$$: '$$value$$' },
//     },
//   },
//   {
//     field: 'is_active',
//     component: QToggle,
//     type: 'boolean',
//     visible: true,
//     props: {
//       label: 'Active Status',
//       value: true,
//       trueValue: true,
//       leftLabel: false,
//       rightLabel: true,
//     },
//     operators: ['$eq'],
//     where: {
//       is_active: { $$op$$: '$$value$$' },
//     },
//   },
//   {
//     field: 'name',
//     component: QInput,
//     type: 'string',
//     visible: true,
//     props: {
//       label: 'Name/Username',
//     },
//     operators: ['$eq', '$contains', '$startsWith', '$endsWith'],
//     currentOperator: '$contains',
//     where: {
//       $or: {
//         name: { $$op$$: '$$value$$' },
//         username: { $$op$$: '$$value$$' },
//       },
//     },
//   },
//   {
//     includePath: 'role', // Path of include
//     field: 'role',
//     label: 'Role',
//     component: QInput,
//     type: 'text',
//     props: {
//       label: 'Role',
//     },
//     currentOperator: '$eq',
//     operators: ['$eq', '$contains', '$startsWith', '$endsWith'],
//     include: {
//       model: 'QRoles',
//       as: 'qRole',
//       attributes: ['id', 'name'],
//       where: {
//         name: { $$op$$: '$$value$$' },
//       },
//     },
//     visible: false,
//   },
// ];

// callBacks.downloadRowIterator = (row: Staff) => {
//   return {
//     id: row.id,
//     name: row.name,
//     branch: row.branch?.name,
//     username: row.username,
//     password: row.password,
//     is_active: row.is_active,
//     AccessLevel: row.AccessLevel,
//   } as unknown as Staff;
// };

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
    name: 'branch',
    label: 'Branch',
    field: (row) => row?.branch?.name,
    sortable: false,
  },
  {
    name: 'username',
    label: 'Username',
    field: 'username',
    sortable: false,
  },
  {
    name: 'is_active',
    label: 'Active Status',
    field: 'is_active',
    sortable: false,
  },
  {
    name: 'role',
    label: 'Role',
    field: (row) => row?.qRole?.name,
    sortable: false,
  },
  // {
  //   name: 'permitted_branches',
  //   label: 'Permitted Branches',
  //   field: (row) =>
  //     row.permitted_branches?.map((branch) => branch?.name).join(', '),
  //   sortable: false,
  // },
  {
    name: 'actions',
    label: 'Actions',
    field: 'actions',
    sortable: false,
    align: 'right',
  },
];
</script>
