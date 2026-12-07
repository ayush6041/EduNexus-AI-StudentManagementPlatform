package com.ayush.SMS.Controller;

import com.ayush.SMS.DTO.Dtos.ChatRequest;
import com.ayush.SMS.DTO.Dtos.ChatResponse;
import com.ayush.SMS.Service.ChatService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    /** Teachers / admins (your existing SecurityConfig already limits /api/** to staff). */
    @PostMapping("/chat")
    public ChatResponse staffChat(@Valid @RequestBody ChatRequest request) {
        return chatService.chat(request.message(), true);
    }

    /** Students (SecurityConfig limits /api/me/** to STUDENT). */
    @PostMapping("/me/chat")
    public ChatResponse studentChat(@Valid @RequestBody ChatRequest request) {
        return chatService.chat(request.message(), false);
    }
}