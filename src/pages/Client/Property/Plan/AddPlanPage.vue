<template>
  <q-card>
    <q-form @submit.prevent="validateAndSubmit">
      <q-card-section class="row q-col-gutter-md">

        <!-- Property -->
        <div class="col-6">
          <PropertyAutoSelect
            label="Property"
            v-model="values.property_id"
          />
        </div>

        <!-- Plan Name -->
        <div class="col-6">
          <q-input
            label="Plan Name (Hindi)"
            v-model="values.name_hi"
          />
        </div>

        <div class="col-6">
          <q-input
            label="Plan Name (English)"
            v-model="values.name_en"
          />
        </div>

        <!-- Plan Image URL -->
        <!-- <div class="col-6">
          <q-input
            label="Plan Image URL"
            v-model="values.plan_image_url"
          />
        </div> -->
        <div class="col-12">
                  <q-file
                    label="Plan Image"
                    v-model="values.plan_image_url"
                    accept=".jpg, image/*"
                    use-chips
                    :error="!!errors.plan_image_url"
                    :error-message="
                      errors.plan_image_url
                        ? errors.plan_image_url.join('; ')
                        : ''
                    "
                    :rules="[(val:string) => !!val || 'Please Select Plan Naksha Image']"
                    @update:model-value="previewImage"
                  >
                    <template v-slot:prepend>
                      <q-icon name="attach_file" />
                    </template>
                  </q-file>
                  <!-- Add image preview -->
                  <q-img
                    v-if="imagePreview"
                    :src="imagePreview"
                    style="
                      max-width: 200px;
                      max-height: 200px;
                      margin-top: 10px;
                    "
                  />
                </div>
        <!-- <div class="col-12">
  <PlanMap :imageUrl="values.plan_image_url" />
</div> -->
        <!-- Total Plots -->
        <!-- <div class="col-6">
          <q-input
            type="number"
            label="Total Plots"
            v-model="values.total_plots"
          />
        </div> -->

      </q-card-section>

      <q-card-section>
        <q-btn
          type="submit"
          label="Submit"
          :loading="isLoading"
        />
      </q-card-section>
    </q-form>
  </q-card>
</template>

<script setup lang="ts">

import PropertyAutoSelect from 'src/components/form-inputs/PropertyAutoSelect.vue';
import PlanMap from 'src/components/PlanMap.vue';
import { useBackendForm } from 'src/composibles/use-backend-form';
import { ref } from 'vue';

const props = defineProps({
  action: { type: Object, required: true },
  closeDialog: { type: Function, required: true },
});

const emit = defineEmits(['ActionCompleted']);
const imagePreview = ref(null);

const previewImage = (file) => {
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreview.value = e.target.result;
    };
    reader.readAsDataURL(file);
  } else {
    imagePreview.value = null;
  }
};


const { values, isLoading, validateAndSubmit, callbacks,errors } =
  useBackendForm('/qnatk/Plan/create-with-files', {
    property_id: null,
    name_hi: '',
    name_en: '',
    plan_image_url: '',
    // total_plots: 0
    plan_boundary:null
  });

callbacks.beforeSubmit = (data: typeof values.value) => {
  const payload: any = {
    ...data,
    property_id: data.property_id?.id ?? data.property_id  // handle both cases
  };

  if (!payload.plan_boundary) {
    delete payload.plan_boundary;
  }

  return payload;
};

callbacks.onSuccess = () => {
  emit('ActionCompleted');
  props.closeDialog();
};

</script>