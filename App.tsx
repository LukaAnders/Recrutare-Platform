
import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { User, Role, UserStatus, JobStatus, Vaga, Cliente, Fatura, Candidato, CandidatoStatus } from './types';
import { LOGO_URL, COLORS } from './constants';
import { bubbleService } from './services/bubbleService';
import {
  Users,
  Briefcase,
  DollarSign,
  LayoutDashboard,
  ShieldAlert,
  LogOut,
  PlusCircle,
  CheckCircle2,
  Clock,
  Building2,
  FileText,
  UserPlus,
  TrendingUp,
  UserCheck,
  ClipboardList,
  Upload,
  UserX,
  FileDown,
  Trash2,
  Coins,
  Activity,
  Layers,
  Target,
  Flag,
  Search,
  ChevronRight,
  BarChart3
} from 'lucide-react';

const INITIAL_USERS: User[] = [
  { id: '1', name: 'Diretoria Recrutare', email: 'admin@recrutare.com', role: Role.ADMIN, status: UserStatus.ATIVO },
  { id: '2', name: 'Carlos (Comercial)', email: 'carlos@comercial.com', role: Role.COMERCIAL, status: UserStatus.ATIVO },
  { id: '3', name: 'Mariana (RH)', email: 'mariana@rh.com', role: Role.RH, status: UserStatus.ATIVO },
];

// --- Componentes de Visualização ---

const GraficoBarras = ({ data }: { data: { label: string, value: number, color: string }[] }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div className="flex items-end gap-6 h-48 w-full px-4">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
          <div
            className="w-full rounded-t-2xl transition-all duration-700 ease-out group-hover:brightness-110 shadow-lg relative"
            style={{
              height: `${(d.value / max) * 100}%`,
              backgroundColor: d.color,
              minHeight: d.value > 0 ? '12px' : '2px'
            }}
          >
            {d.value > 0 && (
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-black text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {d.value}
              </span>
            )}
          </div>
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-tighter truncate w-full text-center">{d.label}</span>
        </div>
      ))}
    </div>
  );
};

