import { useState } from 'react';
import { getPublicKey, isConnected, requestAccess } from '@stellar/freighter-api';
import { Button } from '@/components/ui/button';

export function WalletConnector() {
  const [publicKey, setPublicKey] = useState('');

  const connectWallet = async () => {
    try {
      if (await isConnected()) {
        await requestAccess();
        const key = await getPublicKey();
        setPublicKey(key);
        console.log('Public Key:', key);
      } else {
        alert('Freighter is not connected. Please install and connect the Freighter extension.');
      }
    } catch (error) {
      console.error('Error connecting to Freighter:', error);
      alert('Error connecting to wallet. See console for details.');
    }
  };

  return (
    <div>
      {publicKey ? (
        <div>
          <p>Connected!</p>
          <p>Public Key: {publicKey}</p>
        </div>
      ) : (
        <Button onClick={connectWallet}>Connect Wallet</Button>
      )}
    </div>
  );
}