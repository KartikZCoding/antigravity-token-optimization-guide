using System;
using System.Threading;
using System.Threading.Tasks;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.Interfaces;
using FinancialDashboard.Domain.Entities;
using FinancialDashboard.Domain.Enums;
using MediatR;

namespace FinancialDashboard.Application.Features.LiquidityTransfers.Commands.UpdateTransferStatus
{
    public class UpdateTransferStatusCommandHandler : IRequestHandler<UpdateTransferStatusCommand, Result<bool>>
    {
        private readonly ILiquidityTransferRepository _repository;
        private readonly ITransactionRepository _transactionRepository;
        private readonly IUnitOfWork _unitOfWork;

        public UpdateTransferStatusCommandHandler(ILiquidityTransferRepository repository, ITransactionRepository transactionRepository, IUnitOfWork unitOfWork)
        {
            _repository = repository;
            _transactionRepository = transactionRepository;
            _unitOfWork = unitOfWork;
        }

        public async Task<Result<bool>> Handle(UpdateTransferStatusCommand request, CancellationToken cancellationToken)
        {
            var transfer = await _repository.GetByIdAsync(request.Id);

            if (transfer == null)
            {
                return Result<bool>.Failure("Transfer not found.");
            }

            if (request.Status == TransferStatus.Pending)
            {
                return Result<bool>.Failure("Cannot revert status to Pending.");
            }

            if (transfer.Status != TransferStatus.Pending)
            {
                return Result<bool>.Failure("Can only update status of a Pending transfer.");
            }

            transfer.Status = request.Status;

            if (request.Status == TransferStatus.Completed)
            {
                var expense = new Transaction
                {
                    Id = Guid.NewGuid(),
                    Amount = transfer.Amount,
                    Description = $"Transfer to {transfer.DestinationWallet} wallet",
                    Type = TransactionType.Expense,
                    WalletType = transfer.SourceWallet,
                    UserId = transfer.UserId,
                    CreatedAt = DateTime.UtcNow
                };

                var income = new Transaction
                {
                    Id = Guid.NewGuid(),
                    Amount = transfer.Amount,
                    Description = $"Transfer from {transfer.SourceWallet} wallet",
                    Type = TransactionType.Income,
                    WalletType = transfer.DestinationWallet,
                    UserId = transfer.UserId,
                    CreatedAt = DateTime.UtcNow
                };

                await _transactionRepository.AddAsync(expense);
                await _transactionRepository.AddAsync(income);
            }

            _repository.Update(transfer);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            return Result<bool>.Success(true);
        }
    }
}
