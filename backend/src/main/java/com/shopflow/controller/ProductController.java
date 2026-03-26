package com.shopflow.controller;
import com.shopflow.dto.ProductResponse;
import com.shopflow.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/products") @RequiredArgsConstructor
public class ProductController {
    private final ProductService productService;
    @GetMapping
    public ResponseEntity<Page<ProductResponse>> getAll(
        @RequestParam(defaultValue="0") int page,
        @RequestParam(defaultValue="12") int size,
        @RequestParam(required=false) Long categoryId,
        @RequestParam(required=false) String search) {
        return ResponseEntity.ok(productService.getProducts(page, size, categoryId, search));
    }
    @GetMapping("/{id}") public ResponseEntity<ProductResponse> getById(@PathVariable Long id) { return ResponseEntity.ok(productService.getById(id)); }
}
