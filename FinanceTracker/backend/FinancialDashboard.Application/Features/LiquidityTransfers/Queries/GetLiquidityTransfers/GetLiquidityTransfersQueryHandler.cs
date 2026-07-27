using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Application.Interfaces;
using MediatR;

namespace FinancialDashboard.Application.Features.LiquidityTransfers.Queries.GetLiquidityTransfers
{
    public class GetLiquidityTransfersQueryHandler : IRequestHandler<GetLiquidityTransfersQuery, Result<IEnumerable<LiquidityTransferDto>>>
    {
        private readonly ILiquidityTransferRepository _repository;

        public GetLiquidityTransfersQueryHandler(ILiquidityTransferRepository repository)
        {
            _repository = repository;
        }

        public async Task<Result<IEnumerable<LiquidityTransferDto>>> Handle(GetLiquidityTransfersQuery request, CancellationToken cancellationToken)
        {
            var transfers = await _repository.GetAllAsync();

            var query = transfers.AsQueryable();

            if (request.UserId.HasValue)
            {
                query = query.Where(t => t.UserId == request.UserId.Value);
            }

            var dtos = query.Select(transfer => new LiquidityTransferDto
            {
                Id = transfer.Id,
                SourceWallet = transfer.SourceWallet,
                DestinationWallet = transfer.DestinationWallet,
                Amount = transfer.Amount,
                Status = transfer.Status,
                Notes = transfer.Notes,
                UserId = transfer.UserId,
                CreatedAt = transfer.CreatedAt
            }).ToList();

            return Result<IEnumerable<LiquidityTransferDto>>.Success(dtos);
        }
    }
}
