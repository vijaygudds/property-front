<template>
  <div>
    <q-input
      :model-value="modelValue"
      :label="label"
      @click="openDialog"
      readonly
    />

    <q-dialog v-model="isDialogOpen" persistent>
      <q-card style="min-width: 350px">
        <q-card-section>
          <div class="text-h6">Edit Commission Structure</div>
        </q-card-section>

        <q-card-section>
          <div class="text-subtitle2">Live Preview:</div>
          <div class="text-body1">{{ liveCommissionString }}</div>
        </q-card-section>

        <q-card-section v-if="errorMessage" class="text-negative">
          {{ errorMessage }}
        </q-card-section>

        <q-card-section class="q-pt-none">
          <!-- <q-checkbox
            v-model="localIsFirstOpening"
            label="First is Opening Commission"
          /> -->

          <div v-for="(row, index) in rows" :key="index" class="q-my-sm">
            <div
              v-if="index === 0 && localIsFirstOpening"
              class="text-subtitle2"
            >
              Opening Commission
            </div>
            <div v-else-if="index === 0" class="text-subtitle2">
              First Commission
            </div>
            <div v-else class="text-subtitle2">Commission {{ index + 1 }}</div>

            <div class="row q-col-gutter-sm">
              <template v-if="!(index === 0 && localIsFirstOpening)">
                <q-input
                  v-model.number="row.from"
                  type="number"
                  label="From"
                  class="col-grow"
                  :disable="index === 0"
                  min="0"
                />
                <q-input
                  v-model.number="row.to"
                  type="number"
                  label="To"
                  class="col-grow"
                  min="0"
                />
              </template>
              <q-input
                v-model.number="row.percentage"
                type="number"
                label="Percentage"
                class="col-grow"
              />
              <q-btn
                v-if="index !== 0"
                flat
                round
                color="negative"
                icon="delete"
                @click="removeRow(index)"
              />
            </div>
          </div>

          <q-btn
            flat
            color="primary"
            label="Add Row"
            class="q-mt-sm"
            @click="addRow"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancel" color="primary" v-close-popup />
          <q-btn flat label="Save" color="primary" @click="save" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';

interface CommissionRow {
  from: number;
  to: number | null;
  percentage: number;
}

interface Props {
  modelValue: string;
  isFirstOpening?: boolean;
  label?: string;
  NumberOfPremiums: number;
}

const props = withDefaults(defineProps<Props>(), {
  isFirstOpening: false,
  label: 'Commission Structure',
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'update:isFirstOpening', value: boolean): void;
}>();

const isDialogOpen = ref(false);
const localIsFirstOpening = ref(props.isFirstOpening);
const rows = ref<CommissionRow[]>([]);
const errorMessage = ref('');

const liveCommissionString = computed(() => {
  let result: number[] = [];
  let remainingCount = props.NumberOfPremiums;

  rows.value.forEach((row, index) => {
    if (index === 0 && localIsFirstOpening.value) {
      result.push(row.percentage);
      remainingCount++; // Increase remaining count for opening commission
    } else if (row.to === null || index === rows.value.length - 1) {
      // Fill remaining slots with the last percentage
      result = result.concat(
        Array(Math.max(0, remainingCount)).fill(row.percentage)
      );
    } else {
      const count = Math.min(remainingCount, (row.to as number) - row.from + 1);
      result = result.concat(Array(count).fill(row.percentage));
      remainingCount -= count;
    }
  });

  // Ensure the result matches NumberOfPremiums (or NumberOfPremiums + 1 if there's an opening commission)
  const targetLength =
    props.NumberOfPremiums + (localIsFirstOpening.value ? 1 : 0);
  if (result.length > targetLength) {
    result = result.slice(0, targetLength);
  } else if (result.length < targetLength) {
    const lastPercentage = result[result.length - 1] || 0;
    result = result.concat(
      Array(targetLength - result.length).fill(lastPercentage)
    );
  }

  return result.join(',');
});

