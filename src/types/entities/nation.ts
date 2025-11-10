// types/entities/nation.ts
import { BaseEntity } from '@/types/common';

export interface Nation extends BaseEntity {
  name: string;
  isoCode: string;
  region?: string;
}