// --- App Principal ---

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'vagas' | 'clientes' | 'usuarios' | 'financeiro'>('dashboard');

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('rec_u');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [vagas, setVagas] = useState<Vaga[]>(() => {
    const saved = localStorage.getItem('rec_v');
    return saved ? JSON.parse(saved) : [];
  });

  const [clientes, setClientes] = useState<Cliente[]>(() => {
    const saved = localStorage.getItem('rec_c');
    return saved ? JSON.parse(saved) : [];
  });

  const [candidatos, setCandidatos] = useState<Candidato[]>(() => {
    const saved = localStorage.getItem('rec_can');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('rec_u', JSON.stringify(users));
    localStorage.setItem('rec_v', JSON.stringify(vagas));
    localStorage.setItem('rec_c', JSON.stringify(clientes));
    localStorage.setItem('rec_can', JSON.stringify(candidatos));
  }, [users, vagas, clientes, candidatos]);

  const handleLogin = (role: Role) => {
    const user = users.find(u => u.role === role);
    if (user) setCurrentUser(user);
  };

  const handleCreateVaga = (data: any) => {
    setVagas(prev => [...prev, data]);
  };

  const handleUpdateVaga = (id: string, updates: Partial<Vaga>) => {
    setVagas(prev => prev.map(v => (v.id === id) ? { ...v, ...updates } : v));
  };

  const handleCreateCliente = (data: any) => {
    setClientes(prev => [...prev, data]);
  };

  const handleDeleteCliente = (id: string) => {
    setClientes(prev => prev.filter(c => c.id !== id));
  };

  const handleCreateUser = (data: any) => {
    const newUser = { ...data, id: Math.random().toString(36).substr(2, 9), status: UserStatus.ATIVO };
    setUsers(prev => [...prev, newUser]);
  };

  const handleManageCandidato = (action: 'add' | 'update' | 'delete', data: any) => {
    if (action === 'add') {
      const newCand = { ...data, id: Math.random().toString(36).substr(2, 9) };
      setCandidatos(prev => [...prev, newCand]);
    } else if (action === 'update') {
      setCandidatos(prev => prev.map(c => c.id === data.id ? { ...c, ...data } : c));
    } else if (action === 'delete') {
      setCandidatos(prev => prev.filter(c => c.id !== data.id));
    }
  };

  if (currentUser && currentUser.status === UserStatus.BLOQUEADO) {
    return (
      <div className="min-h-screen bg-[#1a2c38] flex items-center justify-center p-4">
        <div className="bg-white rounded-[60px] shadow-2xl p-16 max-w-lg w-full text-center border-t-[10px] border-red-500">
          <ShieldAlert size={64} className="text-red-500 mx-auto mb-10" />
          <h1 className="text-4xl font-black text-[#1a2c38] mb-6 tracking-tight">Licença Suspensa</h1>
          <p className="text-slate-500 mb-12 text-lg">Regularize suas faturas no <strong>Asaas</strong> para retomar as atividades.</p>
          <button onClick={() => setCurrentUser(null)} className="w-full bg-[#1a2c38] text-white py-6 rounded-3xl font-black shadow-xl">Sair da Sessão</button>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#1a2c38] flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-20%] w-[800px] h-[800px] bg-[#6b8c85]/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[80px]"></div>

                <div className="bg-white/95 backdrop-blur-xl rounded-[60px] shadow-2xl p-16 w-full max-w-xl relative z-10 border border-white/20">

                  <img src={LOGO_URL} alt="Recrutare" className="h-28 mx-auto mb-10 drop-shadow-2xl" />

                  <div className="text-center mb-12">

                    <h2 className="text-4xl font-black text-[#1a2c38] tracking-tighter">Portal de Acesso</h2>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[11px] mt-2">Selecione sua estação de trabalho</p>
          </div>
          <div className="space-y-4">
            <LoginCard icon={<ShieldAlert />} title="Diretoria Master" role={Role.ADMIN} onClick={handleLogin} color={COLORS.primary} />
            <LoginCard icon={<DollarSign />} title="Licenciado Hunter" role={Role.COMERCIAL} onClick={handleLogin} color={COLORS.secondary} />
            <LoginCard icon={<Users />} title="Licenciado Delivery" role={Role.RH} onClick={handleLogin} color={COLORS.accent} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-80 bg-[#1a2c38] text-white flex flex-col fixed h-full z-30 shadow-2xl">
        <div className="p-12"><img src={LOGO_URL} alt="Logo" className="h-18 brightness-0 invert" /></div>
        <nav className="flex-1 px-8 space-y-2">
          <SidebarLink active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutDashboard size={20} />} label="Painel Geral" />
          <SidebarLink active={activeTab === 'vagas'} onClick={() => setActiveTab('vagas')} icon={<Briefcase size={20} />} label="Pipeline de Vagas" />
          {(currentUser.role === Role.ADMIN || currentUser.role === Role.COMERCIAL) && (
            <SidebarLink active={activeTab === 'clientes'} onClick={() => setActiveTab('clientes')} icon={<Building2 size={20} />} label="Empresas Clientes" />
          )}
          {currentUser.role === Role.ADMIN && (
            <>
              <SidebarLink active={activeTab === 'financeiro'} onClick={() => setActiveTab('financeiro')} icon={<TrendingUp size={20} />} label="Financeiro & Splits" />
              <SidebarLink active={activeTab === 'usuarios'} onClick={() => setActiveTab('usuarios')} icon={<Users size={20} />} label="Licenciados" />
            </>
          )}
        </nav>
        <div className="p-10 bg-[#152530]">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6b8c85] to-[#1a2c38] flex items-center justify-center font-black text-white shadow-xl">{currentUser.name.charAt(0)}</div>
            <div className="flex-1 truncate">
              <p className="font-black text-sm text-white">{currentUser.name}</p>
              <p className="text-[10px] text-[#6b8c85] uppercase font-black tracking-widest mt-1">{currentUser.role === 'admin' ? 'Diretoria' : currentUser.role === 'comercial' ? 'Hunter' : 'Delivery'}</p>
            </div>
          </div>
          <button onClick={() => setCurrentUser(null)} className="w-full flex items-center justify-center gap-2 text-[11px] font-black uppercase text-slate-400 hover:text-white transition-all bg-white/5 py-4 rounded-2xl border border-white/5">
            <LogOut size={16} /> Encerrar Sessão
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-80 p-20 animate-in fade-in slide-in-from-right-4 duration-700">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'dashboard' && <DashboardView user={currentUser} vagas={vagas} />}
          {activeTab === 'vagas' && <VagasView user={currentUser} vagas={vagas} candidatos={candidatos} handleCreate={handleCreateVaga} updateVaga={handleUpdateVaga} handleManageCandidato={handleManageCandidato} clientes={clientes} />}
          {activeTab === 'clientes' && <ClientesView user={currentUser} clientes={clientes} handleCreate={handleCreateCliente} handleDelete={handleDeleteCliente} />}
          {activeTab === 'usuarios' && <UsuariosView users={users} setUsers={setUsers} handleCreateUser={handleCreateUser} />}
          {activeTab === 'financeiro' && <FinanceiroView vagas={vagas} />}
        </div>
      </main>
    </div>
  );
}

