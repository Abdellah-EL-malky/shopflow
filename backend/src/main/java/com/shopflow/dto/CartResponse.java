package com.shopflow.dto;
import lombok.*;
import java.math.BigDecimal;
import java.util.List;
@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class CartResponse {
    private Long id;
    private List<CartItemResponse> items;
    private BigDecimal total;

    @Data @AllArgsConstructor @NoArgsConstructor @Builder
    public static class CartItemResponse {
        private Long id, productId;
        private String productName, productImage;
        private BigDecimal unitPrice, subtotal;
        private Integer quantity;
    }
}
