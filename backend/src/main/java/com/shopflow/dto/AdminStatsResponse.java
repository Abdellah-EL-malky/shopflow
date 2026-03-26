package com.shopflow.dto;
import lombok.*;
import java.math.BigDecimal;
@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class AdminStatsResponse {
    private Long totalProducts, totalOrders, pendingOrders, totalUsers;
    private BigDecimal totalRevenue;
}
