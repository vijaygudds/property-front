<template>
  <q-card>
    <q-form @submit.prevent="validateAndSubmit" class="q-gutter-md">
      <q-card-section>
        <div class="row">
          <div class="col-4">
            <ClientAutoSelect
              label="Client"
              v-model="values.client_id"
              base-model="Client"
              :error="!!errors.client_id"
              :error-message="
                errors.client_id ? errors.client_id.join('; ') : ''
              "
            />
          </div>
          <div class="col-4">
            <q-input
              label="User Name"
              v-model="values.username"
              :error="!!errors.username"
              :error-message="errors.username ? errors.username.join('; ') : ''"
              :rules="[
                (val:string) => !!val || 'Please enter a User Name'
              ]"
            />
          </div>
          <div class="col-4">
            <q-input
              label="Password"
              v-model="values.password"
              :error="!!errors.password"
              :error-message="errors.password ? errors.password.join('; ') : ''"
              :rules="[
                (val:string) => !!val || 'Please enter a Password'
              ]"
            />
          </div>
          <div class="col-4 q-pl-md">
            <PersonNameInput
              label="Name"
              :show-title="true"
              v-model="values.name"
              v-model:title="values.title"
              :error="!!errors.name"
              :error-message="errors.name ? errors.name.join('; ') : ''"
              :rules="[(val:string) => !!val || 'Please enter a name']"
            />
          </div>
          <!-- <div class="col-4">
            <q-input
              label="Father Name"
              v-model="values.father_name"
              :error="!!errors.father_name"
              :error-message="
                errors.father_name ? errors.father_name.join('; ') : ''
              "
              :rules="[
                (val:string) => !!val || 'Please enter a Father Name'
              ]"
            />
          </div> -->
          <!-- <div class="col-4">
            <q-input
              label="Mother Name"
              v-model="values.mother_name"
              :error="!!errors.mother_name"
              :error-message="
                errors.mother_name ? errors.mother_name.join('; ') : ''
              "
              :rules="[
                (val:string) => !!val || 'Please enter a Mother Name'
              ]"
            />
          </div> -->
          <div class="col-3">
            <q-input
              label="Phone Number"
              v-model.number="values.mobile"
              :error="!!errors.mobile"
              :error-message="
                errors.mobile ? errors.mobile.join('; ') : ''
              "
              :rules="[(val:string) => !!val || 'Please enter a Mobile Number']"
            />
          </div>
          <!-- <div class="col-3">
            <DateInput
              label="Date of Birth"
              v-model="values.DOB"
              :error="!!errors.DOB"
              :error-message="errors.DOB ? errors.DOB.join('; ') : ''"
              :rules="[(val:string) => !!val || 'Please enter a Date of Birth']"
            />
          </div>
          <div class="col-3">
            <q-select
              label="Access Level"
              v-model="values.AccessLevel"
              emit-value
              map-options
              :options="[
                { label: 'Staff', value: 10 },
                { label: 'Guest', value: 20 },
                { label: 'BranchAdmin', value: 30 },
                { label: 'PowerStaff', value: 40 },
                { label: 'CEO', value: 50 },
                { label: 'SuperUser', value: 100 },
              ]"
              :error="!!errors.AccessLevel"
              :error-message="
                errors.AccessLevel ? errors.AccessLevel.join('; ') : ''
              "
              :rules="[(val:string) => !!val || 'Please enter a Access Level']"
            />
          </div> -->
          <div class="col-3">
            <!-- <RoleAutoSelect -->
            <NumberInput
              label="Role"
              v-model="values.q_role_id"
              emit-value
              map-options
              :error="!!errors.q_role_id"
              :error-message="
                errors.q_role_id ? errors.q_role_id.join('; ') : ''
              "
              :where="
                (val) => ({
                  name: { $like: `%${val}%` },
                })
              "
            />
              <!-- :rules="[(val:string) => !!val || 'Please Select user Role']" -->
          </div>
        </div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <q-btn :loading="isLoading" label="Submit" type="submit" />
      </q-card-section>
    </q-form>
  </q-card>
</template>

<script setup lang="ts">
import { useUserStore } from 'stores/user-store';
import { useBackendForm } from 'src/composibles/use-backend-form';
import PersonNameInput from 'components/form-inputs/PersonNameInput.vue';
import BranchesAutoSelect from 'components/form-inputs/BranchesAutoSelect.vue';
import DateInput from 'components/form-inputs/DateInput.vue';
import RoleAutoSelect from 'src/components/form-inputs/RoleAutoSelect.vue';
import ClientAutoSelect from 'src/components/form-inputs/ClientAutoSelect.vue';
import NumberInput from 'src/components/form-inputs/NumberInput.vue';

const props = defineProps({
  action: {
    type: Object,
    required: true,
  },
  closeDialog: {
    type: Function,
    required: true,
  },
});

const emit = defineEmits(['ActionCompleted']);

const userStore = useUserStore();

const { values, errors, isLoading, validateAndSubmit, callbacks } =
  useBackendForm('/qnatk/Staff/create', {
    client_id: null,
    q_role_id: null,
    username: '',
    password: '',
    name: '',
    is_active: true,
    AccessLevel: 20,
    DOB: new Date().toISOString().slice(0, 10),
    // AccessLevel: {
    //   id: 1,
    // },
  });
callbacks.beforeSubmit = (data: typeof values.value) => {
  const newData = { ...data };
  newData.client_id = values.value.client_id ?? null;

  return newData;
};
callbacks.onSuccess = (data: typeof values.value) => {
  data.signature_file = null;
  emit('ActionCompleted', {});
  props.closeDialog();
};
</script>
