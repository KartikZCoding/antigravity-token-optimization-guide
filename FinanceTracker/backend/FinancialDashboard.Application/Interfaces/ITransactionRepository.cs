using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FinancialDashboard.Domain.Entities;

namespace FinancialDashboard.Application.Interfaces
{
    public interface ITransactionRepository
    {
        Task<Transaction?> GetByIdAsync(Guid id);
        Task<IEnumerable<Transaction>> GetAllAsync();
        System.Linq.IQueryable<Transaction> GetQueryable();
        Task AddAsync(Transaction transaction);
        void Update(Transaction transaction);
        void Delete(Transaction transaction);
    }
}
