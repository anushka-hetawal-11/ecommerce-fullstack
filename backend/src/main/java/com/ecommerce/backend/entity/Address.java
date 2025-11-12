package com.ecommerce.backend.entity;

import jakarta.persistence.Embeddable;
import lombok.*;

@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Address {
    private String name;
    private String line1;
    private String city;
    private String phone;
}