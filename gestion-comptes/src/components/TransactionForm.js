import React, { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import {
  GET_ALL_COMPTES,
  GET_ALL_TRANSACTIONS,
  GET_COMPTE_TRANSACTIONS,
  GET_TRANSACTION_STATS,
} from '../graphql/queries';
import { TypeTransaction } from '../graphql/types';

const TransactionForm = () => {
  const [compteId, setCompteId] = useState('');
  const [montant, setMontant] = useState('');
  const [type, setType] = useState(TypeTransaction.DEPOT);
  const [success, setSuccess] = useState(false);

  const { data, error: comptesError } = useQuery(GET_ALL_COMPTES);
  const [addTransaction, { loading, error }] = useMutation(ADD_TRANSACTION, {
    refetchQueries: [GET_ALL_TRANSACTIONS, GET_COMPTE_TRANSACTIONS, GET_TRANSACTION_STATS],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);
    try {
      await addTransaction({
        variables: { transactionRequest: { compteId, montant: parseFloat(montant), type } },
      });
      setMontant('');
      setSuccess(true);
    } catch (err) {
      console.error("Erreur lors de l'ajout de la transaction :", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <h2 className="text-xl font-semibold">Ajouter une transaction</h2>
      <label className="block">
        Compte
        <select className="field" required value={compteId} onChange={(e) => setCompteId(e.target.value)}>
          <option value="">-- Choisir un compte --</option>
          {data?.allComptes.map((c) => (
            <option key={c.id} value={c.id}>Compte n° {c.id} ({c.type})</option>
          ))}
        </select>
      </label>
      <label className="block">
        Montant
        <input className="field" type="number" min="0.01" step="0.01" required
          value={montant} onChange={(e) => setMontant(e.target.value)} />
      </label>
      <label className="block">
        Type
        <select className="field" value={type} onChange={(e) => setType(e.target.value)}>
          <option value={TypeTransaction.DEPOT}>Dépôt</option>
          <option value={TypeTransaction.RETRAIT}>Retrait</option>
        </select>
      </label>
      <button className="btn" type="submit" disabled={loading}>Ajouter</button>
      {success && <p className="text-green-600">Transaction ajoutée.</p>}
      {(error || comptesError) && <p className="text-red-600">Erreur : {(error || comptesError).message}</p>}
    </form>
  );
};

export default TransactionForm;
