import { createCrudHandler } from '../lib/crud.mjs';

export default createCrudHandler({
  table: 'employees',
  insertFields: [
    'name',
    'email',
    'department',
    'designation',
    'employee_code',
    'joining_date',
    'bank_account',
    'pan',
    'status',
    'avatar_url',
  ],
  orderBy: [{ column: 'id', ascending: true }],
});
