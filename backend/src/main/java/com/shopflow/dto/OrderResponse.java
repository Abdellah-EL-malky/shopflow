package com.shopflow.dto;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class OrderResponse {
    private Long id;
    private String orderNumber, status, shippingAddress, paymentMethod, paymentStatus, userEmail;
    private BigDecimal totalAmount;
    private LocalDateTime createdAt, updatedAt;
    private List<OrderItemResponse> items;

    @Data @AllArgsConstructor @NoArgsConstructor @Builder
    public static class OrderItemResponse {
        private Long id, productId;
        private String productName;
        private Integer quantity;
        private BigDecimal unitPrice, subtotal;
    }
}
