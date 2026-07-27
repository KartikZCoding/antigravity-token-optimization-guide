using System;
using System.Threading;
using System.Threading.Tasks;

namespace FinancialDashboard.Application.Interfaces
{
    public interface IUnitOfWork : IDisposable
    {
        Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
    }
}
