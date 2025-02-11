export type SignUpFormData = {
  email?: string;
  phone?: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
  activeTab: 'email' | 'phone';
};
