using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FinancialDashboard.Domain.Entities;

namespace FinancialDashboard.Application.Interfaces
{
    public interface ILiquidityTransferRepository
    {
        Task<LiquidityTransfer?> GetByIdAsync(Guid id);
        Task<IEnumerable<LiquidityTransfer>> GetAllAsync();
        Task AddAsync(LiquidityTransfer transfer);
        void Update(LiquidityTransfer transfer);
        void Delete(LiquidityTransfer transfer);
    }
}
