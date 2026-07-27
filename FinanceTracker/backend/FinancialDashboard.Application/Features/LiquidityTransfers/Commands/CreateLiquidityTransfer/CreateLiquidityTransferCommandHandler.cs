using System;
using System.Threading;
using System.Threading.Tasks;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Application.Interfaces;
using FinancialDashboard.Domain.Entities;
using FinancialDashboard.Domain.Enums;
using MediatR;

namespace FinancialDashboard.Application.Features.LiquidityTransfers.Commands.CreateLiquidityTransfer
{
    public class CreateLiquidityTransferCommandHandler : IRequestHandler<CreateLiquidityTransferCommand, Result<LiquidityTransferDto>>
    {
        private readonly ILiquidityTransferRepository _repository;
        private readonly IUnitOfWork _unitOfWork;

        public CreateLiquidityTransferCommandHandler(ILiquidityTransferRepository repository, IUnitOfWork unitOfWork)
        {
            _repository = repository;
            _unitOfWork = unitOfWork;
        }

        public async Task<Result<LiquidityTransferDto>> Handle(CreateLiquidityTransferCommand request, CancellationToken cancellationToken)
        {
            var transfer = new LiquidityTransfer
            {
                Id = Guid.NewGuid(),
                SourceWallet = request.SourceWallet,
                DestinationWallet = request.DestinationWallet,
                Amount = request.Amount,
                Status = TransferStatus.Pending,
                Notes = request.Notes,
                UserId = request.UserId,
                CreatedAt = DateTime.UtcNow
            };

            await _repository.AddAsync(transfer);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            var dto = new LiquidityTransferDto
            {
                Id = transfer.Id,
                SourceWallet = transfer.SourceWallet,
                DestinationWallet = transfer.DestinationWallet,
                Amount = transfer.Amount,
                Status = transfer.Status,
                Notes = transfer.Notes,
                UserId = transfer.UserId,
                CreatedAt = transfer.CreatedAt
            };

            return Result<LiquidityTransferDto>.Success(dto);
        }
    }
}
