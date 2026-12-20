import { useState, useEffect, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, Users, FileText, Wallet, Search, Plus, 
  Trash2, Edit3, Download, Eye, X, ChevronDown, Building2,
  Calendar, CreditCard, TrendingUp, BadgeCheck, Clock3, Printer,
  ArrowUpRight, ArrowDownRight, Filter, MoreHorizontal, Sparkles,
  IndianRupee, Briefcase, Mail, Hash, UserPlus, Settings2, LogOut, Bell
} from 'lucide-react'

type Employee = {
  id: number
  name: string
  email: string
  department: string
  designation: string
  employee_code: string
  joining_date: string
  bank_account: string
  pan: string
  status: string
  avatar_url: string
}
type Payslip = {
  id: number
  employee_id: number
  month: number
  year: number
  basic: number
  hra: number
  allowances: number
  bonus: number
  deductions: number
  tax: number
  gross: number
  net_pay: number
  status: string
  pay_date: string
  generated_at?: string
}
type Structure = {
  id: number
  employee_id: number
  basic: number
  hra: number
  allowances: number
  bonus: number
  deductions: number
  tax: number
  effective_from: string
}

const months = ["January","February","March","April","May","June","July","August","September","October","November","December"]
const departments = ["Engineering","Design","Marketing","Sales","HR","Finance","Operations"]

function currency(n:number){ return new Intl.NumberFormat('en-IN',{style:'currency', currency:'INR', maximumFractionDigits:0}).format(n)}

function PayslipPrint({p, emp}:{p:Payslip, emp:Employee|undefined}){
  if(!emp) return null
  return (
    <div id="print-area" className="bg-white text-zinc-900 p-8 rounded-2xl print:rounded-none print:shadow-none">
      <div className="flex justify-between items-start border-b-2 border-zinc-900 pb-6 mb-6">
        <div className="flex gap-3">
          <div className="w-12 h-12 rounded-xl bg-zinc-900 text-white grid place-items-center font-black text-xl">P</div>
          <div>
            <div className="font-black text-lg leading-none">PRANIC HEALTHCARE</div>
            <div className="text-xs text-zinc-500">Payslip • {months[p.month-1]} {p.year}</div>
            <div className="text-[11px] text-zinc-400">12, Corporate Park, Mumbai • GSTIN 27AABCU9603R1ZX</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs font-semibold tracking-widest text-zinc-500">PAYSLIP</div>
          <div className="text-sm font-bold">{emp.employee_code}</div>
          <div className="inline-flex mt-1 px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200">{p.status}</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6 text-sm mb-6">
        <div className="space-y-1">
          <div className="text-zinc-500 text-xs uppercase tracking-widest font-semibold">Employee Details</div>
          <div className="font-semibold">{emp.name} <span className="font-normal text-zinc-500">• {emp.designation}</span></div>
          <div className="text-zinc-600">{emp.department} • {emp.email}</div>
          <div className="text-zinc-600">PAN: {emp.pan} • A/c: {emp.bank_account}</div>
          <div className="text-zinc-600">DOJ: {emp.joining_date}</div>
        </div>
        <div className="space-y-1 text-right">
          <div className="text-zinc-500 text-xs uppercase tracking-widest font-semibold">Pay Period</div>
          <div className="font-semibold">{months[p.month-1]} {p.year}</div>
          <div className="text-zinc-600">Pay Date: {p.pay_date}</div>
          <div className="text-zinc-600">Working Days: 26 • LOP: 0</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-xl border overflow-hidden">
          <div className="bg-zinc-900 text-white px-4 py-2 text-xs font-bold tracking-widest">EARNINGS</div>
          <div className="divide-y text-sm">
            <div className="flex justify-between px-4 py-2.5"><span>Basic Salary</span><span className="font-semibold">{currency(p.basic)}</span></div>
            <div className="flex justify-between px-4 py-2.5"><span>HRA</span><span className="font-semibold">{currency(p.hra)}</span></div>
            <div className="flex justify-between px-4 py-2.5"><span>Allowances</span><span className="font-semibold">{currency(p.allowances)}</span></div>
            <div className="flex justify-between px-4 py-2.5"><span>Bonus / Incentive</span><span className="font-semibold">{currency(p.bonus)}</span></div>
            <div className="flex justify-between px-4 py-3 bg-zinc-50 font-bold"><span>Gross Earnings</span><span>{currency(p.gross)}</span></div>
          </div>
        </div>
        <div className="rounded-xl border overflow-hidden">
          <div className="bg-zinc-100 px-4 py-2 text-xs font-bold tracking-widest">DEDUCTIONS</div>
          <div className="divide-y text-sm">
            <div className="flex justify-between px-4 py-2.5"><span>Provident Fund / Other</span><span className="font-semibold">{currency(p.deductions)}</span></div>
            <div className="flex justify-between px-4 py-2.5"><span>Income Tax (TDS)</span><span className="font-semibold">{currency(p.tax)}</span></div>
            <div className="flex justify-between px-4 py-2.5 text-zinc-400"><span>Professional Tax</span><span>—</span></div>
            <div className="flex justify-between px-4 py-2.5 text-zinc-400"><span>Loan / Advance</span><span>—</span></div>
            <div className="flex justify-between px-4 py-3 bg-zinc-50 font-bold"><span>Total Deductions</span><span>{currency(p.deductions + p.tax)}</span></div>
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-xl bg-zinc-900 text-white p-5 flex items-center justify-between">
        <div>
          <div className="text-xs tracking-widest opacity-70">NET PAYABLE</div>
          <div className="text-2xl font-black">{currency(p.net_pay)}</div>
          <div className="text-xs opacity-60 mt-1">Transferred to {emp.bank_account} • UTR: STLR{p.id.toString().padStart(6,'0')}</div>
        </div>
        <div className="text-right text-xs opacity-70">
          <div>Authorised Signatory</div>
          <div className="mt-6 font-semibold opacity-100">Pranic HealthCare Finance</div>
          <div>Digitally generated • No signature required</div>
        </div>
      </div>
      <div className="text-center text-[11px] text-zinc-400 mt-4">This is a computer generated payslip. For queries contact payroll@stellarcorp.in</div>
    </div>
  )
}

