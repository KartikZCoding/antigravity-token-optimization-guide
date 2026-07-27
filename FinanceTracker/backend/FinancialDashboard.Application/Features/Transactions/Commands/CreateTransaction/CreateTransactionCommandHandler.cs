using System;
using System.Threading;
using System.Threading.Tasks;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Application.Interfaces;
using FinancialDashboard.Domain.Entities;
using MediatR;

namespace FinancialDashboard.Application.Features.Transactions.Commands.CreateTransaction
{
    public class CreateTransactionCommandHandler : IRequestHandler<CreateTransactionCommand, Result<TransactionDto>>
    {
        private readonly ITransactionRepository _transactionRepository;
        private readonly IUnitOfWork _unitOfWork;

        public CreateTransactionCommandHandler(ITransactionRepository transactionRepository, IUnitOfWork unitOfWork)
        {
            _transactionRepository = transactionRepository;
            _unitOfWork = unitOfWork;
        }

        public async Task<Result<TransactionDto>> Handle(CreateTransactionCommand request, CancellationToken cancellationToken)
        {
            var transaction = new Transaction
            {
                Id = Guid.NewGuid(),
                Amount = request.Amount,
                Description = request.Description,
                Type = request.Type,
                WalletType = request.WalletType,
                UserId = request.UserId,
                CreatedAt = DateTime.UtcNow
            };

            await _transactionRepository.AddAsync(transaction);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            var dto = new TransactionDto
            {
                Id = transaction.Id,
                Amount = transaction.Amount,
                Description = transaction.Description,
                Type = transaction.Type,
                WalletType = transaction.WalletType,
                UserId = transaction.UserId,
                CreatedAt = transaction.CreatedAt
            };

            return Result<TransactionDto>.Success(dto);
        }
    }
}
