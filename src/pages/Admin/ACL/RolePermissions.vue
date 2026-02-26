<template>
  <div class="q-gutter-md">
    <q-card-section>
      <h1 class="text-h6">Manage Permissions for {{ roleSelected.name }}</h1>
    </q-card-section>
    <q-separator />
    <q-card-section>
      <q-btn label="Update EntityActions" @click.prevent="updateEntities" />
    </q-card-section>
    <q-card-section v-if="roleSelected.id">
      <q-input
        filled
        v-model="filter"
        placeholder="Search..."
        class="q-mb-md"
      />
      <q-table
        :rows="filteredData"
        :columns="permissionColumns"
        :loading="loading"
        v-model:pagination="pagination"
        @request="onRequest"
      >
        <template #body-cell-permissions="props">
          <q-td key="acl" :props="props">
            <q-checkbox
              :model-value="isPermissionGranted(props.row)"
              @update:model-value="updatePermission($event, props.row)"
            >
            </q-checkbox>
          </q-td>
        </template>
      </q-table>
    </q-card-section>
  </div>
</template>

<script setup lang="ts">
import { useBackendDataTable } from 'src/composibles/use-backend-datatable';
import { onMounted, watch } from 'vue';
import { QTableColumn } from 'quasar';
import { useBackendForm } from 'src/composibles/use-backend-form';
import { ref, computed } from 'vue';

const props = defineProps({
  roleSelected: {
    type: Object as () => { id: number; name: string },
    default: () => ({ id: 0, name: '' }),
  },
});

const filter = ref('');

const { data, fetchData, fetchOptions, loading, pagination, onRequest } =
  useBackendDataTable('QEntityActions');

pagination.value.sortBy = 'BaseModel';
pagination.value.rowsPerPage = 1000;

const filteredData = computed(() => {
  if (!filter.value) return data.value;
  return data.value.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(filter.value.toLowerCase())
    )
  );
});

const { values, validateAndSubmit, updateUrl } = useBackendForm(
  'qnatk/QEntityActions/ActionExecute/togglePermission',
  {
    id: 0,
    role_id: props.roleSelected.id,
    toChangeValue: 0,
  }
);

const setFetchOptions = () => {
  fetchOptions.value = {
    attributes: ['id', 'BaseModel', 'Action'],
    include: [
      {
        model: 'QRolePermissions',
        attributes: ['id', 'status'],
        where: {
          role_id: props.roleSelected.id,
          entity_action_id: data.value.map((row) => row.id),
        },
        required: false,
      },
    ],
    raw: true,
    nest: true,
    distinct: true,
  };
};

watch(
  () => props.roleSelected,
  () => {
    setFetchOptions();
    fetchData();
  }
);

onMounted(() => {
  setFetchOptions();
  fetchData();
});

const isPermissionGranted = (row) => {
  return (
    row.permissions &&
    row.permissions.status != null &&
    row.permissions.status != 0
  );
};

const updatePermission = async (value, row) => {
  try {
    updateUrl('qnatk/QEntityActions/ActionExecute/togglePermission');
    console.log('value', value, row);
    row.permissions.status = value ? 1 : null;
    values.value.id = row.id;
    values.value.toChangeValue = value ? 1 : 0;
    values.value.role_id = props.roleSelected.id;
    await validateAndSubmit();
  } catch (error) {
    console.error('Error updating permission:', error);
  }
};

const updateEntities = async () => {
  try {
    updateUrl('qnatk/QEntityActions/ActionExecute/updateActions');
    await validateAndSubmit();
  } catch (error) {
    console.error('Error updating entities:', error);
  }
};

const permissionColumns: QTableColumn[] = [
  // {
  //   name: 'id',
  //   label: 'ID',
  //   field: 'id',
  //   align: 'left',
  //   sortable: true,
  // },
  {
    name: 'BaseModel',
    label: 'Model',
    field: 'BaseModel',
    align: 'left',
    sortable: true,
  },
  {
    name: 'Action',
    label: 'Action',
    field: 'Action',
    align: 'left',
    sortable: true,
  },
  {
    name: 'permissions',
    label: 'Permissions',
    field: 'permissions',
    align: 'left',
    sortable: true,
  },
];
</script>

<style scoped></style>
