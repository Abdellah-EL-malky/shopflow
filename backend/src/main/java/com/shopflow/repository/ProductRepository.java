package com.shopflow.repository;
import com.shopflow.entity.Product;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
public interface ProductRepository extends JpaRepository<Product, Long> {
    Page<Product> findByActiveTrue(Pageable p);
    Page<Product> findByCategoryIdAndActiveTrue(Long catId, Pageable p);
    @Query("SELECT p FROM Product p WHERE p.active=true AND (LOWER(p.name) LIKE LOWER(CONCAT('%',:q,'%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%',:q,'%')))")
    Page<Product> searchProducts(@Param("q") String q, Pageable p);
    @Query("SELECT p FROM Product p WHERE p.active=true AND LOWER(p.name) LIKE LOWER(CONCAT('%',:q,'%')) AND p.category.id=:catId")
    Page<Product> searchByCategory(@Param("q") String q, @Param("catId") Long catId, Pageable p);
}
