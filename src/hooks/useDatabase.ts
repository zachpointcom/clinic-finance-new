import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Client, Personnel, Soin, AbonnementClient, Paiement, 
  Transaction, Stock, MouvementStock, RendezVous, User,
  SAMPLE_CLIENTS, SAMPLE_PERSONNEL
} from '@/lib/ctk-data';

// Helper to convert database format to app format
const dbToClient = (db: any): Client => ({
  id: db.id,
  nom: db.nom,
  prenom: db.prenom,
  dateNaissance: db.date_naissance || '',
  sexe: db.sexe,
  telephone: db.telephone,
  email: db.email || '',
  adresse: db.adresse || '',
  profession: db.profession || '',
  groupeSanguin: db.groupe_sanguin || '',
  allergies: db.allergies || '',
  antecedents: db.antecedents || '',
  dateInscription: db.date_inscription,
  notes: db.notes || ''
});

const clientToDb = (client: Client) => ({
  id: client.id,
  nom: client.nom,
  prenom: client.prenom,
  date_naissance: client.dateNaissance || null,
  sexe: client.sexe,
  telephone: client.telephone,
  email: client.email || null,
  adresse: client.adresse || null,
  profession: client.profession || null,
  groupe_sanguin: client.groupeSanguin || null,
  allergies: client.allergies || null,
  antecedents: client.antecedents || null,
  date_inscription: client.dateInscription,
  notes: client.notes || null
});

const dbToPersonnel = (db: any): Personnel => ({
  id: db.id,
  nom: db.nom,
  prenom: db.prenom,
  poste: db.poste,
  specialite: db.specialite || '',
  telephone: db.telephone,
  email: db.email,
  adresse: db.adresse || '',
  dateEmbauche: db.date_embauche,
  salaire: db.salaire,
  statut: db.statut
});

const personnelToDb = (p: Personnel) => ({
  id: p.id,
  nom: p.nom,
  prenom: p.prenom,
  poste: p.poste,
  specialite: p.specialite || null,
  telephone: p.telephone,
  email: p.email,
  adresse: p.adresse || null,
  date_embauche: p.dateEmbauche,
  salaire: p.salaire,
  statut: p.statut
});

const dbToSoin = (db: any, clients: Client[], personnel: Personnel[]): Soin => {
  const client = clients.find(c => c.id === db.client_id);
  const kine = personnel.find(p => p.id === db.personnel_id);
  return {
    id: db.id,
    clientId: db.client_id,
    clientNom: client ? `${client.prenom} ${client.nom}` : 'Inconnu',
    acteCode: db.acte_code,
    acteName: db.acte_name,
    tarif: db.tarif,
    personnelId: db.personnel_id,
    personnelNom: kine ? `${kine.prenom} ${kine.nom}` : 'Inconnu',
    date: db.date,
    heure: db.heure,
    notes: db.notes || '',
    statut: db.statut,
    paye: db.paye
  };
};

const soinToDb = (s: Soin) => ({
  id: s.id,
  client_id: s.clientId,
  acte_code: s.acteCode,
  acte_name: s.acteName,
  tarif: s.tarif,
  personnel_id: s.personnelId,
  date: s.date,
  heure: s.heure,
  notes: s.notes || null,
  statut: s.statut,
  paye: s.paye
});

const dbToAbonnement = (db: any, clients: Client[]): AbonnementClient => {
  const client = clients.find(c => c.id === db.client_id);
  return {
    id: db.id,
    clientId: db.client_id,
    clientNom: client ? `${client.prenom} ${client.nom}` : 'Inconnu',
    type: db.type,
    dateDebut: db.date_debut,
    dateFin: db.date_fin,
    montant: db.montant,
    paye: db.paye,
    statut: db.statut
  };
};

const abonnementToDb = (a: AbonnementClient) => ({
  id: a.id,
  client_id: a.clientId,
  type: a.type,
  date_debut: a.dateDebut,
  date_fin: a.dateFin,
  montant: a.montant,
  paye: a.paye,
  statut: a.statut
});

