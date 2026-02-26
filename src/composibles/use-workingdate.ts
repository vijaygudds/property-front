// utils/getWorkingDate.ts
import { useUserStore } from 'stores/user-store';
import { date } from 'quasar';

export function getWorkingDate(): string {
  const userStore = useUserStore();
  const now = new Date();
  const baseDate = userStore.user.workingDate.split(' ')[0]; // Get just the date part
  return date.formatDate(
    `${baseDate} ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`,
    'YYYY-MM-DD HH:mm:ss',
  );
}
