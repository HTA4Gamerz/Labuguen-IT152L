using Microsoft.AspNetCore.Mvc;
using Labuguen_Backend.Data;
using Labuguen_Backend.Models;

namespace Labuguen_Backend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class PostsController : ControllerBase {
    private readonly AppDbContext _context;
    public PostsController(AppDbContext context) { _context = context; }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] User user) {
        _context.Users.Add(user);
        await _context.SaveChangesAsync();
        return Ok(new { message = "User registered successfully!" });
    }
}