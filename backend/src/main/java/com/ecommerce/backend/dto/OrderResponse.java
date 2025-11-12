package com.ecommerce.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderResponse {
    private Long id;
    private List<OrderItemDto> items;
    private AddressDto address;
    private String promoCode;
    private Double total;
    private String status;      
    private LocalDateTime placedAt;
}
