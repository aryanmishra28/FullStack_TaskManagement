using TaskManagementSystem.Models;

namespace TaskManagementSystem.Repositories;

public interface ITaskRepository
{
    Task<IEnumerable<TaskItem>> GetAllTasks();

    Task<TaskItem?> GetTaskById(int id);

    Task<TaskItem> AddTask(TaskItem task);

    Task<bool> UpdateTask(TaskItem task);

    Task<bool> DeleteTask(int id);
}
