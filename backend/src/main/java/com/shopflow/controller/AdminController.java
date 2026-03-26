package com.shopflow.controller;
import com.shopflow.dto.*;
import com.shopflow.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController @RequestMapping("/api/admin") @RequiredArgsConstructor
public class AdminController {
    private final ProductService productService;
    private final OrderService orderService;

    @GetMapping("/stats")            public ResponseEntity<AdminStatsResponse>  stats()                                                { return ResponseEntity.ok(orderService.getStats()); }
    @PostMapping("/products")        public ResponseEntity<ProductResponse>      createProduct(@Valid @RequestBody ProductRequest req)   { return ResponseEntity.ok(productService.create(req)); }
    @PutMapping("/products/{id}")    public ResponseEntity<ProductResponse>      updateProduct(@PathVariable Long id, @Valid @RequestBody ProductRequest req) { return ResponseEntity.ok(productService.update(id, req)); }
    @DeleteMapping("/products/{id}") public ResponseEntity<Void>                 deleteProduct(@PathVariable Long id)                  { productService.delete(id); return ResponseEntity.noContent().build(); }
    @GetMapping("/orders")           public ResponseEntity<List<OrderResponse>>  allOrders()                                           { return ResponseEntity.ok(orderService.getAllOrders()); }
    @PatchMapping("/orders/{id}/status")
    public ResponseEntity<OrderResponse> updateStatus(@PathVariable Long id, @RequestBody Map<String,String> body) { return ResponseEntity.ok(orderService.updateStatus(id, body.get("status"))); }
}
