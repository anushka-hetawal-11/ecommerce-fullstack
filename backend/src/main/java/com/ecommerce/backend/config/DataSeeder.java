package com.ecommerce.backend.config;

import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.entity.PromoCode;
import com.ecommerce.backend.repository.ProductRepository;
import com.ecommerce.backend.repository.PromoCodeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final PromoCodeRepository promoRepository;

    @Override
    public void run(String... args) throws Exception {
        seedProducts();
        seedPromos();
    }

    private void seedProducts() {
        if (productRepository.count() > 0) return;

        List<Product> products = List.of(
                
                Product.builder().title("Wireless Headphones")
                        .description("Bluetooth 5.0, noise cancellation, 20 hours playtime.")
                        .category("Electronics")
                        .imageUrl("https://m.media-amazon.com/images/I/61U7T1koQqL._AC_UL640_QL65_.jpg")
                        .price(new BigDecimal("59.99")).build(),

                Product.builder().title("Smartphone X15")
                        .description("6.5-inch display, 128GB storage, 48MP camera, 5G enabled.")
                        .category("Electronics")
                        .imageUrl("https://m.media-amazon.com/images/I/71geVdy6-OS._AC_UL600_FMwebp_QL65_.jpg")
                        .price(new BigDecimal("499.99")).build(),

                Product.builder().title("Wireless Mouse")
                        .description("Ergonomic design, 2.4GHz, rechargeable battery.")
                        .category("Electronics")
                        .imageUrl("https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_UL600_FMwebp_QL65_.jpg")
                        .price(new BigDecimal("25.00")).build(),

                
                Product.builder().title("Men Slim Fit Casual Shirt")
                        .description("Stylish slim-fit casual shirt. Lightweight cotton blend, regular collar, machine washable.")
                        .category("Men")
                        .imageUrl("https://wearhouseapparels.com/cdn/shop/files/0T4A8760.jpg?v=1748523102&width=480")
                        .price(new BigDecimal("899")).build(),

                Product.builder().title("Women Floral A-line Dress")
                        .description("Floral printed A-line dress. Soft viscose fabric with hidden zip and comfortable fit.")
                        .category("Women")
                        .imageUrl("https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRygV6LE_UlUl8_n_oLb1JIlYCRhrawBofR9ooDet22pp8bjREX9WwACjUOFTa4Og-MF6SgnjXR6VwQ9EWDyb4nph4uMb69hqMhTh6Z4ir5cNnHHZjymHh_Ug")
                        .price(new BigDecimal("1299")).build(),

                Product.builder().title("Men Denim Jeans - Regular")
                        .description("Classic regular-fit denim jeans. Durable fabric, stretch comfort, and reinforced stitching.")
                        .category("Men")
                        .imageUrl("https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQn4ASTDd_6Mmdc8wW4ACgfUgFd4x7-01LoG6pXn0wLDmMCXl7rcU-4w7NCD3-3vX1-K98BiwlmNLck8ZRs0456Q_KiIxwcjFCChqt-kULQ")
                        .price(new BigDecimal("1099")).build(),

                Product.builder().title("Women Sports Leggings")
                        .description("High-waist sports leggings. Four-way stretch, moisture-wicking fabric — ideal for gym and yoga.")
                        .category("Women")
                        .imageUrl("https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSCqzu18bm7bseRfpxar-mH3lENG5G5UrVN3znlzGIv-2tVM3ejgF6Pc8Vy8aFo151QKTYp7UYbmY3nwknGT0bXDkSmJdCljQA9VPzi6xSNLFXY3W2x0NmNqQ")
                        .price(new BigDecimal("799")).build(),

                Product.builder().title("Men Puffer Jacket")
                        .description("Warm and lightweight puffer jacket. Winter essential with zip front and insulated lining.")
                        .category("Men")
                        .imageUrl("https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSwW76859RrdS6rpYvbjFbM32a4PnPJ04s_cgh5wHm2wWHvJSeJn9Jm2FX6bxjJuHEB2rBXQs96ikqHZMRQ61bs_5GjrVG_ecdyKnP6BfreOfxT5CxNokIP")
                        .price(new BigDecimal("2199")).build(),

                Product.builder().title("Smart Fitness Band (Bluetooth 5.0)")
                        .description("Track steps, heart rate, and sleep with this smart fitness band. Compatible with Android and iOS via Bluetooth 5.0.")
                        .category("Electronics")
                        .imageUrl("https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTf-b8iTa8XtTciykeCmakVzoXqEa8vieABGznD_ovtasY7yzN8CjwmLvVC5KR25PNTPjyqeOZULOF_3r8AUk-QGArkJPeWjBzT7dCLkhycdnxP3oAAChvKOQ")
                        .price(new BigDecimal("1999")).build(),

                Product.builder().title("Wireless Earbuds with Mic")
                        .description("True wireless Bluetooth earbuds with deep bass, touch control, and in-built mic. Up to 20 hrs playtime.")
                        .category("Electronics")
                        .imageUrl("https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQoxMaKfPcLZSPro0lO9f0E1mHZCzMFDBZ6fk4RlzjK8VWdn6Bj1Aw0KEPP_1leC3rFqS0eLZAiMzepZtURR7SCqc11QcpFXnEgH9a3JyAY8kJn5okmAVZBSw")
                        .price(new BigDecimal("2499")).build(),

                Product.builder().title("Women Heeled Sandals")
                        .description("Chic block-heeled sandals with ankle strap closure. Perfect for parties, casual, or office wear.")
                        .category("Women")
                        .imageUrl("https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQX2xRjG3LPCn1iJaSG79-VSxjOs7d27jSEgHI32ItNrLQssykNUxJ16JDsNjgeRj4MtlRYOKkBKRu8kKZ_ju8YwH2CS1O7sJlYRMgHWCvJUb084cri0sQw_Rc")
                        .price(new BigDecimal("1399")).build(),

                Product.builder().title("Smartwatch with AMOLED Display")
                        .description("Premium smartwatch with AMOLED display, heart rate monitor, SpO2 sensor, and multi-sport modes.")
                        .category("Electronics")
                        .imageUrl("https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRu3RC5638Emk9unfb2I2AThN9za7WWzpeX_cj0t1k8pUtjIzAP7oyPIhOYvBGFtEKGr8Ixf4KZlzraiYp6nOfmejZRQEehq_8j5XK9CSlw6_9e5k-bNWKLC7XRyKS5qBJU6Z3Piztnzuo&usqp=CAc")
                        .price(new BigDecimal("4999")).build(),

                Product.builder().title("Bluetooth Portable Speaker")
                        .description("Compact Bluetooth speaker with deep bass, 12-hour battery life, and water-resistant design.")
                        .category("Electronics")
                        .imageUrl("https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQDrwrwA-fjOeHHb4yCNr3RZaek7wUKPSspbrYYv4wjA4ERfJ5vbgm2tHEZ8McQs9XsoDHFG7NGxBI-1tdGzeqxLemDhnuyBq_-KuIpzJSRs9YKya5zIskG912BTxM8mwBmz_p4LwI&usqp=CAc")
                        .price(new BigDecimal("2299")).build(),

                Product.builder().title("Women Leather Handbag")
                        .description("Stylish women’s leather handbag with spacious compartments and adjustable strap. Ideal for daily and office use.")
                        .category("Women")
                        .imageUrl("https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR6VsFBKvxQoUwfO6Ivt22nUkXtPO9wdqiMwbELWi6uZML03eYhotR7nKHNMmDhH71yO5C9WGXBU0J2wsfadLcnF2dW2gVG9N1tDMKHWO6Bryw_GaQkRXAH")
                        .price(new BigDecimal("1799")).build(),

                Product.builder().title("Home Decorative Table Lamp")
                        .description("Modern decorative table lamp with natural fiber shade and matte metal base.")
                        .category("Home")
                        .imageUrl("https://rukminim2.flixcart.com/image/612/612/xif0q/table-lamp/u/i/m/dark-brown-metal-table-lamp-with-natural-fiber-shade-1-decovibe-original-imahh6kzpjteruaj.jpeg?q=70")
                        .price(new BigDecimal("1199")).build()
        );

        productRepository.saveAll(products);
        System.out.println(" Seeded " + products.size() + " products successfully with updated working images!");
    }

    private void seedPromos() {
        if (promoRepository.count() > 0) return;

        PromoCode p1 = PromoCode.builder()
                .code("WELCOME10")
                .discountPercent(10)
                .validUntil(LocalDateTime.now().plusDays(60))
                .build();

        PromoCode p2 = PromoCode.builder()
                .code("SHOP20")
                .discountPercent(20)
                .validUntil(LocalDateTime.now().plusDays(90))
                .build();

        promoRepository.saveAll(List.of(p1, p2));
        System.out.println(" Seeded promo codes successfully!");
    }
}
