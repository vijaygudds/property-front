<template>
    <q-card>
      <q-form @submit.prevent="validateAndSubmit">
        <q-card-section class="row q-col-gutter-md">
  
          <div class="col-4">
            <CityAutoSelect label="City" v-model="values.city_id" />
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
import CityAutoSelect from 'src/components/form-inputs/CityAutoSelect.vue';

  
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
  useBackendForm('/qnatk/Tehsil/create',{
    city_id:null,
    name_hi:'',
    name_en:'',
  });
  callbacks.beforeSubmit = (data: typeof values.value) => {
  const newData = { ...data };
  newData.city_id = values.value.city_id.id;
  return newData;
};
  callbacks.onSuccess = ()=>{
    emit('ActionCompleted');
    props.closeDialog();
  };
  </script>
  