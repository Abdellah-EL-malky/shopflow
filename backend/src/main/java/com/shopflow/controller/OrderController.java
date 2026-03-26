package com.shopflow.controller;
import com.shopflow.dto.*;
import com.shopflow.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/orders") @RequiredArgsConstructor
public class OrderController {
    private final OrderService orderService;
    @PostMapping("/checkout") public ResponseEntity<OrderResponse> checkout(@AuthenticationPrincipal UserDetails u, @Valid @RequestBody OrderRequest req) { return ResponseEntity.ok(orderService.checkout(u.getUsername(), req)); }
    @GetMapping public ResponseEntity<Page<OrderResponse>> myOrders(@AuthenticationPrincipal UserDetails u, @RequestParam(defaultValue="0") int page, @RequestParam(defaultValue="10") int size) { return ResponseEntity.ok(orderService.getMyOrders(u.getUsername(), page, size)); }
    @GetMapping("/{orderNumber}") public ResponseEntity<OrderResponse> getOrder(@AuthenticationPrincipal UserDetails u, @PathVariable String orderNumber) { return ResponseEntity.ok(orderService.getOrderByNumber(u.getUsername(), orderNumber)); }
}
