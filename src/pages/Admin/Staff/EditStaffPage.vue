<template>
  <SimpleForm :init-data="record" :form-config="formConfig">
    <template #title> <div class="text-h5">Edit Staff</div> </template>
  </SimpleForm>
</template>
<script setup lang="ts">
import RoleAutoSelect from 'components/form-inputs/RoleAutoSelect.vue';
import SimpleForm from 'components/qnatk/components/SimpleForm.vue';
import { FormConfig } from 'components/qnatk/form-builder-interface';
import { api } from 'boot/axios';
import PersonNameInput from 'components/form-inputs/PersonNameInput.vue';
import { QInput, QSelect } from 'quasar';
import ClientAutoSelect from 'src/components/form-inputs/ClientAutoSelect.vue';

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

console.log('Props', props.record);
const formConfig: FormConfig = {
  api: () => api,
  submitUrl: (data) => '/qnatk/Staff/update/' + data.id,
  formFields: [
    {
      fieldId: 'name',
      component: PersonNameInput,
      colClass: 'col-6',
      props: {
        dense: true,
        label: 'Name',
        rules: [(val: string) => !!val || 'Name is required'],
      },
      dataField: 'name',
    },
    {
      fieldId: 'client_id',
      component: ClientAutoSelect,
      colClass: 'col-6',
      props: {
        allowAllBranches: true,
        emitValue: true,
        dense: true,
        label: 'Client',
        'lazy-rules': true,
        rules: [(val: number) => !!val || 'Client is required'],
        // where: (val: string) => {
        //   return { name: { $like: `%${val}%` }, is_active: 1 };
        // },
      },
      dataField: 'client.id',
    },
    {
      fieldId: 'username',
      component: QInput,
      colClass: 'col-6',
      props: {
        dense: true,
        label: 'User Name',
        rules: [(val: string) => !!val || 'User Name is required'],
      },
      dataField: 'username',
    },
    {
      fieldId: 'password',
      component: QInput,
      colClass: 'col-6',
      props: {
        dense: true,
        label: 'Password',
        rules: [(val: string) => !!val || 'Password is required'],
      },
      dataField: 'password',
    },
    {
      fieldId: 'q_role_id',
      component: RoleAutoSelect,
      colClass: 'col-6',
      props: {
        emitValue: true,
        dense: true,
        label: 'Role',
        'lazy-rules': true,
        rules: [(val: number) => !!val || 'Role is required'],
        where: (val: string) => {
          return { name: { $like: `%${val}%` } };
        },
      },
      dataField: 'q_role_id',
    },
    // {
    //   fieldId: 'permitted_branches',
    //   component: BranchesAutoSelect,
    //   colClass: 'col-6',
    //   props: {
    //     allowAllBranches: true,
    //     multiple: true,
    //     dense: true,
    //     label: 'Permitted Branch',
    //     'lazy-rules': true,
    //   },
    //   dataField: 'permitted_branches',
    // },
  ],
  callbacks: {
    onSuccess: (data) => {
      props.closeDialog();
      props.fetchFunction();
    },
    beforeSubmit: (data) => {
      console.log('data', data);
      const submitData = { ...data };
      // submitData.permitted_branches = JSON.stringify(data.permitted_branches);
      console.log('submit data', submitData);
      return submitData;
    },
    onCanceled: () => {
      props.closeDialog();
    },
  },
};
</script>

<style scoped></style>
