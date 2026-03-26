package com.shopflow.repository;
import com.shopflow.entity.Order;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import java.math.BigDecimal;
import java.util.*;
public interface OrderRepository extends JpaRepository<Order, Long> {
    Page<Order> findByUserIdOrderByCreatedAtDesc(Long userId, Pageable p);
    Optional<Order> findByOrderNumber(String orderNumber);
    List<Order> findAllByOrderByCreatedAtDesc();
    @Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.status != 'CANCELLED'") BigDecimal getTotalRevenue();
    @Query("SELECT COUNT(o) FROM Order o WHERE o.status = 'PENDING'") Long countPendingOrders();
}
