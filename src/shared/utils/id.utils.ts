import { omit } from 'lodash';

export const cutOutId = <T>(entity: T): T => omit<T>(entity, 'id');
