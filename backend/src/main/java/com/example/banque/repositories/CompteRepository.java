package com.example.banque.repositories;

import com.example.banque.entities.Compte;
import com.example.banque.entities.TypeCompte;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface CompteRepository extends JpaRepository<Compte, Long> {

    // coalesce: retourne 0 au lieu de null quand il n'y a aucun compte
    @Query("select coalesce(sum(c.solde), 0) from Compte c")
    double sumSoldes();

    List<Compte> findByType(TypeCompte type);
}
