import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_COMPTES, GET_TOTAL_SOLDE } from '../graphql/queries';

const CompteList = () => {
  const { loading, error, data } = useQuery(GET_ALL_COMPTES);
  const { data: stats } = useQuery(GET_TOTAL_SOLDE);

  if (loading) return <p className="card">Chargement...</p>;
  if (error) return <p className="card text-red-600">Erreur : {error.message}</p>;

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-2">Liste des Comptes</h2>
      {stats && (
        <p className="mb-4 text-sm text-gray-600">
          {stats.totalSolde.count} compte(s) · Total : {stats.totalSolde.sum.toFixed(2)} € · Moyenne :{' '}
          {stats.totalSolde.average.toFixed(2)} €
        </p>
      )}
      {data.allComptes.length === 0 && <p className="text-gray-500">Aucun compte.</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {data.allComptes.map((compte) => (
          <div key={compte.id} className="rounded-lg border border-gray-200 p-3">
            <p className="font-semibold">Compte n° {compte.id}</p>
            <p>Solde : {compte.solde.toFixed(2)} €</p>
            <p>Créé le : {compte.dateCreation ? new Date(compte.dateCreation).toLocaleDateString('fr-FR') : '—'}</p>
            <p>Type : {compte.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompteList;
