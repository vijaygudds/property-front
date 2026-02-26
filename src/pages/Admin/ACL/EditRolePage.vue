<template>
  <SimpleForm :init-data="record" :form-config="formConfig">
    <template #title> <div class="text-h5">Edit Role</div> </template>
  </SimpleForm>
</template>
<script setup lang="ts">
import SimpleForm from 'components/qnatk/components/SimpleForm.vue';
import { FormConfig } from 'components/qnatk/form-builder-interface';
import { api } from 'boot/axios';
import { QInput } from 'quasar';

const props = defineProps({
  action: {
    type: Object,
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
  fetchFunction: {
    type: Function,
    required: true,
  },
});

const formConfig: FormConfig = {
  api: () => api,
  submitUrl: (data) => '/qnatk/QRoles/update/' + data.id,
  formFields: [
    {
      fieldId: 'name',
      component: QInput,
      colClass: 'col-6',
      props: {
        dense: true,
        label: 'Name',
        rules: [(val: string) => !!val || 'Name is required'],
      },
      dataField: 'name',
    },
  ],
  callbacks: {
    onSuccess: (data) => {
      props.closeDialog();
      props.fetchFunction();
    },
    onCanceled: () => {
      props.closeDialog();
    },
  },
};
</script>

<style scoped></style>
