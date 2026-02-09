import React, { useState, useEffect } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { useDatabase } from '@/hooks/useDatabase';
import { Menu, Bell, Search, User, Database, Wifi, WifiOff, Loader2 } from 'lucide-react';

// Import all components
import Sidebar from './ctk/Sidebar';
import LoginPage from './ctk/LoginPage';
import Dashboard from './ctk/Dashboard';
import ClientsPage from './ctk/ClientsPage';
import PersonnelPage from './ctk/PersonnelPage';
import KinesitherapiePage from './ctk/KinesitherapiePage';
import GymPage from './ctk/GymPage';
import PaiementsPage from './ctk/PaiementsPage';
import FinancePage from './ctk/FinancePage';
import StocksPage from './ctk/StocksPage';
import RendezVousPage from './ctk/RendezVousPage';
import StatistiquesPage from './ctk/StatistiquesPage';
import UtilisateursPage from './ctk/UtilisateursPage';

// Import data types
import { 
  Client, Personnel, Soin, AbonnementClient, Paiement, 
  Transaction, Stock, MouvementStock, RendezVous, User as UserType,
  generateId
} from '@/lib/ctk-data';

const AppLayout: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const isMobile = useIsMobile();

  // Use database hook
  const db = useDatabase();

  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'admin' | 'agent'>('agent');
  
  // Navigation state
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Calculate dashboard stats
  const dashboardStats = {
    totalClients: db.clients.length,
    totalPersonnel: db.personnel.filter(p => p.statut === 'actif').length,
    soinsAujourdhui: db.soins.filter(s => s.date === new Date().toISOString().split('T')[0]).length,
    rdvAujourdhui: db.rendezvous.filter(r => r.date === new Date().toISOString().split('T')[0]).length,
    revenusJour: db.paiements
      .filter(p => p.date === new Date().toISOString().split('T')[0])
      .reduce((sum, p) => sum + p.montant, 0),
    revenusSemaine: db.paiements.reduce((sum, p) => sum + p.montant, 0),
    revenusMois: db.paiements.reduce((sum, p) => sum + p.montant, 0),
    abonnementsActifs: db.abonnements.filter(a => a.statut === 'actif').length,
    stocksAlerte: db.stocks.filter(s => s.quantite <= s.seuilAlerte).length
  };

  const handleLogin = (role: 'admin' | 'agent') => {
    setUserRole(role);
    setIsLoggedIn(true);
    setCurrentPage('dashboard'); // 🔥 forcer l’arrivée sur le dashboard
  };


  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole('agent');
    setCurrentPage('dashboard');
  };

  // Wrapper functions for state setters that use database operations
  const setClients = (updater: React.SetStateAction<Client[]>) => {
    // This is handled by the database hook
  };

  const handleClientAdd = async (client: Client) => {
    await db.addClient(client);
  };

  const handleClientUpdate = async (client: Client) => {
    await db.updateClient(client);
  };

  const handleClientDelete = async (id: string) => {
    await db.deleteClient(id);
  };

  const handlePersonnelAdd = async (p: Personnel) => {
    await db.addPersonnel(p);
  };

  const handlePersonnelUpdate = async (p: Personnel) => {
    await db.updatePersonnel(p);
  };

  const handlePersonnelDelete = async (id: string) => {
    await db.deletePersonnel(id);
  };

  const handleSoinAdd = async (soin: Soin) => {
    await db.addSoin(soin);
  };

  const handleSoinUpdate = async (soin: Soin) => {
    await db.updateSoin(soin);
  };

  const handleAbonnementAdd = async (abo: AbonnementClient) => {
    await db.addAbonnement(abo);
  };

  const handleAbonnementUpdate = async (abo: AbonnementClient) => {
    await db.updateAbonnement(abo);
  };

  const handlePaiementAdd = async (paiement: Paiement) => {
    await db.addPaiement(paiement);
  };

  const handlePaiementUpdate = async (paiement: Paiement) => {
    await db.updatePaiement(paiement);
  };

  const handleTransactionAdd = async (transaction: Transaction) => {
    await db.addTransaction(transaction);
  };

  const handleStockAdd = async (stock: Stock) => {
    await db.addStock(stock);
  };

  const handleStockUpdate = async (stock: Stock) => {
    await db.updateStock(stock);
  };

  const handleStockDelete = async (id: string) => {
    await db.deleteStock(id);
  };

  const handleMouvementAdd = async (mouvement: MouvementStock) => {
    await db.addMouvement(mouvement);
  };

  const handleRendezvousAdd = async (rdv: RendezVous) => {
    await db.addRendezvous(rdv);
  };

  const handleRendezvousUpdate = async (rdv: RendezVous) => {
    await db.updateRendezvous(rdv);
  };

  const handleRendezvousDelete = async (id: string) => {
    await db.deleteRendezvous(id);
  };

  const handleUtilisateurAdd = async (user: UserType) => {
    await db.addUtilisateur(user);
  };

  const handleUtilisateurUpdate = async (user: UserType) => {
    await db.updateUtilisateur(user);
  };

  const handleUtilisateurDelete = async (id: string) => {
    await db.deleteUtilisateur(id);
  };

  // Show loading screen
  if (db.loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block p-4 bg-gray-800/50 rounded-full mb-4 backdrop-blur-sm border border-green-500/30">
            <img 
              src="https://d64gsuwffb70l.cloudfront.net/696faca652fe36008fa92531_1768926542042_42a9b869.png"
              alt="CTK Logo"
              className="w-24 h-24"
            />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">CTK</h1>
          <p className="text-green-400 mb-4">Centre de Traitement en Kinésithérapie</p>
          <div className="flex items-center justify-center gap-2 text-gray-400">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Chargement des données...</span>
          </div>
        </div>
      </div>
    );
  }

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Render current page content
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard stats={dashboardStats} />;
      case 'clients':
        return (
          <ClientsPage 
            clients={db.clients} 
            onAdd={handleClientAdd}
            onUpdate={handleClientUpdate}
            onDelete={handleClientDelete}
            userRole={userRole} 
          />
        );
      case 'personnel':
        return (
          <PersonnelPage 
            personnel={db.personnel} 
            onAdd={handlePersonnelAdd}
            onUpdate={handlePersonnelUpdate}
            onDelete={handlePersonnelDelete}
            userRole={userRole} 
          />
        );
      case 'kinesitherapie':
        return (
          <KinesitherapiePage 
            soins={db.soins} 
            onAddSoin={handleSoinAdd}
            onUpdateSoin={handleSoinUpdate}
            clients={db.clients} 
            personnel={db.personnel}
            userRole={userRole}
          />
        );
      case 'gym':
        return (
          <GymPage 
            abonnements={db.abonnements} 
            onAdd={handleAbonnementAdd}
            onUpdate={handleAbonnementUpdate}
            clients={db.clients}
            userRole={userRole}
          />
        );
      case 'paiements':
        return (
          <PaiementsPage 
            paiements={db.paiements}
            onAddPaiement={handlePaiementAdd}
            onUpdatePaiement={handlePaiementUpdate}
            soins={db.soins}
            onUpdateSoin={handleSoinUpdate}
            abonnements={db.abonnements}
            onUpdateAbonnement={handleAbonnementUpdate}
            userRole={userRole}
          />
        );
      case 'finance':
        return (
          <FinancePage 
            transactions={db.transactions}
            onAdd={handleTransactionAdd}
            userRole={userRole}
          />
        );
      case 'stocks':
        return (
          <StocksPage 
            stocks={db.stocks}
            onAddStock={handleStockAdd}
            onUpdateStock={handleStockUpdate}
            onDeleteStock={handleStockDelete}
            mouvements={db.mouvements}
            onAddMouvement={handleMouvementAdd}
            userRole={userRole}
          />
        );
      case 'rendezvous':
        return (
          <RendezVousPage 
            rendezvous={db.rendezvous}
            onAdd={handleRendezvousAdd}
            onUpdate={handleRendezvousUpdate}
            onDelete={handleRendezvousDelete}
            clients={db.clients}
            personnel={db.personnel}
            userRole={userRole}
          />
        );
      case 'statistiques':
        return (
          <StatistiquesPage 
            clients={db.clients}
            personnel={db.personnel}
            soins={db.soins}
            abonnements={db.abonnements}
            paiements={db.paiements}
            transactions={db.transactions}
            rendezvous={db.rendezvous}
          />
        );
      case 'utilisateurs':
        return (
          <UtilisateursPage 
            utilisateurs={db.utilisateurs}
            onAdd={handleUtilisateurAdd}
            onUpdate={handleUtilisateurUpdate}
            onDelete={handleUtilisateurDelete}
          />
        );
      default:
        return <Dashboard stats={dashboardStats} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
        userRole={userRole}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
              >
                <Menu className="w-5 h-5 text-gray-600" />
              </button>
              <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-2 w-64">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="bg-transparent border-none outline-none text-sm text-gray-600 w-full"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Database connection indicator */}
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                db.isConnected 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {db.isConnected ? (
                  <>
                    <Database className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Base de données connectée</span>
                    <Wifi className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <Database className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Mode hors ligne</span>
                    <WifiOff className="w-3.5 h-3.5" />
                  </>
                )}
              </div>

              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold ${
                  userRole === 'admin' ? 'bg-yellow-500' : 'bg-blue-500'
                }`}>
                  <User className="w-5 h-5" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-800">
                    {userRole === 'admin' ? 'Administrateur' : 'Agent'}
                  </p>
                  <p className="text-xs text-gray-500">CTK</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {renderPage()}
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-100 bg-white px-6 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© 2026 CTK - Centre de Traitement en Kinésithérapie. Tous droits réservés.</p>
            <div className="flex items-center gap-4">
              <span>Version 1.0</span>
              <span>|</span>
              <span>Support: support@ctk.ci</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AppLayout;
