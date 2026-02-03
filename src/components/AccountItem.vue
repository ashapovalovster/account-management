<template>
  <div class="row mb-2">

    <div class="col-4">
      <input
        v-model="formData.labelsInput"
        type="text"
        maxlength="50"
        class="w-100 form-control"
        placeholder="метка1;метка2;метка3"
        @blur="handleBlur"
      />
    </div>

    <div class="col-2">
      <select class="w-100 form-select" v-model="formData.type" @change="handleTypeChange">
        <option value="LDAP">LDAP</option>
        <option value="Локальная">Локальная</option>
      </select>
    </div>

    <div class="col-2" :class="{ 'col-5': !isLocalType }">
      <input
        class="w-100 form-control"
        v-model="formData.login"
        type="text"
        maxlength="100"
        :class="{ 'is-invalid': errors.login }"
        @blur="handleBlur"
        @input="validateForm"
      />
    </div>

    <div v-if="isLocalType" class="col-3">
      <input
        class="w-100 form-control"
        v-model="formData.password"
        type="password"
        maxlength="100"
        :class="{ 'is-invalid': errors.password }"
        @blur="handleBlur"
        @input="validateForm"
      />
    </div>

    <div class="col-1 text-end">
      <button class="btn btn-danger" @click="handleDelete" title="Удалить учетную запись">
        <svg id="Layer_1" width="16px" height="16px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" data-name="Layer 1"><path fill="#fff" d="m15 0h-6a3 3 0 0 0 -3 3v1h-4a1 1 0 0 0 0 2h1.054l.846 15.167a3 3 0 0 0 3 2.833h10.208a3 3 0 0 0 3-2.833l.838-15.167h1.054a1 1 0 0 0 0-2h-4v-1a3 3 0 0 0 -3-3zm-7 3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v1h-8zm10.106 18.056a1 1 0 0 1 -1 .944h-10.214a1 1 0 0 1 -1-.944l-.835-15.056h13.886z"/><path fill="#fff" d="m12 10a1 1 0 0 0 -1 1v6a1 1 0 0 0 2 0v-6a1 1 0 0 0 -1-1z"/><path fill="#fff" d="m16 10a1 1 0 0 0 -1 1v6a1 1 0 0 0 2 0v-6a1 1 0 0 0 -1-1z"/><path fill="#fff" d="m8 10a1 1 0 0 0 -1 1v6a1 1 0 0 0 2 0v-6a1 1 0 0 0 -1-1z"/></svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, computed  } from 'vue';
import { useAccountStore } from '../stores/accountStore';
import type { Account, AccountFormData, ValidationErrors, LabelTag } from '../types/account';

const props = defineProps<{
  account: Account;
}>();

const emit = defineEmits<{
  delete: [id: string];
}>();

const accountStore = useAccountStore();

const formData = reactive<AccountFormData>({
  labelsInput: '',
  type: props.account.type,
  login: props.account.login,
  password: props.account.password || '',
});

const errors = reactive<ValidationErrors>({
  login: false,
  password: false,
});

const isLocalType = computed(() => {
  return formData.type === 'Локальная';
});


onMounted(() => {
  if (props.account.labels.length > 0) {
    formData.labelsInput = props.account.labels.map(label => label.text).join(';');
  }
  validateForm();
});

const parseLabels = (input: string): LabelTag[] => {
  if (!input.trim()) return [];
  
  return input
    .split(';')
    .map(label => label.trim())
    .filter(label => label.length > 0)
    .map(label => ({ text: label }));
};

const validateForm = (): boolean => {
  errors.login = !formData.login.trim();
  
  if (formData.type === 'Локальная') {
    errors.password = !formData.password.trim();
  } else {
    errors.password = false;
  }
  
  return !errors.login && !errors.password;
};

const saveAccount = () => {
  if (!validateForm()) {
    return;
  }

  const updatedAccount: Account = {
    id: props.account.id,
    labels: parseLabels(formData.labelsInput),
    type: formData.type,
    login: formData.login,
    password: formData.type === 'LDAP' ? null : formData.password,
  };

  accountStore.updateAccount(props.account.id, updatedAccount);
};

const handleBlur = () => {
  saveAccount();
};

const handleTypeChange = () => {
  if (formData.type === 'LDAP') {
    formData.password = '';
    errors.password = false;
  }
  saveAccount();
};

const handleDelete = () => {
  emit('delete', props.account.id);
};

</script>
