package com.springreact.service;

import com.springreact.dto.TaskDtos.TaskRequest;
import com.springreact.dto.TaskDtos.TaskResponse;
import com.springreact.exception.ApiException;
import com.springreact.model.Task;
import com.springreact.model.User;
import com.springreact.repository.TaskRepository;
import com.springreact.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public List<TaskResponse> getMyTasks(String email) {
        Long userId = currentUserId(email);
        return taskRepository.findByOwnerId(userId).stream()
                .map(this::toResponse)
                .toList();
    }

    public TaskResponse createTask(String email, TaskRequest request) {
        Long userId = currentUserId(email);

        Task task = Task.builder()
                .title(request.title())
                .description(request.description())
                .completed(request.completed() != null && request.completed())
                .ownerId(userId)
                .build();

        return toResponse(taskRepository.save(task));
    }

    public TaskResponse updateTask(String email, Long taskId, TaskRequest request) {
        Task task = getOwnedTask(email, taskId);

        task.setTitle(request.title());
        task.setDescription(request.description());
        if (request.completed() != null) {
            task.setCompleted(request.completed());
        }

        return toResponse(taskRepository.save(task));
    }

    public void deleteTask(String email, Long taskId) {
        Task task = getOwnedTask(email, taskId);
        taskRepository.delete(task);
    }

    private Task getOwnedTask(String email, Long taskId) {
        Long userId = currentUserId(email);
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ApiException("Task not found", HttpStatus.NOT_FOUND));

        if (!task.getOwnerId().equals(userId)) {
            throw new ApiException("You do not have access to this task", HttpStatus.FORBIDDEN);
        }
        return task;
    }

    private Long currentUserId(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ApiException("User not found", HttpStatus.NOT_FOUND));
        return user.getId();
    }

    private TaskResponse toResponse(Task task) {
        return new TaskResponse(task.getId(), task.getTitle(), task.getDescription(), task.isCompleted());
    }
}
