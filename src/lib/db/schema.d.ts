import { Generated } from 'kysely';

export interface DB {
  notes: {
    id: Generated<number>;
    content: string;
    created_at: Generated<Date>;
  };
}