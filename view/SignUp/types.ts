import { LoginMethod } from '~/types/types';

export type SignUpFormData = {
  email?: string;
  phone?: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
  activeTab: LoginMethod;
  countryCode: string;
  fullName: string;
};
