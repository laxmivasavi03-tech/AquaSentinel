
package com.sample.watermanagement.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sample.watermanagement.entity.User;
import com.sample.watermanagement.service.UserService;
import com.sample.watermanagement.dto.LoginRequest;

import com.sample.watermanagement.dto.AuthResponse;
import com.sample.watermanagement.security.JwtService;
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtService jwtService;
    // USER REGISTRATION
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {

        try {
            User savedUser = userService.registerUser(user);

            savedUser.setPassword(null);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(savedUser);

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }


	@PostMapping("/login")
	public ResponseEntity<?> loginUser(@RequestBody LoginRequest request) {
	
	    try {
	
	        // Verify email and password
	        User user = userService.loginUser(
	                request.getEmail(),
	                request.getPassword()
	        );
	
	        // Generate JWT token
	        String token = jwtService.generateToken(user.getEmail());
	
	        // Prepare response
	        AuthResponse response = new AuthResponse(
	                token,
	                user.getUserId(),
	                user.getFullName(),
	                user.getEmail(),
	                user.getRole()
	        );
	
	        return ResponseEntity.ok(response);
	
	    } catch (RuntimeException e) {
	
	        return ResponseEntity
	                .status(HttpStatus.UNAUTHORIZED)
	                .body(e.getMessage());
	    }
	}

}
