using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using server.Models;

namespace server.DataBases
{
    public class AxiomContext : IdentityDbContext<User>
    {
        public AxiomContext(DbContextOptions<AxiomContext> options)
            : base(options)
        {
        }
    }
}