using TaskManagementSystem.Models;
using TaskManagementSystem.Repositories;

namespace TaskManagementSystem.Services;

public class TaskService : ITaskService
{
    private readonly ITaskRepository _taskRepository;

    public TaskService(ITaskRepository taskRepository)
    {
        _taskRepository = taskRepository;
    }

    public async Task<IEnumerable<TaskItem>> GetAllTasks()
    {
        return await _taskRepository.GetAllTasks();
    }

    public async Task<TaskItem?> GetTaskById(int id)
    {
        if (id <= 0)
        {
            return null;
        }

        return await _taskRepository.GetTaskById(id);
    }

    public async Task<TaskItem> CreateTask(TaskItem task)
    {
        ValidateTask(task);

        task.Title = task.Title.Trim();
        task.CreatedAt = DateTime.UtcNow;

        return await _taskRepository.AddTask(task);
    }

    public async Task<bool> UpdateTask(TaskItem task)
    {
        ValidateTask(task);

        if (task.Id <= 0)
        {
            return false;
        }

        var existingTask = await _taskRepository.GetTaskById(task.Id);
        if (existingTask is null)
        {
            return false;
        }

        task.Title = task.Title.Trim();
        task.CreatedAt = existingTask.CreatedAt;

        return await _taskRepository.UpdateTask(task);
    }

    public async Task<bool> DeleteTask(int id)
    {
        if (id <= 0)
        {
            return false;
        }

        return await _taskRepository.DeleteTask(id);
    }

    private static void ValidateTask(TaskItem task)
    {
        if (task is null)
        {
            throw new ArgumentNullException(nameof(task));
        }

        if (string.IsNullOrWhiteSpace(task.Title))
        {
            throw new ArgumentException("Task title is required.", nameof(task.Title));
        }

        if (task.Title.Trim().Length > 100)
        {
            throw new ArgumentException("Task title cannot exceed 100 characters.", nameof(task.Title));
        }
    }
}
