<template>
  <q-card>
    <q-form @submit.prevent="validateAndSubmit" class="q-gutter-md">
      <q-card-section>
        <div class="row">
          <div class="col-4">
            <NumberInput
              label="Client Code"
              v-model="values.client_code"
              :error="!!errors.client_code"
              :error-message="errors.client_code ? errors.client_code.join('; ') : ''"
            />
          </div>
          <div class="col-4">
            <q-input
              label="Company Name"
              v-model="values.company_name"
              :error="!!errors.company_name"
              :error-message="errors.company_name ? errors.company_name.join('; ') : ''"
              :rules="[
                (val:string) => !!val || 'Please enter a Company Name'
              ]"
            />
          </div>
          <div class="col-4">
            <q-input
              label="Contact Person"
              v-model="values.contact_person"
              :error="!!errors.contact_person"
              :error-message="errors.contact_person ? errors.contact_person.join('; ') : ''"
              :rules="[
                (val:string) => !!val || 'Please enter a Contact Person Name'
              ]"
            />
          </div>
          <div class="col-4 q-pl-md">
            <q-input
              label="Email"
              v-model="values.email"
              :error="!!errors.email"
              :error-message="errors.email ? errors.email.join('; ') : ''"
            />
          </div>
          <div class="col-4">
            <q-input
              label="Mobile"
              v-model="values.mobile"
              :error="!!errors.mobile"
              :error-message="
                errors.mobile ? errors.mobile.join('; ') : ''
              "
            />
          </div>
          <div class="col-4">
            <q-select
              label="Status"
              v-model="values.status"
              :options="['active', 'inactive','suspended']"
              :rules="[(val:string) => !!val || 'Please Select ']"
            />
          </div>
          <div class="col-4">
            <q-input
              label="Database Name"
              v-model="values.database_name"
              :error="!!errors.database_name"
              :error-message="
                errors.database_name ? errors.database_namee.join('; ') : ''
              "
            />
          </div>
          <div class="col-4">
            <q-input
              label="StandAlone Database Name"
              v-model="values.standalone_db_name"
              :error="!!errors.standalone_db_name"
              :error-message="
                errors.standalone_db_name ? errors.standalone_db_name.join('; ') : ''
              "
            />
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

<script setup lang='ts'>
import { useUserStore } from 'stores/user-store';
import { useBackendForm } from 'src/composibles/use-backend-form';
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

const { values, errors, isLoading, validateAndSubmit, callbacks } = useBackendForm(
  '/qnatk/Client/create',
  {
    client_code: null,
    company_name: '',
    contact_person: '',
    email: '',
    mobile: null,
    address: '',
    city: '',
    state: '',
    pincode: '',
    database_name: '',
    status: '',
    license_expiry_date: '',
    max_users: 1,
    max_properties: 100,
    allow_login: true,
    standalone_db_name: '',
    // mode: 'true',
    // AccessLevel: {
    //   id: 1,
    // },
  }
);
callbacks.beforeSubmit = (data: typeof values.value) => {
  const newData = { ...data };
  newData.client_id = values.value.client_id.id;
  return newData;
};
callbacks.onSuccess = (data: typeof values.value) => {
  data.signature_file = null;
  emit('ActionCompleted', {});
  props.closeDialog();
};
</script>
