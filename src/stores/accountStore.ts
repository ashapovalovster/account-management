import { defineStore } from 'pinia';
import type { Account } from '../types/account';
import { ref, computed } from 'vue';

export const useAccountStore = defineStore('accounts', () => {
  // State
  const accounts = ref<Account[]>([]);

  // Getters (если нужны)
  const getAccountById = computed(() => (id: string) => {
    return accounts.value.find(a => a.id === id);
  });

  // Actions
  const addAccount = (account: Account) => {
    accounts.value.push(account);
  };

  const updateAccount = (id: string, account: Account) => {
    const index = accounts.value.findIndex(a => a.id === id);
    if (index !== -1) {
      accounts.value[index] = account;
    }
  };

  const deleteAccount = (id: string) => {
    accounts.value = accounts.value.filter(a => a.id !== id);
  };

  return {
    // State
    accounts,
    
    // Getters
    getAccountById,
    
    // Actions
    addAccount,
    updateAccount,
    deleteAccount,
  };
}, {
  // Опции плагина persist остаются здесь
  persist: {
    key: 'accounts',
    storage: localStorage,
  },
});