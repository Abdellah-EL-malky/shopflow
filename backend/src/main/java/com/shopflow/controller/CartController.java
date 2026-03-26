package com.shopflow.controller;
import com.shopflow.dto.CartResponse;
import com.shopflow.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController @RequestMapping("/api/cart") @RequiredArgsConstructor
public class CartController {
    private final CartService cartService;
    @GetMapping    public ResponseEntity<CartResponse> getCart(@AuthenticationPrincipal UserDetails u) { return ResponseEntity.ok(cartService.getCart(u.getUsername())); }
    @PostMapping("/items")
    public ResponseEntity<CartResponse> addItem(@AuthenticationPrincipal UserDetails u, @RequestBody Map<String,Object> body) {
        return ResponseEntity.ok(cartService.addItem(u.getUsername(), Long.valueOf(body.get("productId").toString()), Integer.valueOf(body.get("quantity").toString())));
    }
    @PutMapping("/items/{itemId}")
    public ResponseEntity<CartResponse> updateItem(@AuthenticationPrincipal UserDetails u, @PathVariable Long itemId, @RequestBody Map<String,Integer> body) {
        return ResponseEntity.ok(cartService.updateItem(u.getUsername(), itemId, body.get("quantity")));
    }
    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<CartResponse> removeItem(@AuthenticationPrincipal UserDetails u, @PathVariable Long itemId) { return ResponseEntity.ok(cartService.removeItem(u.getUsername(), itemId)); }
    @DeleteMapping public ResponseEntity<Void> clearCart(@AuthenticationPrincipal UserDetails u) { cartService.clearCart(u.getUsername()); return ResponseEntity.noContent().build(); }
}
