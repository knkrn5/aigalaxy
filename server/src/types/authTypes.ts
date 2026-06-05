type CredentialAuth = {
  oauth: false;
  email: string;
  password: string;
};

type OAuthAuth = {
  oauth: true;
  email: string;
  password?: never;
};

export type LoginData = CredentialAuth | OAuthAuth;