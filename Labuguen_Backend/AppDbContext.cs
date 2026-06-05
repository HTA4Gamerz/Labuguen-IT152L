using Microsoft.EntityFrameworkCore;
using Labuguen_Backend.Models;

namespace Labuguen_Backend.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<User> Users { get; set; }
}