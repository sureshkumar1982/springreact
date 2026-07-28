package com.springreact.dto;

import jakarta.validation.constraints.NotBlank;

public class TaskDtos {

    public record TaskRequest(
            @NotBlank String title,
            String description,
            Boolean completed
    ) {}

    public record TaskResponse(
            Long id,
            String title,
            String description,
            boolean completed
    ) {}
}
