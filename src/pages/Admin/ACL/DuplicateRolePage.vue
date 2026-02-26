<template>
  <q-card>
    <q-form class="q-gutter-md" @submit.prevent="validateAndSubmit">
      <q-card-section>
        <div class="text-h6">{{ action.ui.title }}</div>
        <div>{{ action.ui.message }}</div>
      </q-card-section>
      <q-card-section>
        <q-input
          label="Role Name"
          v-model="values.name"
          :error="!!errors.name"
          :error-message="errors.name ? errors.name.join('; ') : ''"
          :rules="[(val) => !!val || 'Role Name is required']"
          hint="Please provide unique Role Name To Duplicate existing Role with Permission"
        />
      </q-card-section>
      <q-card-actions align="right">
        <q-btn
          flat
          label="Cancel"
          color="primary"
          @click="closeDialog(action.name, false)"
        />
        <q-btn flat label="Save Changes" color="primary" type="submit" />
      </q-card-actions>
    </q-form>
  </q-card>
</template>
<script setup lang="ts">
// import BranchesAutoSelect from 'components/form-inputs/BranchesAutoSelect.vue';
import { useBackendForm } from 'src/composibles/use-backend-form';
import { ActionDTO } from 'components/qnatk/ActionDTO';
import { provide } from 'vue';

const props = defineProps({
  action: {
    type: Object as () => ActionDTO,
    required: true,
  },
  record: {
    type: Object,
    required: true,
  },
  closeDialog: {
    type: Function,
    required: true,
  },
});

const emit = defineEmits(['ActionCompleted']);
const { validateAndSubmit, isLoading, values, callbacks, errors } =
  useBackendForm('/qnatk/QRoles/actionExecute/duplicate', {
    id: props.record.id,
    name: props.record.name,
    permissions: props.record.permissions,
  });

callbacks.onSuccess = (data) => {
  emit('ActionCompleted', data);
  props.closeDialog();
};
// callbacks.beforeSubmit = (data) => {
//   console.log('account id', data);

//   return data;
// };
</script>

<style scoped></style>
