import { ethers } from 'ethers';

export const generateCertHash = (
  recipient: string,
  recipientName: string,
  courseName: string
): string => {
  return ethers.keccak256(
    ethers.toUtf8Bytes(`${recipient}-${recipientName}-${courseName}-${Date.now()}`)
  );
};

export const formatAddress = (address: string): string => {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatDate = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
};