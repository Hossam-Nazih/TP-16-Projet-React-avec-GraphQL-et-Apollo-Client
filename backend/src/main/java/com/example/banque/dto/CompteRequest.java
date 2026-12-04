package com.example.banque.dto;

import com.example.banque.entities.TypeCompte;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CompteRequest {
    private double solde;
    private String dateCreation; // format "yyyy-MM-dd", converti en Date dans le controller
    private TypeCompte type;
}
