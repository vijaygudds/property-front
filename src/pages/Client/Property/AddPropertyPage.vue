<template>
  <q-card>
    <q-form @submit.prevent="validateAndSubmit">
      <q-card-section class="row q-col-gutter-md">

        <!-- Basic Info -->
        <div class="col-4">
          <q-input label="Property Name (Hindi)" v-model="values.name_hi" />
        </div>

        <div class="col-4">
          <q-input label="Property Code" v-model="values.property_code" />
        </div>

        <div class="col-4">
          <q-input label="Property Name" v-model="values.property_name" />
        </div>

        <div class="col-4">
          <q-select
            label="Property Type"
            v-model="values.property_type"
            :options="propertyTypes"
          />
        </div>

        <!-- Address -->
        <div class="col-6">
          <q-input type="textarea" label="Address" v-model="values.address" />
        </div>

        <div class="col-6">
          <q-input type="textarea" label="Address (Hindi)" v-model="values.address_hi" />
        </div>

        <!-- Location -->
        <div class="col-4">
          <StateAutoSelect label="State" v-model="values.state_id" />
        </div>

        <div class="col-4">
          <CityAutoSelect label="City" v-model="values.city_id" />
        </div>

        <div class="col-4">
          <TehsilAutoSelect label="Tehsil" v-model="values.tehsil_id" />
        </div>

        <div class="col-4">
          <VillageAutoSelect label="Village" v-model="values.village_id" />
        </div>

        <div class="col-4">
          <q-input label="Pincode" v-model="values.pincode" />
        </div>

        <!-- Map -->
        <div class="col-4">
          <q-input label="Latitude" v-model="values.latitude" type="number" />
        </div>

        <div class="col-4">
          <q-input label="Longitude" v-model="values.longitude" type="number" />
        </div>

        <!-- Area -->
        <div class="col-4">
          <q-input label="Total Area" v-model="values.total_area" type="number" />
        </div>

        <div class="col-4">
          <q-input label="Area Unit" v-model="values.area_unit" />
        </div>

        <!-- Status -->
        <div class="col-4">
          <q-select
            label="Status"
            v-model="values.status"
            :options="statusOptions"
          />
        </div>

        <!-- Description -->
        <div class="col-12">
          <q-input type="textarea" label="Description" v-model="values.description" />
        </div>

      </q-card-section>

      <q-card-section>
        <q-btn type="submit" label="Submit" :loading="isLoading" />
      </q-card-section>
    </q-form>
  </q-card>
</template>

<script setup lang="ts">

import { useBackendForm } from 'src/composibles/use-backend-form';
import StateAutoSelect from 'src/components/form-inputs/StateAutoSelect.vue';
import CityAutoSelect from 'src/components/form-inputs/CityAutoSelect.vue';
import TehsilAutoSelect from 'src/components/form-inputs/TehsilAutoSelect.vue';
import VillageAutoSelect from 'src/components/form-inputs/VillageAutoSelect.vue';

const props = defineProps({
  action: { type: Object, required: true },
  closeDialog: { type: Function, required: true },
});

const emit = defineEmits(['ActionCompleted']);

const propertyTypes = [
  'residential',
  'commercial',
  'agricultural',
  'industrial',
  'mixed'
];

const statusOptions = ['active', 'inactive', 'completed'];

const { values, isLoading, validateAndSubmit, callbacks } =
  useBackendForm('/qnatk/Property/create', {
    name_hi: '',
    property_code: '',
    property_name: '',
    property_type: '',
    address: '',
    address_hi: '',
    state_id: null,
    city_id: null,
    tehsil_id: null,
    village_id: null,
    pincode: '',
    latitude: null,
    longitude: null,
    total_area: null,
    area_unit: '',
    status: 'active',
    description: ''
  });

callbacks.beforeSubmit = (data: typeof values.value) => {
  return {
    ...data,
    state_id: data.state_id?.id,
    city_id: data.city_id?.id,
    tehsil_id: data.tehsil_id?.id,
    village_id: data.village_id?.id,
  };
};

callbacks.onSuccess = () => {
  emit('ActionCompleted');
  props.closeDialog();
};

</script>