const dbToPaiement = (db: any, clients: Client[]): Paiement => {
  const client = clients.find(c => c.id === db.client_id);
  return {
    id: db.id,
    reference: db.reference,
    type: db.type,
    clientId: db.client_id || '',
    clientNom: client ? `${client.prenom} ${client.nom}` : db.client_nom || 'Inconnu',
    description: db.description,
    montant: db.montant,
    date: db.date,
    modePaiement: db.mode_paiement,
    recu: db.recu
  };
};

const paiementToDb = (p: Paiement) => ({
  id: p.id,
  reference: p.reference,
  type: p.type,
  client_id: p.clientId || null,
  client_nom: p.clientNom,
  description: p.description,
  montant: p.montant,
  date: p.date,
  mode_paiement: p.modePaiement,
  recu: p.recu
});

const dbToTransaction = (db: any): Transaction => ({
  id: db.id,
  type: db.type,
  categorie: db.categorie,
  description: db.description,
  montant: db.montant,
  date: db.date,
  reference: db.reference
});

const transactionToDb = (t: Transaction) => ({
  id: t.id,
  type: t.type,
  categorie: t.categorie,
  description: t.description,
  montant: t.montant,
  date: t.date,
  reference: t.reference
});

const dbToStock = (db: any): Stock => ({
  id: db.id,
  nom: db.nom,
  categorie: db.categorie,
  quantite: db.quantite,
  unite: db.unite,
  prixUnitaire: db.prix_unitaire,
  seuilAlerte: db.seuil_alerte,
  fournisseur: db.fournisseur || '',
  dateAjout: db.date_ajout
});

const stockToDb = (s: Stock) => ({
  id: s.id,
  nom: s.nom,
  categorie: s.categorie,
  quantite: s.quantite,
  unite: s.unite,
  prix_unitaire: s.prixUnitaire,
  seuil_alerte: s.seuilAlerte,
  fournisseur: s.fournisseur || null,
  date_ajout: s.dateAjout
});

const dbToMouvement = (db: any, stocks: Stock[]): MouvementStock => {
  const stock = stocks.find(s => s.id === db.stock_id);
  return {
    id: db.id,
    stockId: db.stock_id,
    stockNom: stock?.nom || 'Inconnu',
    type: db.type,
    quantite: db.quantite,
    motif: db.motif,
    date: db.date,
    utilisateur: db.utilisateur
  };
};

const mouvementToDb = (m: MouvementStock) => ({
  id: m.id,
  stock_id: m.stockId,
  type: m.type,
  quantite: m.quantite,
  motif: m.motif,
  date: m.date,
  utilisateur: m.utilisateur
});

const dbToRendezVous = (db: any, clients: Client[], personnel: Personnel[]): RendezVous => {
  const client = clients.find(c => c.id === db.client_id);
  const kine = personnel.find(p => p.id === db.personnel_id);
  return {
    id: db.id,
    clientId: db.client_id,
    clientNom: client ? `${client.prenom} ${client.nom}` : 'Inconnu',
    personnelId: db.personnel_id,
    personnelNom: kine ? `${kine.prenom} ${kine.nom}` : 'Inconnu',
    date: db.date,
    heure: db.heure,
    duree: db.duree,
    motif: db.motif,
    statut: db.statut,
    notes: db.notes || ''
  };
};

const rendezVousToDb = (r: RendezVous) => ({
  id: r.id,
  client_id: r.clientId,
  personnel_id: r.personnelId,
  date: r.date,
  heure: r.heure,
  duree: r.duree,
  motif: r.motif,
  statut: r.statut,
  notes: r.notes || null
});

const dbToUtilisateur = (db: any): User => ({
  id: db.id,
  nom: db.nom,
  prenom: db.prenom,
  email: db.email,
  role: db.role,
  telephone: db.telephone,
  dateCreation: db.date_creation,
  actif: db.actif
});

const utilisateurToDb = (u: User) => ({
  id: u.id,
  nom: u.nom,
  prenom: u.prenom,
  email: u.email,
  role: u.role,
  telephone: u.telephone,
  date_creation: u.dateCreation,
  actif: u.actif
});