function LoginCard({ icon, title, role, onClick, color }: any) {
  return (
    <button onClick={() => onClick(role)} className="w-full flex items-center gap-6 p-8 border border-slate-100 rounded-[32px] hover:bg-slate-50 transition-all bg-white group shadow-sm hover:shadow-xl hover:translate-y-[-2px]">
      <div className="p-5 rounded-2xl group-hover:bg-[#1a2c38] group-hover:text-white transition-all" style={{ backgroundColor: `${color}10`, color: color }}>{icon}</div>
      <div className="text-left flex-1"><p className="font-black text-[#1a2c38] text-xl tracking-tight">{title}</p><p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-1">Acessar Estação</p></div>
    </button>
  );
}

function SidebarLink({ active, icon, label, onClick }: any) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-5 px-8 py-5 rounded-[24px] transition-all ${active ? 'bg-[#6b8c85] text-white font-black shadow-lg translate-x-1' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
      {icon} <span className="text-[14px] font-medium tracking-tight">{label}</span>
    </button>
  );
}

function DashboardView({ user, vagas }: any) {
  const stats = useMemo(() => {
    const finalizadas = vagas.filter((v: any) => v.status === JobStatus.FINALIZADA);
    const totalVolume = finalizadas.reduce((acc: any, v: any) => acc + (Number(v.valor) || 0), 0);

    const counts = {
      aberta: vagas.filter((v: any) => v.status === JobStatus.ABERTA).length,
      triagem: vagas.filter((v: any) => v.status === JobStatus.TRIAGEM).length,
      entrevistas: vagas.filter((v: any) => v.status === JobStatus.ENTREVISTAS).length,
      finalizada: finalizadas.length
    };

    let commission = 0;
    if (user.role === Role.ADMIN) commission = totalVolume * 0.2;
    if (user.role === Role.COMERCIAL) commission = totalVolume * 0.4;
    if (user.role === Role.RH) commission = totalVolume * 0.4;

    return {
      ativos: vagas.filter((v: any) => v.status !== JobStatus.FINALIZADA).length,
      sucesso: finalizadas.length,
      revenue: commission,
      counts
    };
  }, [vagas, user]);

  return (
    <div className="space-y-12">
      <h2 className="text-5xl font-black text-[#1a2c38] tracking-tighter">Minha Operação</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <StatCard title="Projetos Ativos" value={stats.ativos} icon={<Clock size={28} />} color={COLORS.purple} />
        <StatCard title="Total Finalizados" value={stats.sucesso} icon={<CheckCircle2 size={28} />} color={COLORS.accent} />
        <StatCard title={user.role === Role.ADMIN ? "Splits Recrutare (20%)" : "Minhas Comissões (40%)"} value={`R$ ${stats.revenue.toLocaleString('pt-BR')}`} icon={<Coins size={28} />} color={COLORS.primary} highlight />
      </div>

      <div className="bg-white p-12 rounded-[60px] border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h4 className="text-3xl font-black text-[#1a2c38] tracking-tight">Status do Pipeline</h4>
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1">Visão Geral de Jobs em Tempo Real</p>
          </div>
          <BarChart3 className="text-slate-200" size={32} />
        </div>
        <GraficoBarras data={[
          { label: 'Abertas', value: stats.counts.aberta, color: COLORS.secondary },
          { label: 'Triagem', value: stats.counts.triagem, color: COLORS.purple },
          { label: 'Entrevistas', value: stats.counts.entrevistas, color: COLORS.warning },
          { label: 'Sucesso', value: stats.counts.finalizada, color: COLORS.accent },
        ]} />
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, highlight }: any) {
  return (
    <div className={`p-12 rounded-[50px] transition-all duration-500 hover:shadow-2xl hover:translate-y-[-4px] border border-slate-100 ${highlight ? 'bg-[#1a2c38] text-white shadow-2xl' : 'bg-white shadow-sm'}`}>
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 shadow-lg`} style={{ backgroundColor: highlight ? COLORS.secondary : `${color}15`, color: highlight ? 'white' : color }}>{icon}</div>
      <p className="text-[11px] font-black uppercase tracking-widest mb-3 text-slate-400 opacity-80">{title}</p>
      <p className="text-4xl font-black tracking-tight">{value}</p>
    </div>
  );
}

function VagasView({ user, vagas, candidatos, handleCreate, updateVaga, handleManageCandidato, clientes }: any) {
  const [showForm, setShowForm] = useState(false);
  const [manageVaga, setManageVaga] = useState<Vaga | null>(null);

  const onSubmitNewVaga = (e: any) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const v = Number(fd.get('valor'));
    handleCreate({
      id: Math.random().toString(36).substr(2, 9),
      titulo: fd.get('titulo') as string,
      cliente_id: fd.get('cliente') as string,
      status: JobStatus.ABERTA,
      valor: v,
      comissao_comercial: v * 0.4,
      comissao_rh: v * 0.4,
      comissao_recrutare: v * 0.2,
      data_criacao: new Date().toISOString()
    });
    setShowForm(false);
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <h2 className="text-5xl font-black text-[#1a2c38] tracking-tighter">Pipeline de Vagas</h2>
        {(user.role === Role.ADMIN || user.role === Role.COMERCIAL) && (
          <button onClick={() => setShowForm(true)} className="bg-gradient-to-r from-[#1a2c38] to-[#6b8c85] text-white px-12 py-5 rounded-[32px] font-black flex items-center gap-4 shadow-xl hover:scale-105 transition-all"><PlusCircle size={24} /> Novo Job</button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {vagas.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-[60px] border border-dashed border-slate-200">
            <div className="bg-slate-50 w-24 h-24 rounded-[40px] flex items-center justify-center mx-auto mb-10"><Briefcase size={48} className="text-slate-200" /></div>
            <p className="text-slate-300 font-black text-xl uppercase tracking-[0.2em]">Sem projetos no pipeline</p>
          </div>
        ) : vagas.map((v: any) => (
          <div key={v.id} className="bg-white p-10 rounded-[45px] border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-2xl hover:border-slate-200 transition-all border-l-8" style={{ borderLeftColor: v.status === JobStatus.FINALIZADA ? COLORS.accent : v.status === JobStatus.ABERTA ? COLORS.secondary : COLORS.purple }}>
            <div className="flex items-center gap-10">
              <div className={`w-24 h-24 rounded-[35px] flex items-center justify-center transition-all ${v.status === JobStatus.FINALIZADA ? 'bg-green-50 text-green-500' : 'bg-slate-50 text-slate-400 group-hover:bg-[#1a2c38] group-hover:text-white'}`}>
                {v.status === JobStatus.FINALIZADA ? <CheckCircle2 size={40} /> : <Briefcase size={40} />}
              </div>
              <div>
                <div className="flex items-center gap-4 mb-2">
                  <h4 className="text-3xl font-black text-[#1a2c38] tracking-tighter">{v.titulo}</h4>
                  <span className={`text-[10px] font-black uppercase px-4 py-1.5 rounded-full border shadow-sm ${v.status === JobStatus.FINALIZADA ? 'bg-green-50 text-green-600 border-green-100' : 'bg-slate-50 text-slate-400 border-slate-100'}`}>
                    {v.status}
                  </span>
                </div>
                <div className="flex items-center gap-8">
                  <div className="flex items-center gap-2 text-slate-400 font-black text-[11px] uppercase tracking-widest">
                    <Users size={16} className="text-[#6b8c85]" /> {candidatos.filter((c: any) => c.vaga_id === v.id).length} mapeados
                  </div>
                  <div className="flex items-center gap-2 text-[#6b8c85] font-black text-[11px] uppercase tracking-widest bg-[#6b8c85]/5 px-4 py-2 rounded-2xl border border-[#6b8c85]/10">
                    <DollarSign size={14} /> R$ {Number(v.valor).toLocaleString('pt-BR')} (Fee Total)
                  </div>
                </div>
              </div>
            </div>
            {(user.role === Role.ADMIN || user.role === Role.RH) && (
              <button
                onClick={() => setManageVaga(v)}
                className="bg-[#1a2c38] text-white px-10 py-6 rounded-[28px] shadow-lg hover:scale-105 hover:bg-[#6b8c85] transition-all font-black text-sm uppercase flex items-center gap-3 active:scale-95"
              >
                <Activity size={20} /> Painel Delivery
              </button>
            )}
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-[#1a2c38]/95 backdrop-blur-3xl z-[80] flex items-center justify-center p-8 animate-in fade-in zoom-in-95 duration-500">
          <div className="bg-white rounded-[60px] p-20 w-full max-w-2xl shadow-2xl relative">
            <h3 className="text-4xl font-black mb-12 text-[#1a2c38] tracking-tighter">Abertura de Nova Posição</h3>
            <form onSubmit={onSubmitNewVaga} className="grid grid-cols-2 gap-8">
              <div className="col-span-2 space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Cargo / Nome do Projeto</label>
                <input name="titulo" required className="w-full p-7 bg-slate-50 rounded-[30px] outline-none font-bold text-lg border border-transparent focus:bg-white focus:border-slate-100 transition-all" placeholder="Ex: Diretor Comercial" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Empresa Solicitante</label>
                <select name="cliente" required className="w-full p-7 bg-slate-50 rounded-[30px] outline-none font-bold text-lg appearance-none">
                  <option value="">Selecione...</option>
                  {clientes.map((c: any) => <option key={c.id} value={c.id}>{c.nome_fantasia}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Valor do Fee (R$)</label>
                <input name="valor" type="number" required className="w-full p-7 bg-slate-50 rounded-[30px] outline-none font-bold text-lg" placeholder="Ex: 20000" />
              </div>
              <div className="col-span-2 flex justify-end gap-8 mt-12 pt-10 border-t">
                <button type="button" onClick={() => setShowForm(false)} className="px-10 py-7 font-black text-slate-300 hover:text-red-500 transition-colors uppercase tracking-widest text-[11px]">Cancelar</button>
                <button type="submit" className="bg-[#1a2c38] text-white px-16 py-7 rounded-[30px] font-black shadow-xl hover:translate-y-[-2px] transition-all">GERAR JOB</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {manageVaga && (
        <RHManageModal
          vaga={manageVaga}
          candidatos={candidatos.filter((c: any) => c.vaga_id === manageVaga.id)}
          onClose={() => setManageVaga(null)}
          updateVaga={updateVaga}
          handleManageCandidato={handleManageCandidato}
        />
      )}
    </div>
  );
}

function RHManageModal({ vaga, candidatos, onClose, updateVaga, handleManageCandidato }: any) {
  const [showAddCand, setShowAddCand] = useState(false);

  const onAddCandidateSubmit = (e: any) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    handleManageCandidato('add', {
      vaga_id: vaga.id,
      nome: fd.get('nome') as string,
      email: fd.get('email') as string,
      status: CandidatoStatus.TRIAGEM
    });
    setShowAddCand(false);
  };

  return (
    <div className="fixed inset-0 bg-[#1a2c38]/98 backdrop-blur-3xl z-[90] flex items-center justify-center p-8 animate-in fade-in duration-300">
      <div className="bg-white rounded-[70px] p-16 w-full max-w-7xl shadow-2xl max-h-[96vh] overflow-hidden flex flex-col border border-white/20">
        <div className="flex justify-between items-center mb-12 border-b border-slate-50 pb-10">
          <div className="flex items-center gap-10">
            <div className="w-24 h-24 bg-[#6b8c85]/10 text-[#6b8c85] rounded-[40px] flex items-center justify-center shadow-inner"><Activity size={48} /></div>
            <div>
              <h3 className="text-5xl font-black text-[#1a2c38] tracking-tighter mb-2">{vaga.titulo}</h3>
              <p className="text-slate-300 font-bold uppercase tracking-[0.3em] text-[12px] flex items-center gap-3">
                <Target size={16} /> Workflow Central de Operação
              </p>
            </div>
          </div>
          <button onClick={onClose} className="bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 p-8 rounded-[35px] transition-all font-black text-sm uppercase shadow-sm">Fechar Painel</button>
        </div>

        <div className="flex-1 overflow-y-auto pr-6 space-y-20 custom-scrollbar">
          <div className="space-y-8">
            <div className="flex justify-between items-center px-4">
              <h4 className="font-black text-[#1a2c38] uppercase tracking-[0.3em] text-xs">Status do Pipeline</h4>
            </div>
            <div className="grid grid-cols-4 gap-6">
              {[JobStatus.ABERTA, JobStatus.TRIAGEM, JobStatus.ENTREVISTAS, JobStatus.FINALIZADA].map((status) => (
                <button
                  key={status}
                  onClick={() => updateVaga(vaga.id, { status })}
                  className={`text-center p-8 rounded-[35px] border-2 transition-all font-black text-sm uppercase tracking-widest ${vaga.status === status ? 'bg-[#1a2c38] border-[#1a2c38] text-white shadow-xl' : 'bg-slate-50 border-transparent text-slate-300 hover:border-slate-200'}`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-10">
              <div className="flex items-center gap-6 px-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-2xl flex items-center justify-center shadow-sm"><ClipboardList size={24} /></div>
                <h4 className="text-2xl font-black text-[#1a2c38] uppercase tracking-[0.1em]">Parecer Técnico</h4>
              </div>
              <textarea
                defaultValue={vaga.parecer_tecnico}
                onBlur={(e) => updateVaga(vaga.id, { parecer_tecnico: e.target.value })}
                className="w-full bg-slate-50 border-2 border-slate-50 p-12 rounded-[50px] outline-none font-bold text-slate-600 resize-none min-h-[350px] focus:bg-white focus:border-slate-100 transition-all text-xl"
                placeholder="Detalhes críticos do processo..."
              />
            </div>

            <div className="space-y-10">
              <div className="flex justify-between items-center px-4">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-pink-50 text-pink-500 rounded-2xl flex items-center justify-center shadow-sm"><Users size={24} /></div>
                  <h4 className="text-2xl font-black text-[#1a2c38] uppercase tracking-[0.1em]">Candidatos</h4>
                </div>
                <button onClick={() => setShowAddCand(true)} className="bg-gradient-to-br from-[#6b8c85] to-[#1a2c38] text-white px-8 py-4 rounded-[24px] font-black text-[11px] uppercase shadow-lg hover:scale-105 transition-all">
                  + Novo Talento
                </button>
              </div>

              <div className="space-y-6">
                {candidatos.length === 0 ? (
                  <div className="text-center py-24 bg-slate-50 rounded-[60px] border-2 border-dashed border-slate-100 flex flex-col items-center">
                    <UserX className="text-slate-200 mb-6" size={64} />
                    <p className="text-slate-300 font-black uppercase text-[12px] tracking-[0.3em]">Aguardando Talentos</p>
                  </div>
                ) : candidatos.map((cand: any) => (
                  <div key={cand.id} className="bg-white border border-slate-100 p-8 rounded-[40px] shadow-sm flex items-center justify-between group">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-slate-50 text-[#1a2c38] rounded-2xl flex items-center justify-center font-black text-xl shadow-inner group-hover:bg-[#1a2c38] group-hover:text-white transition-all">{cand.nome.charAt(0)}</div>
                      <div>
                        <p className="font-black text-[#1a2c38] text-xl tracking-tight leading-none mb-1">{cand.nome}</p>
                        <p className="text-[#6b8c85] font-black text-[10px] uppercase tracking-[0.2em]">{cand.status}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <select
                        value={cand.status}
                        onChange={(e) => handleManageCandidato('update', { ...cand, status: e.target.value })}
                        className="text-[10px] p-3 bg-slate-50 rounded-xl border-none font-black uppercase tracking-widest text-slate-500"
                      >
                        {Object.values(CandidatoStatus).map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <button onClick={() => handleManageCandidato('delete', cand)} className="p-3 bg-slate-50 text-slate-300 hover:text-red-500 rounded-xl transition-all"><Trash2 size={20} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showAddCand && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xl z-[100] flex items-center justify-center p-8 animate-in zoom-in-95 duration-200">
          <div className="bg-white rounded-[60px] p-16 w-full max-w-lg shadow-2xl relative">
            <h5 className="text-3xl font-black mb-10 text-[#1a2c38]">Novo Talento</h5>
            <form onSubmit={onAddCandidateSubmit} className="space-y-6">
              <input name="nome" required className="w-full p-6 bg-slate-50 rounded-[25px] outline-none font-bold text-lg" placeholder="Nome Completo" />
              <input name="email" required className="w-full p-6 bg-slate-50 rounded-[25px] outline-none font-bold text-lg" placeholder="E-mail" />
              <div className="flex justify-end gap-6 pt-8">
                <button type="button" onClick={() => setShowAddCand(false)} className="px-6 py-4 font-black text-slate-300 uppercase text-[12px] tracking-widest">Cancelar</button>
                <button type="submit" className="bg-[#1a2c38] text-white px-10 py-4 rounded-[22px] font-black shadow-xl">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function ClientesView({ user, clientes, handleCreate, handleDelete }: any) {
  const [showModal, setShowModal] = useState(false);
  const onSubmit = (e: any) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    handleCreate({ id: Math.random().toString(36).substr(2, 9), nome_fantasia: fd.get('nome') as string, cnpj: fd.get('cnpj') as string, contato_nome: fd.get('contato') as string });
    setShowModal(false);
  };
  return (
    <div className="space-y-16">
      <div className="flex justify-between items-end">
        <h2 className="text-5xl font-black text-[#1a2c38] tracking-tighter">Base de Empresas</h2>
        <button onClick={() => setShowModal(true)} className="bg-gradient-to-r from-[#1a2c38] to-[#6b8c85] text-white px-12 py-5 rounded-[32px] font-black flex items-center gap-4 shadow-xl hover:scale-105 transition-all"><UserPlus size={24} /> Novo Parceiro</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {clientes.map((c: any) => (
          <div key={c.id} className="bg-white p-14 rounded-[60px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all relative group overflow-hidden">
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-12">
                <div className="p-6 bg-[#6b8c85]/5 text-[#6b8c85] rounded-[28px] shadow-inner"><Building2 size={32} /></div>
                {user.role === Role.ADMIN && (
                  <button onClick={() => handleDelete(c.id)} className="text-slate-100 hover:text-red-500 p-2 transition-colors"><Trash2 size={24} /></button>
                )}
              </div>
              <h4 className="text-3xl font-black text-[#1a2c38] mb-2 tracking-tight">{c.nome_fantasia}</h4>
              <p className="text-slate-300 font-bold uppercase text-[10px] tracking-[0.4em] mb-12">{c.cnpj}</p>
              <div className="mt-auto pt-8 border-t border-slate-50 flex items-center gap-4 text-slate-400 font-bold text-[13px] uppercase tracking-widest">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shadow-sm"><Users size={16} /></div> {c.contato_nome}
              </div>
            </div>
            <div className="absolute bottom-[-60px] right-[-60px] text-slate-50/10 group-hover:text-slate-50 transition-colors duration-1000"><Building2 size={220} /></div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-[#1a2c38]/95 backdrop-blur-3xl z-[80] flex items-center justify-center p-8 animate-in zoom-in-95 duration-300">
          <div className="bg-white rounded-[60px] p-20 w-full max-w-2xl shadow-2xl relative border border-white/20">
            <h3 className="text-4xl font-black mb-12 text-[#1a2c38] tracking-tighter">Cadastrar Parceiro</h3>
            <form onSubmit={onSubmit} className="grid grid-cols-2 gap-8">
              <div className="col-span-2 space-y-2">
                <label className="text-[11px] font-black uppercase text-slate-400 ml-6 tracking-widest">Identificação da Empresa</label>
                <input name="nome" required className="w-full p-8 bg-slate-50 rounded-[35px] outline-none font-bold text-xl border border-transparent focus:bg-white focus:border-slate-100 transition-all shadow-inner" placeholder="Nome Fantasia" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase text-slate-400 ml-6 tracking-widest">CNPJ</label>
                <input name="cnpj" required className="w-full p-8 bg-slate-50 rounded-[35px] outline-none font-bold text-xl border border-transparent focus:bg-white focus:border-slate-100 transition-all shadow-inner" placeholder="00.000.000/0000-00" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase text-slate-400 ml-6 tracking-widest">Responsável Comercial</label>
                <input name="contato" required className="w-full p-8 bg-slate-50 rounded-[35px] outline-none font-bold text-xl border border-transparent focus:bg-white focus:border-slate-100 transition-all shadow-inner" placeholder="Ponto Focal RH" />
              </div>
              <div className="col-span-2 flex justify-end gap-10 mt-14 pt-12 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="px-12 py-8 font-black text-slate-300 text-[12px] tracking-widest uppercase hover:text-red-500">Cancelar</button>
                <button type="submit" className="bg-[#1a2c38] text-white px-20 py-8 rounded-[35px] font-black shadow-xl hover:translate-y-[-4px] active:scale-95 transition-all">CADASTRAR EMPRESA</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function UsuariosView({ users, setUsers, handleCreateUser }: any) {
  const [showAddModal, setShowAddModal] = useState(false);

  const toggleStatus = (id: string) => {
    setUsers((prev: any) => prev.map((u: any) => u.id === id ? { ...u, status: u.status === UserStatus.ATIVO ? UserStatus.BLOQUEADO : UserStatus.ATIVO } : u));
  };

  const onUserSubmit = (e: any) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    handleCreateUser({
      name: fd.get('name') as string,
      email: fd.get('email') as string,
      role: fd.get('role') as Role
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-16">
      <div className="flex justify-between items-end">
        <h2 className="text-5xl font-black text-[#1a2c38] tracking-tighter">Licenciados Ativos</h2>
        <button onClick={() => setShowAddModal(true)} className="bg-gradient-to-r from-[#1a2c38] to-[#6b8c85] text-white px-12 py-5 rounded-[32px] font-black flex items-center gap-4 shadow-xl hover:scale-105 transition-all"><UserPlus size={24} /> Novo Licenciado</button>
      </div>

      <div className="bg-white rounded-[70px] border border-slate-100 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-16 py-10 text-[11px] font-black uppercase text-slate-400 tracking-[0.3em]">Operador</th>
              <th className="px-16 py-10 text-[11px] font-black uppercase text-slate-400 tracking-[0.3em]">Tipo Licença</th>
              <th className="px-16 py-10 text-[11px] font-black uppercase text-slate-400 tracking-[0.3em] text-right">Governança</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-slate-600">
            {users.map((u: any) => (
              <tr key={u.id}>
                <td className="px-16 py-14">
                  <p className="font-black text-3xl text-[#1a2c38] tracking-tighter mb-2">{u.name}</p>
                  <p className="text-slate-300 font-bold text-[13px] uppercase tracking-widest">{u.email}</p>
                </td>
                <td className="px-16 py-14">
                  <span className="uppercase text-[11px] font-black text-white bg-[#1a2c38] px-6 py-2.5 rounded-2xl tracking-[0.2em] shadow-md">{u.role}</span>
                </td>
                <td className="px-16 py-14 text-right">
                  <button onClick={() => toggleStatus(u.id)} className={`px-10 py-5 rounded-[22px] font-black text-[12px] uppercase tracking-[0.1em] shadow-xl transition-all active:scale-95 ${u.status === UserStatus.ATIVO ? 'bg-red-50 text-red-500 hover:bg-red-500 hover:text-white' : 'bg-emerald-50 text-emerald-500 hover:bg-emerald-500 hover:text-white'}`}>
                    {u.status === UserStatus.ATIVO ? 'Suspender' : 'Ativar'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-[#1a2c38]/95 backdrop-blur-3xl z-[80] flex items-center justify-center p-8 animate-in zoom-in-95 duration-300">
          <div className="bg-white rounded-[60px] p-20 w-full max-w-2xl shadow-2xl relative border border-white/20">
            <h3 className="text-4xl font-black mb-12 text-[#1a2c38] tracking-tighter">Cadastrar Licenciado</h3>
            <form onSubmit={onUserSubmit} className="grid grid-cols-2 gap-8">
              <div className="col-span-2 space-y-2">
                <label className="text-[11px] font-black uppercase text-slate-400 ml-6 tracking-widest">Nome Completo</label>
                <input name="name" required className="w-full p-8 bg-slate-50 rounded-[35px] outline-none font-bold text-xl border border-transparent focus:bg-white focus:border-slate-100 transition-all shadow-inner" placeholder="Ex: João Silva" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase text-slate-400 ml-6 tracking-widest">E-mail de Operação</label>
                <input name="email" type="email" required className="w-full p-8 bg-slate-50 rounded-[35px] outline-none font-bold text-xl border border-transparent focus:bg-white focus:border-slate-100 transition-all shadow-inner" placeholder="exemplo@recrutare.com" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase text-slate-400 ml-6 tracking-widest">Função na Rede</label>
                <select name="role" required className="w-full p-8 bg-slate-50 rounded-[35px] outline-none font-bold text-xl appearance-none">
                  <option value={Role.COMERCIAL}>Licenciado Hunter (Comercial)</option>
                  <option value={Role.RH}>Licenciado Delivery (Recrutamento)</option>
                  <option value={Role.ADMIN}>Diretoria Master</option>
                </select>
              </div>
              <div className="col-span-2 flex justify-end gap-10 mt-14 pt-12 border-t">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-12 py-8 font-black text-slate-300 text-[12px] tracking-widest uppercase hover:text-red-500">Cancelar</button>
                <button type="submit" className="bg-[#1a2c38] text-white px-20 py-8 rounded-[35px] font-black shadow-xl hover:translate-y-[-4px] active:scale-95 transition-all">CONCLUIR CADASTRO</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function FinanceiroView({ vagas }: any) {
  const finished = vagas.filter((v: any) => v.status === JobStatus.FINALIZADA);
  const total = finished.reduce((acc: any, v: any) => acc + (Number(v.valor) || 0), 0);
  const split20 = total * 0.2, split40 = total * 0.4;

  return (
    <div className="space-y-16 animate-in slide-in-from-bottom-8 duration-700">
      <h2 className="text-5xl font-black text-[#1a2c38] tracking-tighter">Fluxo de Caixa & Tesouraria</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="bg-gradient-to-br from-[#1a2c38] to-[#152530] p-12 rounded-[60px] text-white shadow-2xl relative overflow-hidden group border border-white/5">
          <div className="relative z-10">
            <p className="text-[#6b8c85] font-black uppercase tracking-[0.4em] text-[10px] mb-6">Volume Bruto 100%</p>
            <p className="text-5xl font-black tracking-tighter">R$ {total.toLocaleString('pt-BR')}</p>
          </div>
          <DollarSign className="absolute right-[-30px] bottom-[-30px] text-white/5 w-48 h-48 group-hover:scale-110 transition-transform duration-1000" />
        </div>
        <SplitCard title="Royalty Recrutare (20%)" value={split20} color={COLORS.secondary} />
        <SplitCard title="Comissão Hunter (40%)" value={split40} color={COLORS.purple} />
        <SplitCard title="Comissão Delivery (40%)" value={split40} color={COLORS.pink} />
      </div>

      <div className="bg-white rounded-[70px] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
        <div className="p-12 border-b border-slate-50 bg-slate-50/50">
          <h4 className="text-2xl font-black text-[#1a2c38] tracking-tight">Jobs Liquidados</h4>
        </div>
        <div className="divide-y divide-slate-50 overflow-y-auto max-h-[300px]">
          {finished.length === 0 ? (
            <div className="p-12 text-center text-slate-300 font-black uppercase text-[12px] tracking-widest">Aguardando Encerramentos</div>
          ) : finished.map((v: any) => (
            <div key={v.id} className="p-10 hover:bg-slate-50/50 transition-all flex justify-between items-center group">
              <div>
                <p className="font-black text-xl text-[#1a2c38] mb-1">{v.titulo}</p>
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Faturado via Asaas</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-[#6b8c85]">R$ {(Number(v.valor) * 0.8).toLocaleString('pt-BR')}</p>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Split de Parceiros</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SplitCard({ title, value, color }: any) {
  return (
    <div className="bg-white p-12 rounded-[60px] border border-slate-100 shadow-sm hover:shadow-2xl hover:translate-y-[-4px] transition-all group border-b-[10px]" style={{ borderBottomColor: color }}>
      <p className="text-slate-300 font-black uppercase tracking-[0.2em] text-[10px] mb-6 group-hover:text-[#6b8c85] transition-colors">{title}</p>
      <p className="text-4xl font-black text-[#1a2c38] tracking-tighter">R$ {value.toLocaleString('pt-BR')}</p>
    </div>
  );
}
