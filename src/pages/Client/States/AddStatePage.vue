<template>
    <q-card>
      <q-form @submit.prevent="validateAndSubmit">
        <q-card-section class="row q-col-gutter-md">
  
          <div class="col-4">
            <q-input label="Name Hindi" v-model="values.name_hi" />
          </div>
  
          <div class="col-4">
            <q-input label="Name English" v-model="values.name_en" />
          </div>
  
          <div class="col-4">
            <q-input label="Code" v-model="values.code" />
          </div>
  
          <div class="col-4">
            <q-toggle label="Active" v-model="values.is_active" />
          </div>
  
        </q-card-section>
  
        <q-card-section>
          <q-btn type="submit" label="Submit" :loading="isLoading"/>
        </q-card-section>
      </q-form>
    </q-card>
  </template>
  
<script setup lang="ts">
import { useBackendForm } from 'src/composibles/use-backend-form';

  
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
  useBackendForm('/qnatk/State/create',
  {
    name_hi:'',
    name_en:'',
    code:'',
    is_active:true
  }
  );
  
  callbacks.onSuccess = ()=>{
    emit('ActionCompleted');
    props.closeDialog();
  };
  </script>
  