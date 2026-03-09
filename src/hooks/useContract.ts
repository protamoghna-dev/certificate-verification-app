import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, RPC_URL, CHAIN_ID } from '../contracts/contractConfig';
import ABI from '../contracts/CertificateRegistry.abi.json';
import { VerifyResult } from '../types';

const getProvider = () => {
  return new ethers.JsonRpcProvider(RPC_URL, CHAIN_ID, {
    staticNetwork: true, 
  });
};

export const useContract = () => {
  const getReadContract = () => {
    const provider = getProvider();
    return new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
  };

  const getWriteContract = (privateKey: string) => {
    const provider = getProvider();
    const wallet = new ethers.Wallet(privateKey, provider);
    return new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);
  };

  const issueCertificate = async (
    recipient: string,
    recipientName: string,
    courseName: string,
    certHash: string,
    privateKey: string
  ): Promise<string> => {
    const contract = getWriteContract(privateKey);
    const tx = await contract.issueCertificate(
      recipient,
      recipientName,
      courseName,
      certHash
    );
    await tx.wait();
    return certHash;
  };

  const verifyCertificate = async (certHash: string): Promise<VerifyResult> => {
    const contract = getReadContract();
    const [isValid, issuer, recipient, recipientName, courseName, issuedAt] =
      await contract.verifyCertificate(certHash);
    return {
      isValid,
      issuer,
      recipient,
      recipientName,
      courseName,
      issuedAt: Number(issuedAt),
    };
  };

  const revokeCertificate = async (
    certHash: string,
    privateKey: string
  ): Promise<void> => {
    const contract = getWriteContract(privateKey);
    const tx = await contract.revokeCertificate(certHash);
    await tx.wait();
  };

  const getCertificatesByRecipient = async (
    address: string
  ): Promise<string[]> => {
    const contract = getReadContract();
    const hashes = await contract.getCertificatesByRecipient(address);
    return hashes;
  };

  return {
    issueCertificate,
    verifyCertificate,
    revokeCertificate,
    getCertificatesByRecipient,
  };
};