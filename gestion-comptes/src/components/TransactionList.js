import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import {
  GET_ALL_COMPTES,
  GET_ALL_TRANSACTIONS,
  GET_COMPTE_TRANSACTIONS,
  GET_TRANSACTION_STATS,
} from '../graphql/queries';
import { TypeTransaction } from '../graphql/types';

const TransactionList = () => {
  const [compteId, setCompteId] = useState('');

  const { data: comptes } = useQuery(GET_ALL_COMPTES);
  const { data: stats } = useQuery(GET_TRANSACTION_STATS);
  const all = useQuery(GET_ALL_TRANSACTIONS, { skip: compteId !== '' });
  const one = useQuery(GET_COMPTE_TRANSACTIONS, { variables: { id: compteId }, skip: compteId === '' });

  const { loading, error, data } = compteId ? one : all;
  const transactions = (compteId ? data?.compteTransactions : data?.allTransactions) ?? [];

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-2">Historique des transactions</h2>
      {stats && (
        <p className="mb-3 text-sm text-gray-600">
          {stats.transactionStats.count} transaction(s) · Dépôts : {stats.transactionStats.sumDepots.toFixed(2)} € ·
          Retraits : {stats.transactionStats.sumRetraits.toFixed(2)} €
        </p>
      )}
      <select className="field mb-4" value={compteId} onChange={(e) => setCompteId(e.target.value)}
        aria-label="Filtrer par compte">
        <option value="">Tous les comptes</option>
        {comptes?.allComptes.map((c) => (
          <option key={c.id} value={c.id}>Compte n° {c.id}</option>
        ))}
      </select>
      {loading && <p>Chargement...</p>}
      {error && <p className="text-red-600">Erreur : {error.message}</p>}
      {!loading && !error && transactions.length === 0 && <p className="text-gray-500">Aucune transaction.</p>}
      <ul className="divide-y">
        {transactions.map((t) => (
          <li key={t.id} className="flex justify-between py-2">
            <span>
              Compte n° {t.compte.id} · {t.date ? new Date(t.date).toLocaleDateString('fr-FR') : '—'}
            </span>
            <span className={t.type === TypeTransaction.DEPOT ? 'text-green-600' : 'text-red-600'}>
              {t.type === TypeTransaction.DEPOT ? '+' : '−'}{t.montant.toFixed(2)} € ({t.type})
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionList;
