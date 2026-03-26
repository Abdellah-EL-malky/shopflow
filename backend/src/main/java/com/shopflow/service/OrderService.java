package com.shopflow.service;
import com.shopflow.dto.*;
import com.shopflow.entity.*;
import com.shopflow.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service @RequiredArgsConstructor
public class OrderService {
    private final OrderRepository orderRepo;
    private final CartRepository cartRepo;
    private final UserRepository userRepo;
    private final ProductService productService;

    @Transactional
    public OrderResponse checkout(String email, OrderRequest req) {
        User user = userRepo.findByEmail(email).orElseThrow();
        Cart cart = cartRepo.findByUserId(user.getId()).orElseThrow(() -> new RuntimeException("Cart not found"));
        if (cart.getItems().isEmpty()) throw new RuntimeException("Cart is empty");

        String num = "ORD-" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"))
            + "-" + String.format("%04d", new Random().nextInt(9999));

        Order order = Order.builder().orderNumber(num).user(user)
            .shippingAddress(req.getShippingAddress()).paymentMethod(req.getPaymentMethod()).build();

        List<OrderItem> orderItems = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;
        for (CartItem ci : cart.getItems()) {
            Product p = ci.getProduct();
            if (p.getStock() < ci.getQuantity()) throw new RuntimeException("Insufficient stock: " + p.getName());
            p.setStock(p.getStock() - ci.getQuantity());
            OrderItem oi = OrderItem.builder().order(order).product(p).quantity(ci.getQuantity()).unitPrice(p.getPrice()).build();
            orderItems.add(oi);
            total = total.add(p.getPrice().multiply(BigDecimal.valueOf(ci.getQuantity())));
        }
        order.setItems(orderItems); order.setTotalAmount(total);
        Order saved = orderRepo.save(order);
        cart.getItems().clear(); cartRepo.save(cart);
        return toResponse(saved);
    }

    public Page<OrderResponse> getMyOrders(String email, int page, int size) {
        User user = userRepo.findByEmail(email).orElseThrow();
        return orderRepo.findByUserIdOrderByCreatedAtDesc(user.getId(), PageRequest.of(page, size)).map(this::toResponse);
    }

    public OrderResponse getOrderByNumber(String email, String num) {
        Order order = orderRepo.findByOrderNumber(num).orElseThrow(() -> new RuntimeException("Order not found"));
        User user = userRepo.findByEmail(email).orElseThrow();
        if (!order.getUser().getId().equals(user.getId())) throw new RuntimeException("Access denied");
        return toResponse(order);
    }

    public List<OrderResponse> getAllOrders() {
        return orderRepo.findAllByOrderByCreatedAtDesc().stream().map(this::toResponse).toList();
    }

    @Transactional
    public OrderResponse updateStatus(Long id, String status) {
        Order order = orderRepo.findById(id).orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(Order.OrderStatus.valueOf(status));
        order.setUpdatedAt(LocalDateTime.now());
        return toResponse(orderRepo.save(order));
    }

    public AdminStatsResponse getStats() {
        return AdminStatsResponse.builder()
            .totalOrders(orderRepo.count()).pendingOrders(orderRepo.countPendingOrders())
            .totalUsers(userRepo.count())
            .totalRevenue(Optional.ofNullable(orderRepo.getTotalRevenue()).orElse(BigDecimal.ZERO))
            .build();
    }

    private OrderResponse toResponse(Order o) {
        var items = o.getItems().stream().map(i -> OrderResponse.OrderItemResponse.builder()
            .id(i.getId()).productId(i.getProduct().getId()).productName(i.getProduct().getName())
            .quantity(i.getQuantity()).unitPrice(i.getUnitPrice())
            .subtotal(i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity()))).build()).toList();
        return OrderResponse.builder().id(o.getId()).orderNumber(o.getOrderNumber()).status(o.getStatus().name())
            .totalAmount(o.getTotalAmount()).shippingAddress(o.getShippingAddress())
            .paymentMethod(o.getPaymentMethod()).paymentStatus(o.getPaymentStatus())
            .createdAt(o.getCreatedAt()).updatedAt(o.getUpdatedAt()).userEmail(o.getUser().getEmail()).items(items).build();
    }
}
