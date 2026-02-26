<template>
  <q-card v-if="plan">
    <q-card-section>
      <div class="text-h6">
        Plan: {{ plan.name_hi }}
      </div>
    </q-card-section>

    <q-card-section>
      <PlanMap
        :imageUrl="getImageUrl(plan.plan_image_url)"
        @boundaryDrawn="handleBoundaryDrawn"
      />
    </q-card-section>

    <q-card-actions align="right">
      <q-btn
        label="Save Boundary"
        color="primary"
        :loading="isLoading"
        @click="validateAndSubmit"
      />
    </q-card-actions>
  </q-card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBackendFind } from 'src/composibles/use-backend-find'
import { useBackendForm } from 'src/composibles/use-backend-form'
import PlanMap from 'src/components/PlanMap.vue'
import { getImageUrl } from 'src/composibles/use-images'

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
const route = useRoute()
const planId = props.record.id
// const planId = route.params.id

const { findOne } = useBackendFind('qnatk')
const plan = ref<any>(null)

const { values, validateAndSubmit, isLoading, callbacks } =
  // useBackendForm(`/qnatk/Plan/update/${planId}`, {
  useBackendForm(`/qnatk/Plan/update/${planId}`, {
    plan_boundary: null
  })

onMounted(async () => {
  console.log('route.params.id',props.record.id);
  const { data } = await findOne('Plan', {
    where: { id: planId }
  })

  plan.value = data.value

  console.log('plan image url raw:', plan.value.plan_image_url)
  console.log('plan image url resolved:', getImageUrl(plan.value.plan_image_url))

})

function handleBoundaryDrawn(wkt: string) {
  values.value.plan_boundary = wkt
}

callbacks.beforeSubmit = (data: any) => {
  const planData = { ...data };
  planData.plan_boundary= data.plan_boundary
  return planData;
}

callbacks.onSuccess = () => {
  console.log('Boundary Updated Successfully')
}
</script>