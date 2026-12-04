import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES, GET_TOTAL_SOLDE } from '../graphql/queries';
import { TypeCompte } from '../graphql/types';

const CreateCompte = () => {
  const [solde, setSolde] = useState('');
  const [type, setType] = useState(TypeCompte.COURANT);

  const [saveCompte, { loading, error }] = useMutation(SAVE_COMPTE, {
    refetchQueries: [GET_ALL_COMPTES, GET_TOTAL_SOLDE],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await saveCompte({ variables: { compte: { solde: parseFloat(solde), type } } });
      setSolde('');
      setType(TypeCompte.COURANT);
    } catch (err) {
      console.error('Erreur lors de la création du compte :', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h2 className="text-xl font-semibold">Créer un compte</h2>
      <label className="block">
        Solde initial
        <input className="field" type="number" min="0" step="0.01" required
          value={solde} onChange={(e) => setSolde(e.target.value)} placeholder="Entrez le solde initial" />
      </label>
      <label className="block">
        Type
        <select className="field" value={type} onChange={(e) => setType(e.target.value)}>
          <option value={TypeCompte.COURANT}>Courant</option>
          <option value={TypeCompte.EPARGNE}>Épargne</option>
        </select>
      </label>
      <button className="btn" type="submit" disabled={loading}>Créer un compte</button>
      {error && <p className="text-red-600">Erreur : {error.message}</p>}
    </form>
  );
};

export default CreateCompte;
