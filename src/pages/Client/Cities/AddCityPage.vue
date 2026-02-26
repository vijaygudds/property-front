<template>
    <q-card>
      <q-form @submit.prevent="validateAndSubmit">
        <q-card-section class="row q-col-gutter-md">
  
          <div class="col-4">
            <StateAutoSelect label="State" v-model="values.state_id" />
          </div>
          <div class="col-4">
            <q-input label="Name Hindi" v-model="values.name_hi" />
          </div>
  
          <div class="col-4">
            <q-input label="Name English" v-model="values.name_en" />
          </div>
  
          <!-- <div class="col-4">
            <q-input label="Code" v-model="values.code" />
          </div> -->
  
          <!-- <div class="col-4">
            <q-toggle label="Active" v-model="values.is_active" />
          </div> -->
  
        </q-card-section>
  
        <q-card-section>
          <q-btn type="submit" label="Submit" :loading="isLoading"/>
        </q-card-section>
      </q-form>
    </q-card>
  </template>
  
<script setup lang='ts'>
  
import { useBackendForm } from 'src/composibles/use-backend-form';
import StateAutoSelect from 'src/components/form-inputs/StateAutoSelect.vue';

  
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




  const { values, isLoading, validateAndSubmit, callbacks } =
  useBackendForm('/qnatk/City/create',{
    state_id:null,
    name_hi:'',
    name_en:'',
  });
  callbacks.beforeSubmit = (data: typeof values.value) => {
  const newData = { ...data };
  newData.state_id = values.value.state_id.id;
  return newData;
};
  callbacks.onSuccess = ()=>{
    emit('ActionCompleted');
    props.closeDialog();
  };
  </script>
  