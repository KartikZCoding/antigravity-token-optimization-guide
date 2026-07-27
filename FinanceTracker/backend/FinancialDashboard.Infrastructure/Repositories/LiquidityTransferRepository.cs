using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FinancialDashboard.Application.Interfaces;
using FinancialDashboard.Domain.Entities;
using FinancialDashboard.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace FinancialDashboard.Infrastructure.Repositories
{
    public class LiquidityTransferRepository : ILiquidityTransferRepository
    {
        private readonly AppDbContext _context;

        public LiquidityTransferRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<LiquidityTransfer?> GetByIdAsync(Guid id)
        {
            return await _context.LiquidityTransfers.FindAsync(id);
        }

        public async Task<IEnumerable<LiquidityTransfer>> GetAllAsync()
        {
            return await _context.LiquidityTransfers.ToListAsync();
        }

        public async Task AddAsync(LiquidityTransfer transfer)
        {
            await _context.LiquidityTransfers.AddAsync(transfer);
        }

        public void Update(LiquidityTransfer transfer)
        {
            _context.LiquidityTransfers.Update(transfer);
        }

        public void Delete(LiquidityTransfer transfer)
        {
            _context.LiquidityTransfers.Remove(transfer);
        }
    }
}
