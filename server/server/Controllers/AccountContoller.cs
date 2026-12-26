using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using server.DTO;
using server.Models;
using server.Services;

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AccountController : ControllerBase
    {
        private readonly UserManager<User> userManager;
        private readonly ITokenService tokenService;

        public AccountController(
            UserManager<User> userManager,
            ITokenService tokenService)
        {
            this.userManager = userManager;
            this.tokenService = tokenService;
        }

        // POST: api/account/register
        [HttpPost("register")]
        public async Task<IActionResult> Register(
            RegisterDto userDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var existingUser =
                await userManager.FindByEmailAsync(userDto.Email);

            if (existingUser != null)
            {
                return BadRequest(new
                {
                    message = "Email already exists"
                });
            }

            var user = new User
            {
                FullName = userDto.FullName,
                Email = userDto.Email,
                UserName = userDto.Email
            };

            var result = await userManager.CreateAsync(
                user,
                userDto.Password
            );

            if (result.Succeeded)
            {
                return Ok(new
                {
                    message = "Account created successfully"
                });
            }

            return BadRequest(result.Errors);
        }

        // POST: api/account/login
        [HttpPost("login")]
        public async Task<IActionResult> Login(
            LoginDto userDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Find User
            var userFromDb =
                await userManager.FindByEmailAsync(userDto.Email);

            if (userFromDb == null)
            {
                return Unauthorized(
                    "Invalid email or password"
                );
            }

            // Check Password
            var passwordCorrect =
                await userManager.CheckPasswordAsync(
                    userFromDb,
                    userDto.Password
                );

            if (!passwordCorrect)
            {
                return Unauthorized(
                    "Invalid email or password"
                );
            }

            // Generate JWT
            var result =
                await tokenService.CreateTokenAsync(userFromDb);

            return Ok(new
            {
                token = result.Token,
                expired = result.Expired
            });
        }
    }
}