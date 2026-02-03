export type AccountType = 'LDAP' | 'Локальная';

export interface LabelTag {
  text: string;
}

export interface Account {
  id: string;
  labels: LabelTag[];
  type: AccountType;
  login: string;
  password: string | null;
}

export interface AccountFormData {
  labelsInput: string;
  type: AccountType;
  login: string;
  password: string;
}

export interface ValidationErrors {
  login: boolean;
  password: boolean;
}
