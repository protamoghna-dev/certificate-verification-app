
export interface Certificate {
  certHash: string;
  isValid: boolean;
  issuer: string;
  recipient: string;
  recipientName: string;
  courseName: string;
  issuedAt: number;
}

export interface VerifyResult {
  isValid: boolean;
  issuer: string;
  recipient: string;
  recipientName: string;
  courseName: string;
  issuedAt: number;
}

export type RootStackParamList = {
  Home: undefined;
  Issue: undefined;
  Verify: { hash?: string };
  Scan: undefined;
  Result: { result: VerifyResult; hash: string };
  MyCertificates: { address: string };
};