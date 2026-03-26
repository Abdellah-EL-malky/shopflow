package com.shopflow.service;
import com.shopflow.dto.CartResponse;
import com.shopflow.entity.*;
import com.shopflow.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service @RequiredArgsConstructor
public class CartService {
    private final CartRepository cartRepo;
    private final ProductRepository prodRepo;
    private final UserRepository userRepo;

    public CartResponse getCart(String email) { return toResponse(getOrCreate(email)); }

    @Transactional
    public CartResponse addItem(String email, Long productId, Integer qty) {
        Cart cart = getOrCreate(email);
        Product product = prodRepo.findById(productId).orElseThrow(() -> new RuntimeException("Product not found"));
        if (product.getStock() < qty) throw new RuntimeException("Insufficient stock");
        cart.getItems().stream().filter(i -> i.getProduct().getId().equals(productId)).findFirst()
            .ifPresentOrElse(i -> i.setQuantity(i.getQuantity() + qty),
                () -> cart.getItems().add(CartItem.builder().cart(cart).product(product).quantity(qty).build()));
        cart.setUpdatedAt(LocalDateTime.now());
        return toResponse(cartRepo.save(cart));
    }

    @Transactional
    public CartResponse updateItem(String email, Long itemId, Integer qty) {
        Cart cart = getOrCreate(email);
        if (qty <= 0) cart.getItems().removeIf(i -> i.getId().equals(itemId));
        else cart.getItems().stream().filter(i -> i.getId().equals(itemId)).findFirst().ifPresent(i -> i.setQuantity(qty));
        cart.setUpdatedAt(LocalDateTime.now());
        return toResponse(cartRepo.save(cart));
    }

    @Transactional
    public CartResponse removeItem(String email, Long itemId) {
        Cart cart = getOrCreate(email);
        cart.getItems().removeIf(i -> i.getId().equals(itemId));
        return toResponse(cartRepo.save(cart));
    }

    @Transactional
    public void clearCart(String email) { Cart c = getOrCreate(email); c.getItems().clear(); cartRepo.save(c); }

    private Cart getOrCreate(String email) {
        User user = userRepo.findByEmail(email).orElseThrow();
        return cartRepo.findByUserId(user.getId()).orElseGet(() -> cartRepo.save(Cart.builder().user(user).build()));
    }

    private CartResponse toResponse(Cart cart) {
        var items = cart.getItems().stream().map(i -> CartResponse.CartItemResponse.builder()
            .id(i.getId()).productId(i.getProduct().getId()).productName(i.getProduct().getName())
            .productImage(i.getProduct().getImageUrl()).unitPrice(i.getProduct().getPrice()).quantity(i.getQuantity())
            .subtotal(i.getProduct().getPrice().multiply(BigDecimal.valueOf(i.getQuantity()))).build()).toList();
        BigDecimal total = items.stream().map(CartResponse.CartItemResponse::getSubtotal).reduce(BigDecimal.ZERO, BigDecimal::add);
        return CartResponse.builder().id(cart.getId()).items(items).total(total).build();
    }
}
