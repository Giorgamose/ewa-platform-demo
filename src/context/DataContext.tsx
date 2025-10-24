import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Employee, Transaction, Employer } from '../types';
import {
  mockEmployees,
  mockEmployer,
  loadEmployeeProfile,
  saveEmployeeProfile,
  loadTransactions,
  saveTransactions,
  initializeDemoData,
} from '../utils/mockData';

interface DataContextType {
  employeeProfile: Employee | null;
  transactions: Transaction[];
  employer: Employer;
  updateEmployeeProfile: (profile: Employee) => void;
  addTransaction: (transaction: Transaction) => void;
  refreshData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [employeeProfile, setEmployeeProfile] = useState<Employee | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [employer] = useState<Employer>(mockEmployer);

  useEffect(() => {
    initializeDemoData();
    loadData();
  }, []);

  const loadData = () => {
    const profile = loadEmployeeProfile();
    const txns = loadTransactions();

    if (profile) {
      setEmployeeProfile(profile);
    } else {
      // Set default employee profile
      const defaultProfile = mockEmployees[0];
      setEmployeeProfile(defaultProfile);
      saveEmployeeProfile(defaultProfile);
    }

    setTransactions(txns);
  };

  const updateEmployeeProfile = (profile: Employee) => {
    setEmployeeProfile(profile);
    saveEmployeeProfile(profile);
  };

  const addTransaction = (transaction: Transaction) => {
    const updatedTransactions = [transaction, ...transactions];
    setTransactions(updatedTransactions);
    saveTransactions(updatedTransactions);
  };

  const refreshData = () => {
    loadData();
  };

  return (
    <DataContext.Provider
      value={{
        employeeProfile,
        transactions,
        employer,
        updateEmployeeProfile,
        addTransaction,
        refreshData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
}
