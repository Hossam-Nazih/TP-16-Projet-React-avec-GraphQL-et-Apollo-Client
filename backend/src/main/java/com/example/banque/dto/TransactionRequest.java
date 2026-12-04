package com.example.banque.dto;

import com.example.banque.entities.TypeTransaction;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
public class TransactionRequest {
    private Long compteId;
    private double montant;
    private String date; // format "yyyy-MM-dd", converti en Date dans le controller
    private TypeTransaction type;
}
