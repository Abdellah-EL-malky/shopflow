package com.shopflow.config;
import com.shopflow.entity.*;
import com.shopflow.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.math.BigDecimal;
import java.util.List;

@Configuration @RequiredArgsConstructor
public class DataSeeder {
    private final UserRepository userRepo;
    private final CategoryRepository catRepo;
    private final ProductRepository prodRepo;
    private final CartRepository cartRepo;
    private final PasswordEncoder encoder;

    @Bean
    public CommandLineRunner seed() {
        return args -> {
            if (userRepo.count() > 0) return;

            User admin = userRepo.save(User.builder().email("admin@shopflow.io")
                .firstName("Admin").lastName("ShopFlow")
                .password(encoder.encode("admin123")).role(User.Role.ADMIN).build());

            User customer = userRepo.save(User.builder().email("user@shopflow.io")
                .firstName("John").lastName("Doe")
                .password(encoder.encode("user123")).role(User.Role.CUSTOMER).build());
            cartRepo.save(Cart.builder().user(customer).build());

            Category elec = catRepo.save(Category.builder().name("Electronics").slug("electronics").description("Gadgets & tech").build());
            Category cloth = catRepo.save(Category.builder().name("Clothing").slug("clothing").description("Fashion & apparel").build());
            Category books = catRepo.save(Category.builder().name("Books").slug("books").description("Books & e-books").build());
            Category home = catRepo.save(Category.builder().name("Home & Garden").slug("home").description("Home essentials").build());

            prodRepo.saveAll(List.of(
                Product.builder().name("Wireless Headphones Pro").description("Premium noise-cancelling headphones, 30h battery").price(new BigDecimal("89.99")).stock(45).category(elec).imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop").build(),
                Product.builder().name("Mechanical Keyboard RGB").description("TKL layout, per-key RGB, Cherry MX switches").price(new BigDecimal("129.00")).stock(28).category(elec).imageUrl("https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop").build(),
                Product.builder().name("4K Webcam").description("4K 60fps webcam with autofocus and noise cancellation").price(new BigDecimal("74.99")).stock(60).category(elec).imageUrl("https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&auto=format&fit=crop").build(),
                Product.builder().name("Slim Fit Chino Pants").description("Stretch cotton slim fit, available in 5 colors").price(new BigDecimal("49.95")).stock(120).category(cloth).imageUrl("https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&auto=format&fit=crop").build(),
                Product.builder().name("Merino Wool Sweater").description("100% Merino wool, soft and lightweight").price(new BigDecimal("89.00")).stock(55).category(cloth).imageUrl("https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&auto=format&fit=crop").build(),
                Product.builder().name("Clean Code — Robert Martin").description("A handbook of agile software craftsmanship").price(new BigDecimal("34.90")).stock(200).category(books).imageUrl("https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&auto=format&fit=crop").build(),
                Product.builder().name("The Pragmatic Programmer").description("From journeyman to master — 20th anniversary edition").price(new BigDecimal("39.90")).stock(150).category(books).imageUrl("https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop").build(),
                Product.builder().name("Ceramic Coffee Mug Set").description("Set of 4 artisan ceramic mugs, 350ml each").price(new BigDecimal("42.00")).stock(80).category(home).imageUrl("https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&auto=format&fit=crop").build(),
                Product.builder().name("Bamboo Desk Organizer").description("Eco-friendly bamboo organizer with 6 compartments").price(new BigDecimal("27.99")).stock(90).category(home).imageUrl("https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&auto=format&fit=crop").build()
            ));
        };
    }
}
