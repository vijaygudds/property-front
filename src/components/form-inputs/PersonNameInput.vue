<template>
  <q-input
    :label="label"
    :model-value="modelValue"
    v-bind="$attrs"
    :error="error"
    :error-message="errorMessage"
    :placeholder="placeholder"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <template v-slot:prepend>
      <q-select
        v-if="showTitle"
        :model-value="title"
        :options="['Mr.', 'Mrs.', 'Miss.', 'Other']"
        class="q-mr-sm"
        label="Title"
        @update:model-value="$emit('update:title', $event)"
      />
    </template>
    <template v-slot:append>
      <q-select
        v-if="showRelation"
        :model-value="father_or_husband"
        :options="['Father', 'Husband', 'Mother']"
        class="q-mr-sm"
        label="Relation"
        emit-value
        @update:model-value="$emit('update:father_or_husband', $event)"
      />
    </template>
  </q-input>
</template>

<script setup lang="ts">
defineProps({
  modelValue: String,
  showTitle: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: 'Mr.',
  },
  showRelation: {
    type: Boolean,
    default: false,
  },
  father_or_husband: {
    type: String,
  },
  label: {
    type: String,
    default: 'Name',
  },
  error: Boolean,
  errorMessage: String,
  placeholder: String,
});
</script>

<style scoped></style>
