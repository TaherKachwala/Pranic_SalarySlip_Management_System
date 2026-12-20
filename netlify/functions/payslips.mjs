import { createCrudHandler } from '../lib/crud.mjs';

export default createCrudHandler({
  table: 'payslips',
  insertFields: [
    'employee_id',
    'month',
    'year',
    'basic',
    'hra',
    'allowances',
    'bonus',
    'deductions',
    'tax',
    'gross',
    'net_pay',
    'status',
    'pay_date',
  ],
  orderBy: [
    { column: 'year', ascending: false },
    { column: 'month', ascending: false },
  ],
});
