<template>
  <q-input
    :model-value="formattedDate"
    :label="label"
    @update:model-value="$emit('update:modelValue', $event)"
    :input-style="inputStyle"
    v-bind="$attrs"
  >
    <template #default v-if="range">
      <div class="q-mt-md">
        {{ formattedDate }}
      </div>
    </template>
    <template v-slot:append>
      <q-icon name="event" class="cursor-pointer" v-if="!disableSelection">
        <q-popup-proxy
          ref="popupRef"
          cover
          transition-show="scale"
          transition-hide="scale"
        >
          <q-date
            :model-value="modelValue"
            @update:model-value="dateSelected"
            mask="YYYY-MM-DD"
            :range="range"
            :today-btn="todayBtn"
          >
            <div class="row items-center justify-end">
              <q-btn v-close-popup label="Close" color="primary" flat />
            </div>
          </q-date>
        </q-popup-proxy>
      </q-icon>
      <ACLComponent
        route-override="allPages"
        post-fix="date_changer"
        class="col"
        size="xs"
        v-if="showAcl"
      />
    </template>
  </q-input>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import ACLComponent from '../ACLComponent.vue';

const popupRef = ref(null);
const props = defineProps({
  modelValue: [String, Object],
  label: {
    type: String,
    required: true,
  },
  range: {
    type: Boolean,
    default: false,
  },
  todayBtn: {
    type: Boolean,
    default: true,
  },
  disableSelection: {
    type: Boolean,
    default: false,
  },
  showAcl: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue']);

const dateSelected = (date) => {
  if (!props.range && date && typeof date === 'object') {
    // Convert object to string if range is off
    emit('update:modelValue', date.from);
  } else {
    emit('update:modelValue', date);
  }
  if (popupRef.value) {
    popupRef.value.hide();
  }
};

const formattedDate = computed(() => {
  if (
    typeof props.modelValue === 'object' &&
    props.modelValue !== null &&
    props.range
  ) {
    return `${props.modelValue.from} to ${props.modelValue.to}`;
  }
  return props.modelValue;
});

const inputStyle = computed(() => ({
  display: props.range ? 'none' : 'block',
}));

// Watch for changes in `range` prop and adjust modelValue if needed
watch(
  () => props.range,
  (newRange) => {
    if (!newRange && typeof props.modelValue === 'object') {
      // Convert from/to object to string when switching off range
      emit('update:modelValue', props.modelValue.from);
    }
  }
);
</script>
