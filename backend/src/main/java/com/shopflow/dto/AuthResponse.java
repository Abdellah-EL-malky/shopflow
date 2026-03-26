package com.shopflow.dto;
import lombok.*;
@Data @AllArgsConstructor
public class AuthResponse {
    private String token, email, firstName, lastName, role;
}
