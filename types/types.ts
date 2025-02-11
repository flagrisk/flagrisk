export const LoginMethods = {
  email: 'email',
  phone: 'phone',
} as const;

export type LoginMethod = (typeof LoginMethods)[keyof typeof LoginMethods];
