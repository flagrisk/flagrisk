export const WelcomeScreenStatus = {
  NOT_SEEN: 'not_seen',
  SEEN: 'seen',
};

export type WelcomeScreenStatus = (typeof WelcomeScreenStatus)[keyof typeof WelcomeScreenStatus];
