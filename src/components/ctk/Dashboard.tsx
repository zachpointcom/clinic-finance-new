import React from 'react';
import { 
  Users, UserPlus, Stethoscope, Dumbbell, CreditCard, 
  TrendingUp, Calendar, Package, ArrowUpRight, ArrowDownRight,
  Clock, CheckCircle, AlertCircle
} from 'lucide-react';
import { formatMontant } from '@/lib/ctk-data';

interface DashboardProps {
  stats: {
    totalClients: number;
    totalPersonnel: number;
    soinsAujourdhui: number;
    rdvAujourdhui: number;
    revenusJour: number;
    revenusSemaine: number;
    revenusMois: number;
    abonnementsActifs: number;
    stocksAlerte: number;
  };
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Clients',
      value: stats.totalClients,
      icon: UserPlus,
      color: 'from-blue-500 to-blue-600',
      change: '+12%',
      positive: true
    },
    {
      title: 'Personnel Actif',
      value: stats.totalPersonnel,
      icon: Users,
      color: 'from-purple-500 to-purple-600',
      change: '+2',
      positive: true
    },
    {
      title: "Soins Aujourd'hui",
      value: stats.soinsAujourdhui,
      icon: Stethoscope,
      color: 'from-green-500 to-green-600',
      change: '+5',
      positive: true
    },
    {
      title: "RDV Aujourd'hui",
      value: stats.rdvAujourdhui,
      icon: Calendar,
      color: 'from-orange-500 to-orange-600',
      change: '8 restants',
      positive: true
    },
    {
      title: 'Revenus du Jour',
      value: formatMontant(stats.revenusJour),
      icon: CreditCard,
      color: 'from-emerald-500 to-emerald-600',
      change: '+18%',
      positive: true
    },
    {
      title: 'Revenus Semaine',
      value: formatMontant(stats.revenusSemaine),
      icon: TrendingUp,
      color: 'from-cyan-500 to-cyan-600',
      change: '+25%',
      positive: true
    },
    {
      title: 'Abonnements Gym',
      value: stats.abonnementsActifs,
      icon: Dumbbell,
      color: 'from-pink-500 to-pink-600',
      change: '+8',
      positive: true
    },
    {
      title: 'Stocks en Alerte',
      value: stats.stocksAlerte,
      icon: Package,
      color: 'from-red-500 to-red-600',
      change: 'À réapprovisionner',
      positive: false
    },
  ];

  const recentActivities = [
    { type: 'soin', client: 'Amadou Diallo', action: 'Consultation terminée', time: 'Il y a 10 min', status: 'success' },
    { type: 'paiement', client: 'Marie Kouassi', action: 'Paiement reçu - 7,500 FCFA', time: 'Il y a 25 min', status: 'success' },
    { type: 'rdv', client: 'Ibrahim Traoré', action: 'Nouveau rendez-vous planifié', time: 'Il y a 45 min', status: 'pending' },
    { type: 'abonnement', client: 'Fatou Bamba', action: 'Abonnement Gym renouvelé', time: 'Il y a 1h', status: 'success' },
    { type: 'stock', client: 'Système', action: 'Alerte stock: Huile de massage', time: 'Il y a 2h', status: 'warning' },
  ];

  const upcomingAppointments = [
    { client: 'Kouadio Jean', heure: '09:00', type: 'Consultation', kine: 'Dr. Koné' },
    { client: 'Yao Sylvie', heure: '10:30', type: 'Massage', kine: 'M. Bamba' },
    { client: 'Aka Pierre', heure: '11:00', type: 'Rééducation', kine: 'Dr. Koné' },
    { client: 'Brou Ange', heure: '14:00', type: 'Kiné respiratoire', kine: 'M. Bamba' },
    { client: 'Konan Marie', heure: '15:30', type: 'Traumatisme', kine: 'Dr. Koné' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Tableau de Bord</h1>
          <p className="text-gray-500 mt-1">Bienvenue au Centre de Traitement en Kinésithérapie</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 bg-white px-4 py-2 rounded-lg shadow-sm">
          <Clock className="w-4 h-4" />
          <span>{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-5 border border-gray-100">
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center text-sm ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.positive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  <span>{stat.change}</span>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-green-600" />
            Activités Récentes
          </h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`p-2 rounded-full ${
                  activity.status === 'success' ? 'bg-green-100' :
                  activity.status === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                }`}>
                  {activity.status === 'success' ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : activity.status === 'warning' ? (
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                  ) : (
                    <Clock className="w-4 h-4 text-blue-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800">{activity.client}</p>
                  <p className="text-sm text-gray-500 truncate">{activity.action}</p>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-green-600" />
            Rendez-vous du Jour
          </h2>
          <div className="space-y-3">
            {upcomingAppointments.map((rdv, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-gradient-to-r from-gray-50 to-white border border-gray-100 hover:border-green-200 transition-colors">
                <div className="text-center bg-green-600 text-white px-3 py-2 rounded-lg min-w-[60px]">
                  <span className="text-sm font-bold">{rdv.heure}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 truncate">{rdv.client}</p>
                  <p className="text-sm text-gray-500">{rdv.type}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-400">{rdv.kine}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue Chart Placeholder */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-600" />
          Aperçu des Revenus - Janvier 2026
        </h2>
        <div className="h-64 flex items-end justify-between gap-2 px-4">
          {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day, index) => {
            const heights = [65, 80, 45, 90, 75, 55, 40];
            return (
              <div key={day} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-gradient-to-t from-green-600 to-green-400 rounded-t-lg transition-all hover:from-green-500 hover:to-green-300"
                  style={{ height: `${heights[index]}%` }}
                />
                <span className="text-xs text-gray-500">{day}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-gray-600">Revenus quotidiens</span>
          </div>
          <div className="text-gray-600">
            Total semaine: <span className="font-semibold text-green-600">{formatMontant(stats.revenusSemaine)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