const parseCommissionString = (value: string) => {
  const percentages = value.split(',').map(Number);
  rows.value = [];
  let currentFrom = 1;
  let currentPercentage = percentages[0];
  let count = 1;

  const startIndex = localIsFirstOpening.value ? 1 : 0;

  for (let i = startIndex + 1; i <= percentages.length; i++) {
    if (i === percentages.length || percentages[i] !== currentPercentage) {
      rows.value.push({
        from: currentFrom,
        to: i === percentages.length ? null : currentFrom + count - 1,
        percentage: currentPercentage,
      });
      currentFrom = currentFrom + count;
      currentPercentage = percentages[i];
      count = 1;
    } else {
      count++;
    }
  }

  if (localIsFirstOpening.value) {
    rows.value.unshift({
      from: 1,
      to: 1,
      percentage: percentages[0],
    });
  }
};

watch(
  () => props.modelValue,
  (newValue) => {
    parseCommissionString(newValue);
  }
);

watch(localIsFirstOpening, () => {
  parseCommissionString(props.modelValue);
});

watch(
  () => props.NumberOfPremiums,
  (newValue, oldValue) => {
    if (newValue !== oldValue) {
      const currentPercentages = liveCommissionString.value
        .split(',')
        .map(Number);
      let newPercentages: number[];

      if (newValue > oldValue) {
        // Extend the last commission
        const lastPercentage =
          currentPercentages[currentPercentages.length - 1];
        newPercentages = [
          ...currentPercentages,
          ...Array(newValue - oldValue).fill(lastPercentage),
        ];
      } else {
        // Contract the commissions
        newPercentages = currentPercentages.slice(0, newValue);
        if (localIsFirstOpening.value) {
          newPercentages.unshift(currentPercentages[0]); // Add back the opening commission
        }
      }

      emit('update:modelValue', newPercentages.join(','));
      parseCommissionString(newPercentages.join(','));
    }
  }
);

const openDialog = () => {
  parseCommissionString(props.modelValue);
  isDialogOpen.value = true;
  errorMessage.value = '';
};

const addRow = () => {
  const lastRow = rows.value[rows.value.length - 1];
  const newFrom = (lastRow.to ?? lastRow.from) + 1;
  rows.value[rows.value.length - 1].to = newFrom - 1;
  rows.value.push({
    from: newFrom,
    to: null,
    percentage: 0,
  });
};

const removeRow = (index: number) => {
  rows.value.splice(index, 1);
  if (index < rows.value.length) {
    rows.value[index].from =
      index === 0 ? 1 : (rows.value[index - 1].to as number) + 1;
  }
  if (rows.value.length > 0) {
    rows.value[rows.value.length - 1].to = null;
  }
};

const validateRows = (): boolean => {
  for (let i = 0; i < rows.value.length - 1; i++) {
    const currentRow = rows.value[i];
    const nextRow = rows.value[i + 1];

    if (i === 0 && localIsFirstOpening.value) {
      continue; // Skip validation for opening commission
    }

    if (currentRow.to === null || nextRow.from === null) {
      errorMessage.value = `Invalid range in row ${
        i + 1
      }. Please ensure all fields are filled.`;
      return false;
    }

    if (currentRow.to >= nextRow.from) {
      errorMessage.value = `Invalid range in row ${
        i + 1
      }. 'To' value should be less than the next row's 'From' value.`;
      return false;
    }

    if ((currentRow.to as number) + 1 !== nextRow.from) {
      errorMessage.value = `Gap detected between row ${i + 1} and ${
        i + 2
      }. Ranges should be continuous.`;
      return false;
    }
  }

  // Ensure the last row's 'To' value is always null
  if (rows.value.length > 0) {
    rows.value[rows.value.length - 1].to = null;
  }

  const lastRow = rows.value[rows.value.length - 1];
  if (lastRow.to !== null) {
    errorMessage.value =
      "The last row's 'To' value should be empty to represent 'onwards'.";
    return false;
  }

  return true;
};

const save = () => {
  errorMessage.value = '';
  if (validateRows()) {
    emit('update:modelValue', liveCommissionString.value);
    emit('update:isFirstOpening', localIsFirstOpening.value);
    isDialogOpen.value = false;
  }
};
</script>
