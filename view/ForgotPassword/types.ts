import { LoginMethod } from '~/types/types';

export type ForgotPasswordFormData = {
  activeTab: LoginMethod;
  countryCode: string;
  identifier: string;
};
