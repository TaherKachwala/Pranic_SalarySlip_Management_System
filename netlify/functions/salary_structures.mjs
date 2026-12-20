import { createCrudHandler } from '../lib/crud.mjs';

export default createCrudHandler({
  table: 'salary_structures',
  insertFields: [
    'employee_id',
    'basic',
    'hra',
    'allowances',
    'bonus',
    'deductions',
    'tax',
    'effective_from',
  ],
  orderBy: [{ column: 'id', ascending: true }],
});
