import supabase from './db-client.js';
export default async function handler(req,res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization');
  if(req.method==='OPTIONS') return res.status(204).end();
  try{
    if(req.method==='GET'){
      const { data, error } = await supabase.from('payslips').select('*').order('year',{ascending:false}).order('month',{ascending:false});
      if(error) throw error;
      return res.status(200).json(data);
    }
    if(req.method==='POST'){
      const { employee_id, month, year, basic, hra, allowances, bonus, deductions, tax, gross, net_pay, status, pay_date } = req.body;
      const { data, error } = await supabase.from('payslips').insert({ employee_id, month, year, basic, hra, allowances, bonus, deductions, tax, gross, net_pay, status, pay_date }).select().single();
      if(error) throw error;
      return res.status(201).json(data);
    }
    if(req.method==='PUT'){
      const { id, ...updates } = req.body;
      const { data, error } = await supabase.from('payslips').update(updates).eq('id', id).select().single();
      if(error) throw error;
      return res.status(200).json(data);
    }
    if(req.method==='DELETE'){
      const { id } = req.body;
      const { error } = await supabase.from('payslips').delete().eq('id', id);
      if(error) throw error;
      return res.status(200).json({ok:true});
    }
    res.status(405).json({error:'Method not allowed'});
  }catch(err){ console.error(err); res.status(500).json({error:err.message}); }
}
