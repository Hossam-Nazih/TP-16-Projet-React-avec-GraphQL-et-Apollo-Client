package com.example.banque.web;

import com.example.banque.dto.CompteRequest;
import com.example.banque.dto.TransactionRequest;
import com.example.banque.entities.Compte;
import com.example.banque.entities.Transaction;
import com.example.banque.entities.TypeCompte;
import com.example.banque.entities.TypeTransaction;
import com.example.banque.repositories.CompteRepository;
import com.example.banque.repositories.TransactionRepository;
import lombok.AllArgsConstructor;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.graphql.data.method.annotation.SchemaMapping;
import org.springframework.stereotype.Controller;
import org.springframework.transaction.annotation.Transactional;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Map;

@Controller
@AllArgsConstructor
public class CompteControllerGraphQL {
    private CompteRepository compteRepository;
    private TransactionRepository transactionRepository;

    @QueryMapping
    public List<Compte> allComptes() {
        return compteRepository.findAll();
    }

    @QueryMapping
    public Compte compteById(@Argument Long id) {
        Compte compte = compteRepository.findById(id).orElse(null);
        if (compte == null) throw new RuntimeException(String.format("Compte %s not found", id));
        else return compte;
    }

    @MutationMapping
    public Compte saveCompte(@Argument("compte") CompteRequest request) {
        Compte compte = new Compte();
        compte.setSolde(request.getSolde());
        compte.setDateCreation(parseDate(request.getDateCreation()));
        compte.setType(request.getType());
        return compteRepository.save(compte);
    }

    // Affiche les dates au format "2026-11-28" dans les reponses GraphQL
    @SchemaMapping(typeName = "Compte", field = "dateCreation")
    public String dateCreation(Compte compte) {
        return formatDate(compte.getDateCreation());
    }

    @SchemaMapping(typeName = "Transaction", field = "date")
    public String date(Transaction transaction) {
        return formatDate(transaction.getDate());
    }

    private String formatDate(Date date) {
        return date == null ? null : new SimpleDateFormat("yyyy-MM-dd").format(date);
    }

    // Convertit "2026-11-28" en Date (date du jour si elle n'est pas fournie)
    private Date parseDate(String text) {
        if (text == null || text.isBlank()) return new Date();
        try {
            return new SimpleDateFormat("yyyy-MM-dd").parse(text);
        } catch (ParseException e) {
            throw new RuntimeException("Date invalide : " + text + " (format attendu : yyyy-MM-dd)");
        }
    }

    @QueryMapping
    public Map<String, Object> totalSolde() {
        long count = compteRepository.count();
        double sum = compteRepository.sumSoldes();
        double average = count > 0 ? sum / count : 0;

        return Map.of(
                "count", count,
                "sum", sum,
                "average", average
        );
    }

    @QueryMapping
    public List<Compte> findCompteByType(@Argument TypeCompte type) {
        return compteRepository.findByType(type);
    }

    // Les transactions du compte sont supprimees avant le compte (cle etrangere)
    @MutationMapping
    @Transactional
    public Boolean deleteCompte(@Argument Long id) {
        Compte compte = compteRepository.findById(id).orElse(null);
        if (compte == null) return false;
        transactionRepository.deleteAll(transactionRepository.findByCompte(compte));
        compteRepository.delete(compte);
        return true;
    }

    // ---------- Transactions ----------

    // L'argument s'appelle "transactionRequest" dans le schema, d'ou @Argument("transactionRequest")
    @MutationMapping
    public Transaction addTransaction(@Argument("transactionRequest") TransactionRequest transactionRequest) {
        Compte compte = compteRepository.findById(transactionRequest.getCompteId())
                .orElseThrow(() -> new RuntimeException("Compte not found"));
        Transaction transaction = new Transaction();
        transaction.setMontant(transactionRequest.getMontant());
        transaction.setDate(parseDate(transactionRequest.getDate()));
        transaction.setType(transactionRequest.getType());
        transaction.setCompte(compte);
        transactionRepository.save(transaction);
        return transaction;
    }

    @QueryMapping
    public List<Transaction> compteTransactions(@Argument Long id) {
        Compte compte = compteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Compte not found"));
        return transactionRepository.findByCompte(compte);
    }

    @QueryMapping
    public List<Transaction> allTransactions() {
        return transactionRepository.findAll();
    }

    @QueryMapping
    public Map<String, Object> transactionStats() {
        long count = transactionRepository.count();
        double sumDepots = transactionRepository.sumByType(TypeTransaction.DEPOT);
        double sumRetraits = transactionRepository.sumByType(TypeTransaction.RETRAIT);
        return Map.of(
                "count", count,
                "sumDepots", sumDepots,
                "sumRetraits", sumRetraits
        );
    }
}
