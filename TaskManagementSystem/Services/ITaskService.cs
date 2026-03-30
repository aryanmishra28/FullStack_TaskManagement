using TaskManagementSystem.Models;

namespace TaskManagementSystem.Services;

public interface ITaskService
{
    Task<IEnumerable<TaskItem>> GetAllTasks();

    Task<TaskItem?> GetTaskById(int id);

    Task<TaskItem> CreateTask(TaskItem task);

    Task<bool> UpdateTask(TaskItem task);

    Task<bool> DeleteTask(int id);
}
