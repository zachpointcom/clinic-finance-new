import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface DbClient {
  id: string;
  nom: string;
  prenom: string;
  date_naissance: string | null;
  sexe: 'M' | 'F';
  telephone: string;
  email: string | null;
  adresse: string | null;
  profession: string | null;
  groupe_sanguin: string | null;
  allergies: string | null;
  antecedents: string | null;
  date_inscription: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbPersonnel {
  id: string;
  nom: string;
  prenom: string;
  poste: string;
  specialite: string | null;
  telephone: string;
  email: string;
  adresse: string | null;
  date_embauche: string;
  salaire: number;
  statut: 'actif' | 'conge' | 'inactif';
  created_at: string;
  updated_at: string;
}

export interface DbSoin {
  id: string;
  client_id: string;
  acte_code: string;
  acte_name: string;
  tarif: number;
  personnel_id: string;
  date: string;
  heure: string;
  notes: string | null;
  statut: 'en_attente' | 'en_cours' | 'termine' | 'annule';
  paye: boolean;
  created_at: string;
  updated_at: string;
}

export interface DbAbonnement {
  id: string;
  client_id: string;
  type: string;
  date_debut: string;
  date_fin: string;
  montant: number;
  paye: boolean;
  statut: 'actif' | 'expire' | 'suspendu';
  created_at: string;
  updated_at: string;
}

export interface DbPaiement {
  id: string;
  reference: string;
  type: 'soin' | 'abonnement' | 'autre';
  client_id: string | null;
  description: string;
  montant: number;
  date: string;
  mode_paiement: 'especes' | 'mobile_money' | 'carte' | 'virement';
  recu: boolean;
  created_at: string;
}

export interface DbTransaction {
  id: string;
  type: 'entree' | 'sortie';
  categorie: string;
  description: string;
  montant: number;
  date: string;
  reference: string;
  created_at: string;
}

export interface DbStock {
  id: string;
  nom: string;
  categorie: string;
  quantite: number;
  unite: string;
  prix_unitaire: number;
  seuil_alerte: number;
  fournisseur: string | null;
  date_ajout: string;
  created_at: string;
  updated_at: string;
}

export interface DbMouvementStock {
  id: string;
  stock_id: string;
  type: 'entree' | 'sortie';
  quantite: number;
  motif: string;
  date: string;
  utilisateur: string;
  created_at: string;
}

export interface DbRendezVous {
  id: string;
  client_id: string;
  personnel_id: string;
  date: string;
  heure: string;
  duree: number;
  motif: string;
  statut: 'planifie' | 'confirme' | 'en_cours' | 'termine' | 'annule';
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbUtilisateur {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: 'admin' | 'agent';
  telephone: string;
  date_creation: string;
  actif: boolean;
  created_at: string;
  updated_at: string;
}
