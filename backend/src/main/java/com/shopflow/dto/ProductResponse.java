package com.shopflow.dto;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class ProductResponse {
    private Long id, categoryId;
    private String name, description, imageUrl, categoryName;
    private BigDecimal price;
    private Integer stock;
    private Boolean active;
    private LocalDateTime createdAt;
}
