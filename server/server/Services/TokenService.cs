using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using server.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace server.Services
{
    public class TokenService : ITokenService
    {
        private readonly IConfiguration config;
        private readonly UserManager<User> userManager;

        public TokenService(
            IConfiguration config,
            UserManager<User> userManager)
        {
            this.config = config;
            this.userManager = userManager;
        }

        public async Task<(string Token, DateTime Expired)>
            CreateTokenAsync(User user)
        {
            // Create Claims
            var claims = new List<Claim>
            {
                new Claim(
                    ClaimTypes.NameIdentifier,
                    user.Id
                ),

                new Claim(
                    ClaimTypes.Name,
                    user.FullName
                ),

                new Claim(
                    ClaimTypes.Email,
                    user.Email!
                ),

                new Claim(
                    JwtRegisteredClaimNames.Jti,
                    Guid.NewGuid().ToString()
                )
            };

            // Get User Roles
            var roles = await userManager.GetRolesAsync(user);

            foreach (var role in roles)
            {
                claims.Add(
                    new Claim(ClaimTypes.Role, role)
                );
            }

            // Get Secret Key
            var secretKey = config["JWT:SecretKey"];

            if (string.IsNullOrEmpty(secretKey))
            {
                throw new InvalidOperationException(
                    "JWT SecretKey is not configured"
                );
            }

            // Create Security Key
            var securityKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(secretKey)
            );

            // Signing Credentials
            var signingCredentials = new SigningCredentials(
                securityKey,
                SecurityAlgorithms.HmacSha256
            );

            // Create JWT
            var token = new JwtSecurityToken(
                issuer: config["JWT:ValidIss"],
                audience: config["JWT:ValidAud"],
                expires: DateTime.UtcNow.AddHours(1),
                claims: claims,
                signingCredentials: signingCredentials
            );

            // Convert Token To String
            var tokenString = new JwtSecurityTokenHandler()
                .WriteToken(token);

            return (tokenString, token.ValidTo);
        }
    }
}