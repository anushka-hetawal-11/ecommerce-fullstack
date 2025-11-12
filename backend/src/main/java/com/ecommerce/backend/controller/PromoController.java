package com.ecommerce.backend.controller;

import com.ecommerce.backend.dto.PromoResponseDto;
import com.ecommerce.backend.service.PromoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/promos")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PromoController {

    private final PromoService promoService;

    @GetMapping("/validate")
    public ResponseEntity<PromoResponseDto> validatePromo(@RequestParam String code) {
        return ResponseEntity.ok(promoService.validatePromo(code));
    }
}
