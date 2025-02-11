import { LoginMethod } from '~/types/types';

export interface SignInFormData {
  email: string;
  phone: string;
  password: string;
  activeTab: LoginMethod;
  countryCode: string;
}
