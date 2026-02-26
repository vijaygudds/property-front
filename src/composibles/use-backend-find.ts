import { api } from 'boot/axios';
import { useFind } from 'components/qnatk/composibles/use-find';

export function useBackendFind(baseUrl = 'qnatk') {
  return useFind(api, baseUrl);
}
