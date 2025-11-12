package com.ecommerce.backend.service;

import com.ecommerce.backend.dto.PromoResponseDto;
import com.ecommerce.backend.entity.PromoCode;
import com.ecommerce.backend.repository.PromoCodeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class PromoService {

    private final PromoCodeRepository promoRepo;

    public PromoResponseDto validatePromo(String code) {
        return promoRepo.findByCodeIgnoreCase(code)
                .map(this::validateAndConvert)
                .orElse(PromoResponseDto.builder()
                        .code(code)
                        .valid(false)
                        .message("Invalid promo code")
                        .build());
    }

    private PromoResponseDto validateAndConvert(PromoCode promo) {
        if (promo.getValidUntil() != null && promo.getValidUntil().isBefore(LocalDateTime.now())) {
            return PromoResponseDto.builder()
                    .code(promo.getCode())
                    .discountPercent(promo.getDiscountPercent())
                    .valid(false)
                    .message("Promo code expired")
                    .build();
        }
        return PromoResponseDto.builder()
                .code(promo.getCode())
                .discountPercent(promo.getDiscountPercent())
                .valid(true)
                .message("Promo applied successfully!")
                .build();
    }
}
