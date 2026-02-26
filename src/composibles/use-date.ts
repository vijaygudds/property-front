import { ref } from 'vue';
import { MyDate } from './MyDate';
import { useUserStore } from 'stores/user-store'; // Import the MyDate class

export function useDate(initialDate?: Date | string) {
  const date = ref(new MyDate(initialDate || new Date()));

  const setDate = (dateInput: Date | string) => {
    date.value = new MyDate(dateInput);
  };

  const addDaysToCurrent = (days: number) => {
    return date.value.addDays(days);
  };

  const lastDateOfMonthCurrent = () => {
    return date.value.lastDateOfMonth();
  };

  const addMonthsToCurrent = (months: number) => {
    return date.value.addMonths(months);
  };

  const addYearsToCurrent = (years: number) => {
    return date.value.addYears(years);
  };

  const getCurrentDate = () => {
    return date.value.getDate();
  };

  const toDateTimeString = () => {
    return date.value.toString(); // Assumes date.value is a MyDate instance
  };

  const today = () => {
    date.value = new MyDate(useUserStore().user.workingDate); // Update date.value to today's date
    return date.value;
  };

  const getDate = () => {
    return date.value;
  };

  const daysDifference = (dateInput: Date | string) => {
    const compareDate = new MyDate(dateInput);
    return date.value.daysDifference(compareDate.getDate());
  };

  const monthsDifference = (dateInput: Date | string) => {
    const compareDate = new MyDate(dateInput);
    return date.value.monthsDifference(compareDate.getDate());
  };

  const yearsDifference = (dateInput: Date | string) => {
    const compareDate = new MyDate(dateInput);
    return date.value.yearsDifference(compareDate.getDate());
  };

  return {
    date,
    setDate,
    addDaysToCurrent,
    lastDateOfMonthCurrent,
    addMonthsToCurrent,
    addYearsToCurrent,
    getCurrentDate,
    today,
    getDate,
    daysDifference,
    monthsDifference,
    yearsDifference,
    toDateTimeString,
  };
}
