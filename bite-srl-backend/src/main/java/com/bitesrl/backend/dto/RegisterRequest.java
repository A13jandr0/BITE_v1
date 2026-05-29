package com.bitesrl.backend.dto;

import com.bitesrl.backend.model.Rol;
import lombok.Data;

@Data
public class RegisterRequest {
    private String nombre;
    private String email;
    private String password;
    private Rol rol;
}
