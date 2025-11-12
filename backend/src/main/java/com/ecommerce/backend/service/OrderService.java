package com.ecommerce.backend.service;

import com.ecommerce.backend.dto.*;
import com.ecommerce.backend.entity.*;
import com.ecommerce.backend.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderResponse createOrder(OrderRequest req) {
        OrderEntity order = new OrderEntity();
        order.setItems(req.getItems().stream()
                .map(this::toOrderItem)
                .collect(Collectors.toList()));

        order.setAddress(toAddress(req.getAddress()));
        order.setPromoCode(req.getPromoCode());
        order.setTotal(BigDecimal.valueOf(req.getTotal()));
        order.setStatus("Pending");
        order.setPlacedAt(LocalDateTime.now());

        OrderEntity saved = orderRepository.save(order);
        return toResponse(saved);
    }

    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private OrderItem toOrderItem(OrderItemDto dto) {
        return OrderItem.builder()
                .productId(dto.getProductId())
                .title(dto.getTitle())
                .imageUrl(dto.getImageUrl())
                .quantity(dto.getQuantity())
                .price(dto.getPrice())
                .build();
    }

    private Address toAddress(AddressDto dto) {
        return Address.builder()
                .name(dto.getName())
                .line1(dto.getLine1())
                .city(dto.getCity())
                .phone(dto.getPhone())
                .build();
    }

    private OrderResponse toResponse(OrderEntity o) {
        return OrderResponse.builder()
                .id(o.getId())
                .items(o.getItems().stream().map(this::toDto).collect(Collectors.toList()))
                .address(toDto(o.getAddress()))
                .promoCode(o.getPromoCode())
                .total(o.getTotal().doubleValue())
                .status(o.getStatus())
                .placedAt(o.getPlacedAt())
                .build();
    }

    private OrderItemDto toDto(OrderItem item) {
        return OrderItemDto.builder()
                .productId(item.getProductId())
                .title(item.getTitle())
                .imageUrl(item.getImageUrl())
                .price(item.getPrice())
                .quantity(item.getQuantity())
                .build();
    }

    private AddressDto toDto(Address address) {
        return AddressDto.builder()
                .name(address.getName())
                .line1(address.getLine1())
                .city(address.getCity())
                .phone(address.getPhone())
                .build();
    }

    @Scheduled(fixedRate = 3600000) // every 1 hour
    public void autoUpdateDelivered() {
        List<OrderEntity> orders = orderRepository.findAll();
        for (OrderEntity order : orders) {
            if ("Pending".equals(order.getStatus()) &&
                    order.getPlacedAt().plusHours(6).isBefore(LocalDateTime.now())) {
                order.setStatus("Delivered");
                orderRepository.save(order);
            }
        }
    }
}
