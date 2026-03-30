using Microsoft.EntityFrameworkCore;
using TaskManagementSystem.Data;
using TaskManagementSystem.Models;

namespace TaskManagementSystem.Repositories;

public class TaskRepository : ITaskRepository
{
    private readonly TaskDbContext _context;

    public TaskRepository(TaskDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<TaskItem>> GetAllTasks()
    {
        return await _context.TaskItems
            .AsNoTracking()
            .OrderBy(t => t.Id)
            .ToListAsync();
    }

    public async Task<TaskItem?> GetTaskById(int id)
    {
        return await _context.TaskItems
            .AsNoTracking()
            .FirstOrDefaultAsync(t => t.Id == id);
    }

    public async Task<TaskItem> AddTask(TaskItem task)
    {
        if (task.CreatedAt == default)
        {
            task.CreatedAt = DateTime.UtcNow;
        }

        await _context.TaskItems.AddAsync(task);
        await _context.SaveChangesAsync();

        return task;
    }

    public async Task<bool> UpdateTask(TaskItem task)
    {
        var existingTask = await _context.TaskItems.FirstOrDefaultAsync(t => t.Id == task.Id);
        if (existingTask is null)
        {
            return false;
        }

        existingTask.Title = task.Title;
        existingTask.Description = task.Description;
        existingTask.IsCompleted = task.IsCompleted;

        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteTask(int id)
    {
        var existingTask = await _context.TaskItems.FirstOrDefaultAsync(t => t.Id == id);
        if (existingTask is null)
        {
            return false;
        }

        _context.TaskItems.Remove(existingTask);
        await _context.SaveChangesAsync();
        return true;
    }
}
