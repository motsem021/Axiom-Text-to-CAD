using server.Models;

namespace server.Services
{
    public interface ITokenService
    {
        Task<(string Token, DateTime Expired)>
            CreateTokenAsync(User user);
    }
}