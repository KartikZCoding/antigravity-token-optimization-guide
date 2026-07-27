using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FinancialDashboard.Application.Interfaces;
using FinancialDashboard.Domain.Entities;
using FinancialDashboard.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace FinancialDashboard.Infrastructure.Repositories
{
    public class TransactionRepository : ITransactionRepository
    {
        private readonly AppDbContext _context;

        public TransactionRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Transaction?> GetByIdAsync(Guid id)
        {
            return await _context.Transactions.FindAsync(id);
        }

        public async Task<IEnumerable<Transaction>> GetAllAsync()
        {
            return await _context.Transactions.ToListAsync();
        }

        public System.Linq.IQueryable<Transaction> GetQueryable()
        {
            return _context.Transactions.AsQueryable();
        }

        public async Task AddAsync(Transaction transaction)
        {
            await _context.Transactions.AddAsync(transaction);
        }

        public void Update(Transaction transaction)
        {
            _context.Transactions.Update(transaction);
        }

        public void Delete(Transaction transaction)
        {
            _context.Transactions.Remove(transaction);
        }
    }
}