export default function App(){
  const [tab, setTab] = useState<'dashboard'|'employees'|'payslips'|'structures'>('dashboard')
  const [employees, setEmployees] = useState<Employee[]>([])
  const [payslips, setPayslips] = useState<Payslip[]>([])
  const [structures, setStructures] = useState<Structure[]>([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const [deptFilter, setDeptFilter] = useState('All')
  const [showEmpModal, setShowEmpModal] = useState(false)
  const [editingEmp, setEditingEmp] = useState<Employee|null>(null)
  const [showPayslipModal, setShowPayslipModal] = useState(false)
  const [showStructureModal, setShowStructureModal] = useState(false)
  const [selectedPayslip, setSelectedPayslip] = useState<Payslip|null>(null)
  const [toast, setToast] = useState<string|null>(null)
  const printRef = useRef<HTMLDivElement>(null)

  // forms
  const [empForm, setEmpForm] = useState({name:'', email:'', department:'Engineering', designation:'', employee_code:'', joining_date:'', bank_account:'', pan:'', status:'Active'})
  const [payslipForm, setPayslipForm] = useState({employee_id:'', month:String(new Date().getMonth()+1), year:String(new Date().getFullYear()), basic:'', hra:'', allowances:'', bonus:'', deductions:'', tax:'', pay_date: new Date().toISOString().slice(0,10)})
  const [structForm, setStructForm] = useState({employee_id:'', basic:'', hra:'', allowances:'', bonus:'0', deductions:'', tax:'', effective_from: new Date().toISOString().slice(0,10)})

  const fetchAll = async()=>{
    setLoading(true)
    try{
      const [eRes, pRes, sRes] = await Promise.all([fetch('/api/employees'), fetch('/api/payslips'), fetch('/api/salary_structures')])
      const e = await eRes.json(); const p = await pRes.json(); const s = await sRes.json();
      setEmployees(Array.isArray(e)?e:[]); setPayslips(Array.isArray(p)?p:[]); setStructures(Array.isArray(s)?s:[])
    }catch(e){ console.error(e)}
    setLoading(false)
  }
  useEffect(()=>{ fetchAll() },[])
  useEffect(()=>{ if(toast){ const t=setTimeout(()=>setToast(null),2500); return()=>clearTimeout(t)}},[toast])

  const filteredEmployees = useMemo(()=> employees.filter(e=>{
    const matchesQ = !q || `${e.name} ${e.email} ${e.employee_code} ${e.designation}`.toLowerCase().includes(q.toLowerCase())
    const matchesDept = deptFilter==='All' || e.department===deptFilter
    return matchesQ && matchesDept
  }),[employees,q,deptFilter])

  const stats = useMemo(()=>{
    const totalPayroll = payslips.reduce((a,b)=>a+b.net_pay,0)
    const avgSalary = payslips.length? Math.round(totalPayroll / payslips.length):0
    const thisMonth = payslips.filter(p=>p.month===new Date().getMonth()+1 && p.year===new Date().getFullYear()).length
    return { totalPayroll, avgSalary, thisMonth, headcount: employees.length }
  },[payslips, employees])

  const handleEmpSubmit = async(e:React.FormEvent)=>{
    e.preventDefault()
    if(!empForm.name || !empForm.email || !empForm.employee_code) { setToast('Fill required fields'); return }
    const payload = {...empForm, avatar_url: `https://i.pravatar.cc/150?u=${empForm.email}` }
    try{
      if(editingEmp){
        const res = await fetch('/api/employees',{method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({id: editingEmp.id, ...payload})})
        if(!res.ok) throw new Error('update failed')
      } else {
        const res = await fetch('/api/employees',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})
        if(!res.ok) throw new Error('create failed')
      }
      setShowEmpModal(false); setEditingEmp(null); setEmpForm({name:'', email:'', department:'Engineering', designation:'', employee_code:'', joining_date:'', bank_account:'', pan:'', status:'Active'})
      fetchAll(); setToast(editingEmp? 'Employee updated':'Employee added')
    }catch(err:any){ setToast(err.message)}
  }

  const handleDeleteEmp = async(id:number)=>{
    if(!confirm('Delete employee? This will not delete payslips.')) return
    await fetch('/api/employees',{method:'DELETE', headers:{'Content-Type':'application/json'}, body: JSON.stringify({id})})
    fetchAll(); setToast('Employee removed')
  }

  const handlePayslipSubmit = async(e:React.FormEvent)=>{
    e.preventDefault()
    const basic = Number(payslipForm.basic)||0, hra=Number(payslipForm.hra)||0, allowances=Number(payslipForm.allowances)||0, bonus=Number(payslipForm.bonus)||0, deductions=Number(payslipForm.deductions)||0, tax=Number(payslipForm.tax)||0
    const gross = basic+hra+allowances+bonus
    const net_pay = gross - deductions - tax
    const payload = { employee_id: Number(payslipForm.employee_id), month: Number(payslipForm.month), year: Number(payslipForm.year), basic, hra, allowances, bonus, deductions, tax, gross, net_pay, status:'Paid', pay_date: payslipForm.pay_date }
    const res = await fetch('/api/payslips',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})
    if(res.ok){ setShowPayslipModal(false); fetchAll(); setToast('Payslip generated'); setPayslipForm({employee_id:'', month:String(new Date().getMonth()+1), year:String(new Date().getFullYear()), basic:'', hra:'', allowances:'', bonus:'', deductions:'', tax:'', pay_date: new Date().toISOString().slice(0,10)})
    } else setToast('Failed to generate')
  }

  const handleStructureSubmit = async(e:React.FormEvent)=>{
    e.preventDefault()
    const payload = { employee_id: Number(structForm.employee_id), basic: Number(structForm.basic), hra: Number(structForm.hra), allowances: Number(structForm.allowances), bonus: Number(structForm.bonus), deductions: Number(structForm.deductions), tax: Number(structForm.tax), effective_from: structForm.effective_from }
    const res = await fetch('/api/salary_structures',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})
    if(res.ok){ setShowStructureModal(false); fetchAll(); setToast('Structure saved') }
  }

  const autoFillFromStructure = (empId:string)=>{
    const s = structures.find(x=>x.employee_id===Number(empId))
    if(s){
      setPayslipForm(f=>({...f, employee_id: empId, basic: String(s.basic), hra: String(s.hra), allowances: String(s.allowances), bonus: String(s.bonus), deductions: String(s.deductions), tax: String(s.tax)}))
      setToast('Auto-filled from salary structure')
    } else {
      setPayslipForm(f=>({...f, employee_id: empId}))
    }
  }

  const handlePrint = ()=> window.print()

  return (
    <div className="min-h-screen bg-[#f8f7f4] text-zinc-900 selection:bg-zinc-900 selection:text-white">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,700;9..144,800;9..144,900&display=swap'); *{font-family:"Instrument Sans",system-ui,sans-serif} .display{font-family:"Fraunces",serif} @media print { body *{visibility:hidden} #print-area, #print-area *{visibility:visible} #print-area{position:absolute;left:0;top:0;width:100%} }`}</style>

      {/* Top Nav */}
      <div className="sticky top-0 z-30 backdrop-blur-xl bg-[#f8f7f4]/80 border-b border-zinc-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-[64px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-zinc-900 text-white grid place-items-center font-black">P</div>
              <div>
                <div className="font-black leading-none tracking-tight">PRANIC</div>
                <div className="text-[10px] tracking-[0.18em] font-semibold text-zinc-500 -mt-0.5">HEALTHCARE</div>
              </div>
            </div>
            <div className="hidden lg:flex items-center gap-1 ml-2 p-1 rounded-full bg-white border shadow-sm">
              {[
                {k:'dashboard', label:'Overview', icon: LayoutDashboard},
                {k:'employees', label:'Employees', icon: Users},
                {k:'payslips', label:'Payslips', icon: FileText},
                {k:'structures', label:'Structures', icon: Wallet},
              ].map(it=>(
                <button key={it.k} onClick={()=>setTab(it.k as any)} className={`px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 transition ${tab===it.k? 'bg-zinc-900 text-white shadow':'text-zinc-600 hover:bg-zinc-50'}`}><it.icon size={16}/>{it.label}</button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 bg-white border rounded-full pl-3 pr-1 py-1 shadow-sm">
              <Search size={16} className="text-zinc-400"/>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search employees, codes..." className="bg-transparent outline-none text-sm w-[220px] placeholder:text-zinc-400"/>
              <span className="text-[11px] bg-zinc-900 text-white px-2 py-1 rounded-full font-bold">⌘K</span>
            </div>
            <button className="w-9 h-9 grid place-items-center rounded-full bg-white border shadow-sm"><Bell size={16}/></button>
            <img src="https://i.pravatar.cc/100?img=15" className="w-9 h-9 rounded-full object-cover border-2 border-white shadow" alt=""/>
          </div>
        </div>
        {/* mobile tabs */}
        <div className="lg:hidden px-4 pb-3 flex gap-2 overflow-auto">
          {['dashboard','employees','payslips','structures'].map(k=>(
            <button key={k} onClick={()=>setTab(k as any)} className={`px-4 py-2 rounded-full text-sm font-semibold capitalize whitespace-nowrap border ${tab===k?'bg-zinc-900 text-white border-zinc-900':'bg-white'}`}>{k}</button>
          ))}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {loading ? (
          <div className="grid place-items-center py-24">
            <div className="w-10 h-10 rounded-full border-4 border-zinc-200 border-t-zinc-900 animate-spin"/>
            <div className="text-sm text-zinc-500 mt-3">Loading payroll data…</div>
          </div>
        ) : tab==='dashboard' ? (
          <>
            {/* Hero */}
            <div className="rounded-[24px] bg-zinc-900 text-white p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black"/>
              <div className="absolute -right-20 -top-20 w-[420px] h-[420px] rounded-full bg-white/10 blur-3xl"/>
              <div className="relative grid lg:grid-cols-[1.2fr_0.8fr] gap-6 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest bg-white/10 border border-white/15 rounded-full px-3 py-1"><Sparkles size={14}/> PAYROLL • DEC 2026 <span className="w-1 h-1 rounded-full bg-emerald-400"/> LIVE</div>
                  <h1 className="display text-[32px] sm:text-[42px] font-black leading-[0.95] mt-3">Payroll, <span className="text-zinc-400">simplified.</span><br/>Payslips in seconds.</h1>
                  <p className="text-zinc-300 mt-3 max-w-xl text-sm sm:text-[15px]">Generate compliant salary slips, manage structures and keep every payout auditable — all in one clean workspace.</p>
                  <div className="flex flex-wrap gap-3 mt-5">
                    <button onClick={()=>setShowPayslipModal(true)} className="bg-white text-zinc-900 px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2">Generate Payslip <ArrowUpRight size={16}/></button>
                    <button onClick={()=>setTab('employees')} className="bg-white/10 border border-white/15 text-white px-5 py-2.5 rounded-full font-semibold text-sm">View Employees</button>
                  </div>
                  <div className="flex gap-6 mt-6 text-sm">
                    <div><div className="text-2xl font-black">{stats.headcount}</div><div className="text-zinc-400 text-xs uppercase tracking-widest font-semibold">Employees</div></div>
                    <div className="w-px bg-white/10"/>
                    <div><div className="text-2xl font-black">{payslips.length}</div><div className="text-zinc-400 text-xs uppercase tracking-widest font-semibold">Payslips</div></div>
                    <div className="w-px bg-white/10"/>
                    <div><div className="text-2xl font-black">{currency(stats.totalPayroll)}</div><div className="text-zinc-400 text-xs uppercase tracking-widest font-semibold">Total Disbursed</div></div>
                  </div>
                </div>
                <div className="bg-white rounded-[20px] p-4 text-zinc-900 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold tracking-widest text-zinc-500">THIS MONTH PAYOUT</div>
                    <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-1 rounded-full font-bold flex items-center gap-1"><TrendingUp size={12}/> +8.2%</span>
                  </div>
                  <div className="text-3xl font-black mt-2">{currency(payslips.filter(p=>p.year===2026).reduce((a,b)=>a+b.net_pay,0))}</div>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                    {[
                      {l:'Paid', v: payslips.filter(p=>p.status==='Paid').length, c:'bg-emerald-500'},
                      {l:'Pending', v: payslips.filter(p=>p.status==='Pending').length, c:'bg-amber-500'},
                      {l:'Draft', v: payslips.filter(p=>p.status==='Draft').length, c:'bg-zinc-300'},
                    ].map(s=>(
                      <div key={s.l} className="rounded-2xl bg-zinc-50 border p-3">
                        <div className={`w-2 h-2 rounded-full mx-auto ${s.c}`}/>
                        <div className="font-black text-lg">{s.v}</div>
                        <div className="text-[11px] tracking-widest font-bold text-zinc-500">{s.l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500"><Clock3 size={14}/> Last run: {new Date().toLocaleDateString('en-IN')} • Automated</div>
                </div>
              </div>
            </div>

            {/* KPI cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {[
                {title:'Total Headcount', value: stats.headcount, sub:'Active employees', icon: Users, accent:'bg-violet-600'},
                {title:'Avg Net Pay', value: currency(stats.avgSalary), sub:'Per payslip', icon: IndianRupee, accent:'bg-emerald-600'},
                {title:'This Month Slips', value: stats.thisMonth, sub:'Generated in Dec 2026', icon: FileText, accent:'bg-zinc-900'},
                {title:'Payroll Compliance', value:'100%', sub:'TDS & PF filed', icon: BadgeCheck, accent:'bg-blue-600'},
              ].map(c=>(
                <div key={c.title} className="bg-white rounded-[20px] border p-5 shadow-sm">
                  <div className={`w-9 h-9 rounded-xl ${c.accent} text-white grid place-items-center`}><c.icon size={18}/></div>
                  <div className="text-sm font-semibold text-zinc-500 mt-3">{c.title}</div>
                  <div className="text-[22px] font-black">{c.value}</div>
                  <div className="text-xs text-zinc-500">{c.sub}</div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mt-6">
              <div className="lg:col-span-2 bg-white rounded-[20px] border shadow-sm overflow-hidden">
                <div className="p-5 flex items-center justify-between">
                  <div className="font-bold">Recent Payslips</div>
                  <button onClick={()=>setTab('payslips')} className="text-sm font-semibold px-3 py-1.5 rounded-full bg-zinc-900 text-white">View all</button>
                </div>
                <div className="divide-y">
                  {payslips.slice(0,5).map(p=>{
                    const emp = employees.find(e=>e.id===p.employee_id)
                    return (
                      <div key={p.id} className="p-4 flex items-center justify-between hover:bg-zinc-50">
                        <div className="flex items-center gap-3">
                          <img src={emp?.avatar_url} className="w-9 h-9 rounded-full object-cover" alt=""/>
                          <div>
                            <div className="font-semibold text-sm">{emp?.name} <span className="text-zinc-400 font-normal">• {emp?.employee_code}</span></div>
                            <div className="text-xs text-zinc-500">{months[p.month-1]} {p.year} • {p.status}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-black text-sm">{currency(p.net_pay)}</div>
                          <div className="text-xs text-zinc-500">Net Pay</div>
                        </div>
                      </div>
                    )
                  })}
                  {payslips.length===0 && <div className="p-8 text-center text-sm text-zinc-500">No payslips yet. Generate your first one.</div>}
                </div>
              </div>

              <div className="bg-white rounded-[20px] border shadow-sm p-5">
                <div className="font-bold">Department Split</div>
                <div className="mt-4 space-y-3">
                  {departments.map(d=>{
                    const count = employees.filter(e=>e.department===d).length
                    const pct = employees.length? Math.round(count/employees.length*100):0
                    return (
                      <div key={d}>
                        <div className="flex justify-between text-sm"><span className="font-medium">{d}</span><span className="text-zinc-500">{count} • {pct}%</span></div>
                        <div className="h-2 bg-zinc-100 rounded-full mt-1 overflow-hidden"><div className="h-full bg-zinc-900" style={{width:`${pct}%`}}/></div>
                      </div>
                    )
                  })}
                </div>
                <div className="mt-5 rounded-2xl bg-zinc-900 text-white p-4 flex items-center justify-between">
                  <div className="text-sm font-semibold">Need to add bulk employees?</div>
                  <button onClick={()=>setShowEmpModal(true)} className="bg-white text-zinc-900 px-3 py-1.5 rounded-full text-xs font-bold">Add</button>
                </div>
              </div>
            </div>
          </>
        ) : tab==='employees' ? (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="display text-[28px] font-black">Employees</h2>
                <p className="text-sm text-zinc-500">Manage directory, bank & compliance details.</p>
              </div>
              <button onClick={()=>{setEditingEmp(null); setEmpForm({name:'', email:'', department:'Engineering', designation:'', employee_code:'', joining_date:'', bank_account:'', pan:'', status:'Active'}); setShowEmpModal(true)}} className="bg-zinc-900 text-white px-5 py-2.5 rounded-full font-bold text-sm inline-flex items-center gap-2 self-start"><UserPlus size={16}/> Add Employee</button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <div className="flex items-center gap-2 bg-white border rounded-full px-3 py-2 shadow-sm flex-1 sm:flex-none">
                <Search size={16} className="text-zinc-400"/>
                <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search name, email, code" className="bg-transparent outline-none text-sm w-full sm:w-[260px]"/>
              </div>
              <div className="flex gap-2 overflow-auto">
                {['All', ...departments].map(d=>(
                  <button key={d} onClick={()=>setDeptFilter(d)} className={`px-4 py-2 rounded-full text-sm font-semibold border whitespace-nowrap ${deptFilter===d?'bg-zinc-900 text-white border-zinc-900':'bg-white'}`}>{d}</button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {filteredEmployees.map(emp=>(
                <div key={emp.id} className="bg-white rounded-[20px] border shadow-sm p-5 hover:shadow-md transition">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-3">
                      <img src={emp.avatar_url} alt="" className="w-11 h-11 rounded-full object-cover"/>
                      <div>
                        <div className="font-bold leading-none">{emp.name}</div>
                        <div className="text-xs text-zinc-500">{emp.designation} • {emp.department}</div>
                        <div className="inline-flex mt-1 items-center gap-1 text-[11px] font-bold tracking-widest bg-zinc-900 text-white px-2 py-1 rounded-full"><Hash size={10}/>{emp.employee_code}</div>
                      </div>
                    </div>
                    <span className={`text-[11px] font-bold px-2 py-1 rounded-full border ${emp.status==='Active'?'bg-emerald-50 text-emerald-700 border-emerald-200':'bg-zinc-50 text-zinc-600'}`}>{emp.status}</span>
                  </div>
                  <div className="mt-4 space-y-1.5 text-sm">
                    <div className="flex items-center gap-2 text-zinc-600"><Mail size={14}/>{emp.email}</div>
                    <div className="flex items-center gap-2 text-zinc-600"><Building2 size={14}/>{emp.department} • Joined {emp.joining_date || '—'}</div>
                    <div className="flex items-center gap-2 text-zinc-600"><CreditCard size={14}/>A/c {emp.bank_account || '—'} • PAN {emp.pan || '—'}</div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button onClick={()=>{setEditingEmp(emp); setEmpForm({name:emp.name, email:emp.email, department:emp.department, designation:emp.designation, employee_code:emp.employee_code, joining_date:emp.joining_date||'', bank_account:emp.bank_account||'', pan:emp.pan||'', status:emp.status}); setShowEmpModal(true)}} className="flex-1 bg-zinc-900 text-white rounded-full py-2 text-sm font-semibold inline-flex items-center justify-center gap-2"><Edit3 size={14}/>Edit</button>
                    <button onClick={()=>handleDeleteEmp(emp.id)} className="px-4 rounded-full border bg-white hover:bg-zinc-50"><Trash2 size={16}/></button>
                  </div>
                </div>
              ))}
            </div>
            {filteredEmployees.length===0 && <div className="text-center py-12 text-zinc-500 bg-white rounded-2xl border mt-6">No employees match your filters.</div>}
          </div>
        ) : tab==='payslips' ? (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="display text-[28px] font-black">Payslips</h2>
                <p className="text-sm text-zinc-500">Generate, preview, print & track payouts.</p>
              </div>
              <button onClick={()=>setShowPayslipModal(true)} className="bg-zinc-900 text-white px-5 py-2.5 rounded-full font-bold text-sm inline-flex items-center gap-2 self-start"><Plus size={16}/> Generate Payslip</button>
            </div>

            <div className="bg-white rounded-[20px] border shadow-sm overflow-hidden mt-6">
              <div className="p-4 flex flex-wrap gap-2 items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 bg-zinc-50 border rounded-full px-3 py-2">
                    <Search size={16} className="text-zinc-400"/>
                    <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search payslips" className="bg-transparent outline-none text-sm w-[200px]"/>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold bg-zinc-900 text-white px-3 py-2 rounded-full"><Filter size={14}/> {payslips.length} records</span>
                </div>
                <div className="text-xs text-zinc-500">All amounts in INR • TDS applied</div>
              </div>
              <div className="overflow-auto">
                <table className="w-full text-sm">
                  <thead className="bg-zinc-50 text-zinc-500 text-xs uppercase tracking-widest">
                    <tr><th className="text-left px-4 py-3">Employee</th><th className="text-left px-4 py-3">Period</th><th className="text-right px-4 py-3">Gross</th><th className="text-right px-4 py-3">Deductions</th><th className="text-right px-4 py-3">Net Pay</th><th className="text-left px-4 py-3">Status</th><th className="text-right px-4 py-3">Actions</th></tr>
                  </thead>
                  <tbody className="divide-y">
                    {payslips.filter(p=>{
                      if(!q) return true
                      const emp = employees.find(e=>e.id===p.employee_id)
                      return `${emp?.name} ${emp?.employee_code} ${months[p.month-1]} ${p.year}`.toLowerCase().includes(q.toLowerCase())
                    }).map(p=>{
                      const emp = employees.find(e=>e.id===p.employee_id)
                      return (
                        <tr key={p.id} className="hover:bg-zinc-50/70">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img src={emp?.avatar_url} className="w-8 h-8 rounded-full object-cover" alt=""/>
                              <div>
                                <div className="font-semibold">{emp?.name || '—'}</div>
                                <div className="text-xs text-zinc-500">{emp?.employee_code} • {emp?.department}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3"><span className="inline-flex items-center gap-1 bg-zinc-900 text-white px-2.5 py-1 rounded-full text-xs font-bold"><Calendar size={12}/>{months[p.month-1]} {p.year}</span></td>
                          <td className="px-4 py-3 text-right font-semibold">{currency(p.gross)}</td>
                          <td className="px-4 py-3 text-right text-zinc-600">{currency(p.deductions + p.tax)}</td>
                          <td className="px-4 py-3 text-right font-black">{currency(p.net_pay)}</td>
                          <td className="px-4 py-3"><span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${p.status==='Paid'?'bg-emerald-50 text-emerald-700 border-emerald-200': p.status==='Pending'?'bg-amber-50 text-amber-700 border-amber-200':'bg-zinc-50 text-zinc-600'}`}>{p.status}</span></td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-1.5">
                              <button onClick={()=>setSelectedPayslip(p)} className="w-8 h-8 grid place-items-center rounded-full bg-white border hover:bg-zinc-50"><Eye size={14}/></button>
                              <button onClick={async()=>{ if(confirm('Delete payslip?')){ await fetch('/api/payslips',{method:'DELETE', headers:{'Content-Type':'application/json'}, body: JSON.stringify({id:p.id})}); fetchAll(); setToast('Payslip deleted')}}} className="w-8 h-8 grid place-items-center rounded-full bg-white border hover:bg-zinc-50"><Trash2 size={14}/></button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
                {payslips.length===0 && <div className="p-10 text-center text-zinc-500">No payslips yet. Click Generate Payslip.</div>}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="display text-[28px] font-black">Salary Structures</h2>
                <p className="text-sm text-zinc-500">Define CTC breakup — auto-fill payslips in one click.</p>
              </div>
              <button onClick={()=>setShowStructureModal(true)} className="bg-zinc-900 text-white px-5 py-2.5 rounded-full font-bold text-sm inline-flex items-center gap-2 self-start"><Settings2 size={16}/> New Structure</button>
            </div>
            <div className="grid lg:grid-cols-2 gap-4 mt-6">
              {structures.map(s=>{
                const emp = employees.find(e=>e.id===s.employee_id)
                const gross = s.basic + s.hra + s.allowances + s.bonus
                const net = gross - s.deductions - s.tax
                return (
                  <div key={s.id} className="bg-white rounded-[20px] border shadow-sm p-5">
                    <div className="flex items-center gap-3">
                      <img src={emp?.avatar_url} className="w-10 h-10 rounded-full object-cover" alt=""/>
                      <div>
                        <div className="font-bold">{emp?.name} <span className="text-zinc-400 font-normal">• {emp?.employee_code}</span></div>
                        <div className="text-xs text-zinc-500">{emp?.department} • Effective {s.effective_from}</div>
                      </div>
                      <div className="ml-auto text-right">
                        <div className="text-xs tracking-widest font-bold text-zinc-500">NET</div>
                        <div className="font-black">{currency(net)}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mt-4 text-sm">
                      <div className="rounded-2xl bg-zinc-50 border p-3"><div className="text-xs text-zinc-500">Basic</div><div className="font-bold">{currency(s.basic)}</div></div>
                      <div className="rounded-2xl bg-zinc-50 border p-3"><div className="text-xs text-zinc-500">HRA</div><div className="font-bold">{currency(s.hra)}</div></div>
                      <div className="rounded-2xl bg-zinc-50 border p-3"><div className="text-xs text-zinc-500">Allowances</div><div className="font-bold">{currency(s.allowances)}</div></div>
                      <div className="rounded-2xl bg-zinc-50 border p-3"><div className="text-xs text-zinc-500">Bonus</div><div className="font-bold">{currency(s.bonus)}</div></div>
                      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3"><div className="text-xs text-amber-700">Deductions</div><div className="font-bold">{currency(s.deductions)}</div></div>
                      <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3"><div className="text-xs text-rose-700">Tax</div><div className="font-bold">{currency(s.tax)}</div></div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                      <span>Gross {currency(gross)}</span>
                      <button onClick={async()=>{ if(confirm('Delete structure?')){ await fetch('/api/salary_structures',{method:'DELETE', headers:{'Content-Type':'application/json'}, body: JSON.stringify({id:s.id})}); fetchAll(); setToast('Structure deleted')}}} className="text-rose-600 font-semibold">Delete</button>
                    </div>
                  </div>
                )
              })}
            </div>
            {structures.length===0 && <div className="bg-white rounded-2xl border p-10 text-center text-zinc-500 mt-6">No structures yet. Create one to enable one-click payslip generation.</div>}
          </div>
        )}
      </div>

      {/* Employee Modal */}
      <AnimatePresence>
        {showEmpModal && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center p-4 bg-zinc-900/40 backdrop-blur-sm" onClick={()=>setShowEmpModal(false)}>
            <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} exit={{y:20, opacity:0}} onClick={e=>e.stopPropagation()} className="w-full max-w-[720px] bg-white rounded-[24px] shadow-2xl overflow-hidden">
              <div className="p-6 border-b flex items-center justify-between">
                <div><div className="font-black text-lg">{editingEmp? 'Edit Employee':'Add Employee'}</div><div className="text-xs text-zinc-500">All fields are stored securely in company payroll DB.</div></div>
                <button onClick={()=>setShowEmpModal(false)} className="w-9 h-9 grid place-items-center rounded-full bg-zinc-100"><X size={16}/></button>
              </div>
              <form onSubmit={handleEmpSubmit} className="p-6 grid sm:grid-cols-2 gap-4 max-h-[70vh] overflow-auto">
                <label className="text-sm font-medium">Full Name *<input value={empForm.name} onChange={e=>setEmpForm({...empForm, name:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none focus:bg-white focus:border-zinc-900" placeholder="Aarav Sharma" required/></label>
                <label className="text-sm font-medium">Email *<input type="email" value={empForm.email} onChange={e=>setEmpForm({...empForm, email:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="aarav@stellarcorp.in" required/></label>
                <label className="text-sm font-medium">Employee Code *<input value={empForm.employee_code} onChange={e=>setEmpForm({...empForm, employee_code:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="STL-001" required/></label>
                <label className="text-sm font-medium">Department<select value={empForm.department} onChange={e=>setEmpForm({...empForm, department:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none">{departments.map(d=><option key={d}>{d}</option>)}</select></label>
                <label className="text-sm font-medium">Designation<input value={empForm.designation} onChange={e=>setEmpForm({...empForm, designation:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="Senior Engineer"/></label>
                <label className="text-sm font-medium">Joining Date<input type="date" value={empForm.joining_date} onChange={e=>setEmpForm({...empForm, joining_date:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none"/></label>
                <label className="text-sm font-medium">Bank A/c<input value={empForm.bank_account} onChange={e=>setEmpForm({...empForm, bank_account:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="HDFC • 5010 00XXXX 1234"/></label>
                <label className="text-sm font-medium">PAN<input value={empForm.pan} onChange={e=>setEmpForm({...empForm, pan:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="ABCDE1234F"/></label>
                <label className="text-sm font-medium">Status<select value={empForm.status} onChange={e=>setEmpForm({...empForm, status:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none"><option>Active</option><option>On Leave</option><option>Exited</option></select></label>
                <div className="sm:col-span-2 flex gap-3 pt-2">
                  <button type="submit" className="flex-1 bg-zinc-900 text-white rounded-full py-3 font-bold">{editingEmp? 'Save Changes':'Create Employee'}</button>
                  <button type="button" onClick={()=>setShowEmpModal(false)} className="px-6 rounded-full border bg-white font-semibold">Cancel</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payslip Modal */}
      <AnimatePresence>
        {showPayslipModal && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center p-4 bg-zinc-900/40 backdrop-blur-sm" onClick={()=>setShowPayslipModal(false)}>
            <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} exit={{y:20, opacity:0}} onClick={e=>e.stopPropagation()} className="w-full max-w-[760px] bg-white rounded-[24px] shadow-2xl overflow-hidden">
              <div className="p-6 border-b flex items-center justify-between">
                <div><div className="font-black text-lg">Generate Payslip</div><div className="text-xs text-zinc-500">Pick employee → auto-fill from structure → generate.</div></div>
                <button onClick={()=>setShowPayslipModal(false)} className="w-9 h-9 grid place-items-center rounded-full bg-zinc-100"><X size={16}/></button>
              </div>
              <form onSubmit={handlePayslipSubmit} className="p-6 grid sm:grid-cols-2 gap-4 max-h-[70vh] overflow-auto">
                <label className="text-sm font-medium sm:col-span-2">Employee *
                  <div className="flex gap-2 mt-1">
                    <select value={payslipForm.employee_id} onChange={e=>autoFillFromStructure(e.target.value)} className="flex-1 bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" required>
                      <option value="">Select employee</option>
                      {employees.map(emp=><option key={emp.id} value={emp.id}>{emp.name} — {emp.employee_code}</option>)}
                    </select>
                    <span className="hidden sm:inline-flex items-center text-xs bg-zinc-900 text-white px-3 rounded-full font-bold">Auto-fill</span>
                  </div>
                </label>
                <label className="text-sm font-medium">Month<select value={payslipForm.month} onChange={e=>setPayslipForm({...payslipForm, month:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none">{months.map((m,i)=><option key={m} value={i+1}>{m}</option>)}</select></label>
                <label className="text-sm font-medium">Year<input value={payslipForm.year} onChange={e=>setPayslipForm({...payslipForm, year:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none"/></label>
                <label className="text-sm font-medium">Basic<input type="number" value={payslipForm.basic} onChange={e=>setPayslipForm({...payslipForm, basic:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="50000"/></label>
                <label className="text-sm font-medium">HRA<input type="number" value={payslipForm.hra} onChange={e=>setPayslipForm({...payslipForm, hra:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="20000"/></label>
                <label className="text-sm font-medium">Allowances<input type="number" value={payslipForm.allowances} onChange={e=>setPayslipForm({...payslipForm, allowances:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="15000"/></label>
                <label className="text-sm font-medium">Bonus<input type="number" value={payslipForm.bonus} onChange={e=>setPayslipForm({...payslipForm, bonus:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="5000"/></label>
                <label className="text-sm font-medium">Deductions (PF etc)<input type="number" value={payslipForm.deductions} onChange={e=>setPayslipForm({...payslipForm, deductions:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="6000"/></label>
                <label className="text-sm font-medium">Tax (TDS)<input type="number" value={payslipForm.tax} onChange={e=>setPayslipForm({...payslipForm, tax:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" placeholder="8000"/></label>
                <label className="text-sm font-medium">Pay Date<input type="date" value={payslipForm.pay_date} onChange={e=>setPayslipForm({...payslipForm, pay_date:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none"/></label>
                <div className="sm:col-span-2 rounded-2xl bg-zinc-900 text-white p-4 flex items-center justify-between">
                  <div className="text-sm opacity-80">Preview Net Pay</div>
                  <div className="text-xl font-black">{currency((Number(payslipForm.basic)||0)+(Number(payslipForm.hra)||0)+(Number(payslipForm.allowances)||0)+(Number(payslipForm.bonus)||0)-(Number(payslipForm.deductions)||0)-(Number(payslipForm.tax)||0))}</div>
                </div>
                <div className="sm:col-span-2 flex gap-3">
                  <button type="submit" className="flex-1 bg-zinc-900 text-white rounded-full py-3 font-bold">Generate & Save</button>
                  <button type="button" onClick={()=>setShowPayslipModal(false)} className="px-6 rounded-full border bg-white font-semibold">Cancel</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Structure Modal */}
      <AnimatePresence>
        {showStructureModal && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center p-4 bg-zinc-900/40 backdrop-blur-sm" onClick={()=>setShowStructureModal(false)}>
            <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} exit={{y:20, opacity:0}} onClick={e=>e.stopPropagation()} className="w-full max-w-[640px] bg-white rounded-[24px] shadow-2xl overflow-hidden">
              <div className="p-6 border-b flex items-center justify-between">
                <div className="font-black text-lg">New Salary Structure</div>
                <button onClick={()=>setShowStructureModal(false)} className="w-9 h-9 grid place-items-center rounded-full bg-zinc-100"><X size={16}/></button>
              </div>
              <form onSubmit={handleStructureSubmit} className="p-6 grid sm:grid-cols-2 gap-4">
                <label className="text-sm font-medium sm:col-span-2">Employee<select value={structForm.employee_id} onChange={e=>setStructForm({...structForm, employee_id:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" required><option value="">Select employee</option>{employees.map(emp=><option key={emp.id} value={emp.id}>{emp.name} — {emp.employee_code}</option>)}</select></label>
                <label className="text-sm font-medium">Basic<input type="number" value={structForm.basic} onChange={e=>setStructForm({...structForm, basic:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none" required/></label>
                <label className="text-sm font-medium">HRA<input type="number" value={structForm.hra} onChange={e=>setStructForm({...structForm, hra:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none"/></label>
                <label className="text-sm font-medium">Allowances<input type="number" value={structForm.allowances} onChange={e=>setStructForm({...structForm, allowances:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none"/></label>
                <label className="text-sm font-medium">Bonus<input type="number" value={structForm.bonus} onChange={e=>setStructForm({...structForm, bonus:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none"/></label>
                <label className="text-sm font-medium">Deductions<input type="number" value={structForm.deductions} onChange={e=>setStructForm({...structForm, deductions:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none"/></label>
                <label className="text-sm font-medium">Tax<input type="number" value={structForm.tax} onChange={e=>setStructForm({...structForm, tax:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none"/></label>
                <label className="text-sm font-medium">Effective From<input type="date" value={structForm.effective_from} onChange={e=>setStructForm({...structForm, effective_from:e.target.value})} className="mt-1 w-full bg-zinc-50 border rounded-xl px-3 py-2.5 outline-none"/></label>
                <div className="sm:col-span-2 flex gap-3 pt-2">
                  <button type="submit" className="flex-1 bg-zinc-900 text-white rounded-full py-3 font-bold">Save Structure</button>
                  <button type="button" onClick={()=>setShowStructureModal(false)} className="px-6 rounded-full border bg-white font-semibold">Cancel</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payslip View Modal */}
      <AnimatePresence>
        {selectedPayslip && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center p-4 bg-zinc-900/50 backdrop-blur-sm overflow-auto" onClick={()=>setSelectedPayslip(null)}>
            <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} exit={{y:20, opacity:0}} onClick={e=>e.stopPropagation()} className="w-full max-w-[780px] my-8">
              <div className="flex justify-end gap-2 mb-3 print:hidden">
                <button onClick={handlePrint} className="bg-white text-zinc-900 px-4 py-2 rounded-full font-bold text-sm inline-flex items-center gap-2 shadow"><Printer size={16}/> Print / Save PDF</button>
                <button onClick={()=>setSelectedPayslip(null)} className="bg-zinc-900 text-white w-9 h-9 grid place-items-center rounded-full"><X size={16}/></button>
              </div>
              <PayslipPrint p={selectedPayslip} emp={employees.find(e=>e.id===selectedPayslip.employee_id)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {toast && <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-zinc-900 text-white px-4 py-2.5 rounded-full text-sm font-semibold shadow-xl z-50">{toast}</div>}

      <div className="text-center text-xs text-zinc-400 py-8">
        © 2026 Pranic HealthCare • Secure • Compliant • Auditable • Design &amp; Develop by{' '}
        <a
          href="https://www.linkedin.com/in/taher-kachwala-321a30260/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-zinc-600 underline hover:text-zinc-900"
        >
          TAHER
        </a>
      </div>
    </div>
  )
}
