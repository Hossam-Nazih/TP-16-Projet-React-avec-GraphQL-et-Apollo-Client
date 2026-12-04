// Le projet est en JavaScript : les interfaces sont décrites avec JSDoc
// (le mot-clé "interface" n'existe qu'en TypeScript).

/** @typedef {{ id: string, solde: number, dateCreation: string, type: string }} Compte */
/** @typedef {{ id: string, type: string, montant: number, date: string, compte: Compte }} Transaction */
/** @typedef {{ count: number, sum: number, average: number }} SoldeStats */
/** @typedef {{ count: number, sumDepots: number, sumRetraits: number }} TransactionStats */
/** @typedef {{ solde: number, type: string }} CompteRequest */
/** @typedef {{ type: string, montant: number, compteId: string }} TransactionRequest */

export {};
