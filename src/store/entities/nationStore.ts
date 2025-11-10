import { createEntityStore } from '@/store/createEntityStore';
import { Nation } from '@/types/entities/nation';

export const useNationsStore = createEntityStore<Nation>('Nations');