// Main database hook
export function useDatabase() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  
  // Data states
  const [clients, setClients] = useState<Client[]>([]);
  const [personnel, setPersonnel] = useState<Personnel[]>([]);
  const [soins, setSoins] = useState<Soin[]>([]);
  const [abonnements, setAbonnements] = useState<AbonnementClient[]>([]);
  const [paiements, setPaiements] = useState<Paiement[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [mouvements, setMouvements] = useState<MouvementStock[]>([]);
  const [rendezvous, setRendezvous] = useState<RendezVous[]>([]);
  const [utilisateurs, setUtilisateurs] = useState<User[]>([]);

  // Check connection and load initial data
  useEffect(() => {
    const initDatabase = async () => {
      try {
        setLoading(true);
        
        // Test connection
        const { error: testError } = await supabase.from('clients').select('count').limit(1);
        
        if (testError) {
          console.log('Database not connected, using local storage');
          setIsConnected(false);
          loadFromLocalStorage();
        } else {
          setIsConnected(true);
          await loadAllData();
        }
      } catch (err) {
        console.error('Database init error:', err);
        setIsConnected(false);
        loadFromLocalStorage();
      } finally {
        setLoading(false);
      }
    };

    initDatabase();
  }, []);

  // Load from local storage as fallback
  const loadFromLocalStorage = () => {
    try {
      const storedClients = localStorage.getItem('ctk_clients');
      const storedPersonnel = localStorage.getItem('ctk_personnel');
      const storedSoins = localStorage.getItem('ctk_soins');
      const storedAbonnements = localStorage.getItem('ctk_abonnements');
      const storedPaiements = localStorage.getItem('ctk_paiements');
      const storedTransactions = localStorage.getItem('ctk_transactions');
      const storedStocks = localStorage.getItem('ctk_stocks');
      const storedMouvements = localStorage.getItem('ctk_mouvements');
      const storedRendezvous = localStorage.getItem('ctk_rendezvous');
      const storedUtilisateurs = localStorage.getItem('ctk_utilisateurs');

      setClients(storedClients ? JSON.parse(storedClients) : SAMPLE_CLIENTS);
      setPersonnel(storedPersonnel ? JSON.parse(storedPersonnel) : SAMPLE_PERSONNEL);
      setSoins(storedSoins ? JSON.parse(storedSoins) : getDefaultSoins());
      setAbonnements(storedAbonnements ? JSON.parse(storedAbonnements) : getDefaultAbonnements());
      setPaiements(storedPaiements ? JSON.parse(storedPaiements) : getDefaultPaiements());
      setTransactions(storedTransactions ? JSON.parse(storedTransactions) : getDefaultTransactions());
      setStocks(storedStocks ? JSON.parse(storedStocks) : getDefaultStocks());
      setMouvements(storedMouvements ? JSON.parse(storedMouvements) : []);
      setRendezvous(storedRendezvous ? JSON.parse(storedRendezvous) : getDefaultRendezvous());
      setUtilisateurs(storedUtilisateurs ? JSON.parse(storedUtilisateurs) : getDefaultUtilisateurs());
    } catch (err) {
      console.error('Error loading from localStorage:', err);
      // Use default data
      setClients(SAMPLE_CLIENTS);
      setPersonnel(SAMPLE_PERSONNEL);
      setSoins(getDefaultSoins());
      setAbonnements(getDefaultAbonnements());
      setPaiements(getDefaultPaiements());
      setTransactions(getDefaultTransactions());
      setStocks(getDefaultStocks());
      setMouvements([]);
      setRendezvous(getDefaultRendezvous());
      setUtilisateurs(getDefaultUtilisateurs());
    }
  };

  // Save to local storage
  const saveToLocalStorage = useCallback((key: string, data: any) => {
    try {
      localStorage.setItem(`ctk_${key}`, JSON.stringify(data));
    } catch (err) {
      console.error('Error saving to localStorage:', err);
    }
  }, []);

  // Load all data from Supabase
  const loadAllData = async () => {
    try {
      // Load clients
      const { data: clientsData } = await supabase.from('clients').select('*').order('created_at', { ascending: false });
      const loadedClients = clientsData?.map(dbToClient) || [];
      setClients(loadedClients);

      // Load personnel
      const { data: personnelData } = await supabase.from('personnel').select('*').order('created_at', { ascending: false });
      const loadedPersonnel = personnelData?.map(dbToPersonnel) || [];
      setPersonnel(loadedPersonnel);

      // Load soins
      const { data: soinsData } = await supabase.from('soins').select('*').order('date', { ascending: false });
      const loadedSoins = soinsData?.map(s => dbToSoin(s, loadedClients, loadedPersonnel)) || [];
      setSoins(loadedSoins);

      // Load abonnements
      const { data: abonnementsData } = await supabase.from('abonnements').select('*').order('date_debut', { ascending: false });
      const loadedAbonnements = abonnementsData?.map(a => dbToAbonnement(a, loadedClients)) || [];
      setAbonnements(loadedAbonnements);

      // Load paiements
      const { data: paiementsData } = await supabase.from('paiements').select('*').order('date', { ascending: false });
      const loadedPaiements = paiementsData?.map(p => dbToPaiement(p, loadedClients)) || [];
      setPaiements(loadedPaiements);

      // Load transactions
      const { data: transactionsData } = await supabase.from('transactions').select('*').order('date', { ascending: false });
      const loadedTransactions = transactionsData?.map(dbToTransaction) || [];
      setTransactions(loadedTransactions);

      // Load stocks
      const { data: stocksData } = await supabase.from('stocks').select('*').order('nom');
      const loadedStocks = stocksData?.map(dbToStock) || [];
      setStocks(loadedStocks);

      // Load mouvements
      const { data: mouvementsData } = await supabase.from('mouvements_stock').select('*').order('date', { ascending: false });
      const loadedMouvements = mouvementsData?.map(m => dbToMouvement(m, loadedStocks)) || [];
      setMouvements(loadedMouvements);

      // Load rendezvous
      const { data: rendezvousData } = await supabase.from('rendezvous').select('*').order('date', { ascending: false });
      const loadedRendezvous = rendezvousData?.map(r => dbToRendezVous(r, loadedClients, loadedPersonnel)) || [];
      setRendezvous(loadedRendezvous);

      // Load utilisateurs
      const { data: utilisateursData } = await supabase.from('utilisateurs').select('*').order('date_creation', { ascending: false });
      const loadedUtilisateurs = utilisateursData?.map(dbToUtilisateur) || [];
      setUtilisateurs(loadedUtilisateurs);

    } catch (err) {
      console.error('Error loading data from Supabase:', err);
      setError('Erreur lors du chargement des données');
    }
  };

  // CRUD operations for Clients
  const addClient = useCallback(async (client: Client) => {
    if (isConnected) {
      const { error } = await supabase.from('clients').insert(clientToDb(client));
      if (error) {
        console.error('Error adding client:', error);
        throw error;
      }
    }
    setClients(prev => {
      const updated = [...prev, client];
      if (!isConnected) saveToLocalStorage('clients', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const updateClient = useCallback(async (client: Client) => {
    if (isConnected) {
      const { error } = await supabase.from('clients').update(clientToDb(client)).eq('id', client.id);
      if (error) {
        console.error('Error updating client:', error);
        throw error;
      }
    }
    setClients(prev => {
      const updated = prev.map(c => c.id === client.id ? client : c);
      if (!isConnected) saveToLocalStorage('clients', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const deleteClient = useCallback(async (id: string) => {
    if (isConnected) {
      const { error } = await supabase.from('clients').delete().eq('id', id);
      if (error) {
        console.error('Error deleting client:', error);
        throw error;
      }
    }
    setClients(prev => {
      const updated = prev.filter(c => c.id !== id);
      if (!isConnected) saveToLocalStorage('clients', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  // CRUD operations for Personnel
  const addPersonnel = useCallback(async (p: Personnel) => {
    if (isConnected) {
      const { error } = await supabase.from('personnel').insert(personnelToDb(p));
      if (error) throw error;
    }
    setPersonnel(prev => {
      const updated = [...prev, p];
      if (!isConnected) saveToLocalStorage('personnel', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const updatePersonnel = useCallback(async (p: Personnel) => {
    if (isConnected) {
      const { error } = await supabase.from('personnel').update(personnelToDb(p)).eq('id', p.id);
      if (error) throw error;
    }
    setPersonnel(prev => {
      const updated = prev.map(item => item.id === p.id ? p : item);
      if (!isConnected) saveToLocalStorage('personnel', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const deletePersonnel = useCallback(async (id: string) => {
    if (isConnected) {
      const { error } = await supabase.from('personnel').delete().eq('id', id);
      if (error) throw error;
    }
    setPersonnel(prev => {
      const updated = prev.filter(p => p.id !== id);
      if (!isConnected) saveToLocalStorage('personnel', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  // CRUD operations for Soins
  const addSoin = useCallback(async (soin: Soin) => {
    if (isConnected) {
      const { error } = await supabase.from('soins').insert(soinToDb(soin));
      if (error) throw error;
    }
    setSoins(prev => {
      const updated = [...prev, soin];
      if (!isConnected) saveToLocalStorage('soins', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const updateSoin = useCallback(async (soin: Soin) => {
    if (isConnected) {
      const { error } = await supabase.from('soins').update(soinToDb(soin)).eq('id', soin.id);
      if (error) throw error;
    }
    setSoins(prev => {
      const updated = prev.map(s => s.id === soin.id ? soin : s);
      if (!isConnected) saveToLocalStorage('soins', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const deleteSoin = useCallback(async (id: string) => {
    if (isConnected) {
      const { error } = await supabase.from('soins').delete().eq('id', id);
      if (error) throw error;
    }
    setSoins(prev => {
      const updated = prev.filter(s => s.id !== id);
      if (!isConnected) saveToLocalStorage('soins', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  // CRUD operations for Abonnements
  const addAbonnement = useCallback(async (abo: AbonnementClient) => {
    if (isConnected) {
      const { error } = await supabase.from('abonnements').insert(abonnementToDb(abo));
      if (error) throw error;
    }
    setAbonnements(prev => {
      const updated = [...prev, abo];
      if (!isConnected) saveToLocalStorage('abonnements', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const updateAbonnement = useCallback(async (abo: AbonnementClient) => {
    if (isConnected) {
      const { error } = await supabase.from('abonnements').update(abonnementToDb(abo)).eq('id', abo.id);
      if (error) throw error;
    }
    setAbonnements(prev => {
      const updated = prev.map(a => a.id === abo.id ? abo : a);
      if (!isConnected) saveToLocalStorage('abonnements', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const deleteAbonnement = useCallback(async (id: string) => {
    if (isConnected) {
      const { error } = await supabase.from('abonnements').delete().eq('id', id);
      if (error) throw error;
    }
    setAbonnements(prev => {
      const updated = prev.filter(a => a.id !== id);
      if (!isConnected) saveToLocalStorage('abonnements', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  // CRUD operations for Paiements
  const addPaiement = useCallback(async (paiement: Paiement) => {
    if (isConnected) {
      const { error } = await supabase.from('paiements').insert(paiementToDb(paiement));
      if (error) throw error;
    }
    setPaiements(prev => {
      const updated = [...prev, paiement];
      if (!isConnected) saveToLocalStorage('paiements', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const updatePaiement = useCallback(async (paiement: Paiement) => {
    if (isConnected) {
      const { error } = await supabase.from('paiements').update(paiementToDb(paiement)).eq('id', paiement.id);
      if (error) throw error;
    }
    setPaiements(prev => {
      const updated = prev.map(p => p.id === paiement.id ? paiement : p);
      if (!isConnected) saveToLocalStorage('paiements', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  // CRUD operations for Transactions
  const addTransaction = useCallback(async (transaction: Transaction) => {
    if (isConnected) {
      const { error } = await supabase.from('transactions').insert(transactionToDb(transaction));
      if (error) throw error;
    }
    setTransactions(prev => {
      const updated = [...prev, transaction];
      if (!isConnected) saveToLocalStorage('transactions', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  // CRUD operations for Stocks
  const addStock = useCallback(async (stock: Stock) => {
    if (isConnected) {
      const { error } = await supabase.from('stocks').insert(stockToDb(stock));
      if (error) throw error;
    }
    setStocks(prev => {
      const updated = [...prev, stock];
      if (!isConnected) saveToLocalStorage('stocks', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const updateStock = useCallback(async (stock: Stock) => {
    if (isConnected) {
      const { error } = await supabase.from('stocks').update(stockToDb(stock)).eq('id', stock.id);
      if (error) throw error;
    }
    setStocks(prev => {
      const updated = prev.map(s => s.id === stock.id ? stock : s);
      if (!isConnected) saveToLocalStorage('stocks', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const deleteStock = useCallback(async (id: string) => {
    if (isConnected) {
      const { error } = await supabase.from('stocks').delete().eq('id', id);
      if (error) throw error;
    }
    setStocks(prev => {
      const updated = prev.filter(s => s.id !== id);
      if (!isConnected) saveToLocalStorage('stocks', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  // CRUD operations for Mouvements
  const addMouvement = useCallback(async (mouvement: MouvementStock) => {
    if (isConnected) {
      const { error } = await supabase.from('mouvements_stock').insert(mouvementToDb(mouvement));
      if (error) throw error;
    }
    setMouvements(prev => {
      const updated = [...prev, mouvement];
      if (!isConnected) saveToLocalStorage('mouvements', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  // CRUD operations for Rendezvous
  const addRendezvous = useCallback(async (rdv: RendezVous) => {
    if (isConnected) {
      const { error } = await supabase.from('rendezvous').insert(rendezVousToDb(rdv));
      if (error) throw error;
    }
    setRendezvous(prev => {
      const updated = [...prev, rdv];
      if (!isConnected) saveToLocalStorage('rendezvous', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const updateRendezvous = useCallback(async (rdv: RendezVous) => {
    if (isConnected) {
      const { error } = await supabase.from('rendezvous').update(rendezVousToDb(rdv)).eq('id', rdv.id);
      if (error) throw error;
    }
    setRendezvous(prev => {
      const updated = prev.map(r => r.id === rdv.id ? rdv : r);
      if (!isConnected) saveToLocalStorage('rendezvous', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const deleteRendezvous = useCallback(async (id: string) => {
    if (isConnected) {
      const { error } = await supabase.from('rendezvous').delete().eq('id', id);
      if (error) throw error;
    }
    setRendezvous(prev => {
      const updated = prev.filter(r => r.id !== id);
      if (!isConnected) saveToLocalStorage('rendezvous', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  // CRUD operations for Utilisateurs
  const addUtilisateur = useCallback(async (user: User) => {
    if (isConnected) {
      const { error } = await supabase.from('utilisateurs').insert(utilisateurToDb(user));
      if (error) throw error;
    }
    setUtilisateurs(prev => {
      const updated = [...prev, user];
      if (!isConnected) saveToLocalStorage('utilisateurs', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const updateUtilisateur = useCallback(async (user: User) => {
    if (isConnected) {
      const { error } = await supabase.from('utilisateurs').update(utilisateurToDb(user)).eq('id', user.id);
      if (error) throw error;
    }
    setUtilisateurs(prev => {
      const updated = prev.map(u => u.id === user.id ? user : u);
      if (!isConnected) saveToLocalStorage('utilisateurs', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  const deleteUtilisateur = useCallback(async (id: string) => {
    if (isConnected) {
      const { error } = await supabase.from('utilisateurs').delete().eq('id', id);
      if (error) throw error;
    }
    setUtilisateurs(prev => {
      const updated = prev.filter(u => u.id !== id);
      if (!isConnected) saveToLocalStorage('utilisateurs', updated);
      return updated;
    });
  }, [isConnected, saveToLocalStorage]);

  return {
    // State
    loading,
    error,
    isConnected,
    
    // Data
    clients,
    personnel,
    soins,
    abonnements,
    paiements,
    transactions,
    stocks,
    mouvements,
    rendezvous,
    utilisateurs,
    
    // Client operations
    addClient,
    updateClient,
    deleteClient,
    
    // Personnel operations
    addPersonnel,
    updatePersonnel,
    deletePersonnel,
    
    // Soin operations
    addSoin,
    updateSoin,
    deleteSoin,
    
    // Abonnement operations
    addAbonnement,
    updateAbonnement,
    deleteAbonnement,
    
    // Paiement operations
    addPaiement,
    updatePaiement,
    
    // Transaction operations
    addTransaction,
    
    // Stock operations
    addStock,
    updateStock,
    deleteStock,
    
    // Mouvement operations
    addMouvement,
    
    // Rendezvous operations
    addRendezvous,
    updateRendezvous,
    deleteRendezvous,
    
    // Utilisateur operations
    addUtilisateur,
    updateUtilisateur,
    deleteUtilisateur,
    
    // Reload data
    reloadData: loadAllData
  };
}

// Default data functions
function getDefaultSoins(): Soin[] {
  return [
    {
      id: '1',
      clientId: '1',
      clientNom: 'Amadou Diallo',
      acteCode: 'R000',
      acteName: 'Consultation',
      tarif: 3000,
      personnelId: '1',
      personnelNom: 'Dr. Fatou Koné',
      date: new Date().toISOString().split('T')[0],
      heure: '09:00',
      notes: 'Première consultation',
      statut: 'termine',
      paye: false  // Changé à false pour permettre le paiement
    },
    {
      id: '2',
      clientId: '2',
      clientNom: 'Marie Kouassi',
      acteCode: 'R001',
      acteName: 'Artroses simple',
      tarif: 7500,
      personnelId: '2',
      personnelNom: 'Moussa Bamba',
      date: new Date().toISOString().split('T')[0],
      heure: '10:00',
      notes: 'Séance de rééducation',
      statut: 'en_cours',
      paye: false  // Non payé pour démonstration
    }
  ];
}

function getDefaultAbonnements(): AbonnementClient[] {
  return [
    {
      id: '1',
      clientId: '1',
      clientNom: 'Amadou Diallo',
      type: 'Mensuel',
      dateDebut: '2026-01-01',
      dateFin: '2026-01-31',
      montant: 15000,
      paye: true,
      statut: 'actif'
    },
    {
      id: '2',
      clientId: '3',
      clientNom: 'Ibrahim Traoré',
      type: 'Trimestriel',
      dateDebut: '2026-02-01',
      dateFin: '2026-05-01',
      montant: 40000,
      paye: false,  // Non payé pour démonstration
      statut: 'actif'
    }
  ];
}

function getDefaultPaiements(): Paiement[] {
  return [
    {
      id: '1',
      reference: 'CTK-20260120-ABC12',
      type: 'soin',
      clientId: '1',
      clientNom: 'Amadou Diallo',
      description: 'Soin: Consultation',
      montant: 3000,
      date: new Date().toISOString().split('T')[0],
      modePaiement: 'especes',
      recu: true
    }
  ];
}

function getDefaultTransactions(): Transaction[] {
  return [
    {
      id: '1',
      type: 'entree',
      categorie: 'Soins kinésithérapie',
      description: 'Revenus soins',
      montant: 150000,
      date: new Date().toISOString().split('T')[0],
      reference: 'TRX-ABC123'
    }
  ];
}

function getDefaultStocks(): Stock[] {
  return [
    {
      id: '1',
      nom: 'Huile de massage',
      categorie: 'Huiles et crèmes',
      quantite: 15,
      unite: 'litre',
      prixUnitaire: 5000,
      seuilAlerte: 5,
      fournisseur: 'Pharma Plus',
      dateAjout: '2026-01-01'
    },
    {
      id: '2',
      nom: 'Bandes élastiques',
      categorie: 'Équipements médicaux',
      quantite: 3,
      unite: 'boîte',
      prixUnitaire: 15000,
      seuilAlerte: 5,
      fournisseur: 'MediSupply',
      dateAjout: '2026-01-01'
    }
  ];
}

function getDefaultRendezvous(): RendezVous[] {
  return [
    {
      id: '1',
      clientId: '1',
      clientNom: 'Amadou Diallo',
      personnelId: '1',
      personnelNom: 'Dr. Fatou Koné',
      date: new Date().toISOString().split('T')[0],
      heure: '09:00',
      duree: 30,
      motif: 'Consultation initiale',
      statut: 'planifie',
      notes: ''
    }
  ];
}

function getDefaultUtilisateurs(): User[] {
  return [
    {
      id: '1',
      nom: 'Admin',
      prenom: 'CTK',
      email: 'admin@ctk.ci',
      role: 'admin',
      telephone: '+225 07 00 00 00 00',
      dateCreation: '2024-01-01',
      actif: true
    },
    {
      id: '2',
      nom: 'Agent',
      prenom: 'CTK',
      email: 'agent@ctk.ci',
      role: 'agent',
      telephone: '+225 05 00 00 00 00',
      dateCreation: '2024-01-01',
      actif: true
    }
  ];
}
