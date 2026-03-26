package com.shopflow.service;
import com.shopflow.dto.*;
import com.shopflow.entity.*;
import com.shopflow.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service @RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepo;
    private final CategoryRepository catRepo;

    public Page<ProductResponse> getProducts(int page, int size, Long catId, String search) {
        Pageable pg = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<Product> result;
        if (search != null && !search.isBlank())
            result = catId != null ? productRepo.searchByCategory(search, catId, pg) : productRepo.searchProducts(search, pg);
        else
            result = catId != null ? productRepo.findByCategoryIdAndActiveTrue(catId, pg) : productRepo.findByActiveTrue(pg);
        return result.map(this::toResponse);
    }

    public ProductResponse getById(Long id) {
        return toResponse(productRepo.findById(id).orElseThrow(() -> new RuntimeException("Product not found")));
    }

    @Transactional
    public ProductResponse create(ProductRequest req) {
        Category cat = catRepo.findById(req.getCategoryId()).orElseThrow(() -> new RuntimeException("Category not found"));
        return toResponse(productRepo.save(Product.builder().name(req.getName()).description(req.getDescription())
            .price(req.getPrice()).stock(req.getStock()).imageUrl(req.getImageUrl())
            .active(req.getActive()).category(cat).build()));
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest req) {
        Product p = productRepo.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
        Category cat = catRepo.findById(req.getCategoryId()).orElseThrow();
        p.setName(req.getName()); p.setDescription(req.getDescription()); p.setPrice(req.getPrice());
        p.setStock(req.getStock()); p.setImageUrl(req.getImageUrl()); p.setActive(req.getActive()); p.setCategory(cat);
        return toResponse(productRepo.save(p));
    }

    @Transactional
    public void delete(Long id) { productRepo.deleteById(id); }

    private ProductResponse toResponse(Product p) {
        return ProductResponse.builder().id(p.getId()).name(p.getName()).description(p.getDescription())
            .price(p.getPrice()).stock(p.getStock()).imageUrl(p.getImageUrl()).active(p.getActive())
            .createdAt(p.getCreatedAt())
            .categoryId(p.getCategory() != null ? p.getCategory().getId() : null)
            .categoryName(p.getCategory() != null ? p.getCategory().getName() : null).build();
    }
}
