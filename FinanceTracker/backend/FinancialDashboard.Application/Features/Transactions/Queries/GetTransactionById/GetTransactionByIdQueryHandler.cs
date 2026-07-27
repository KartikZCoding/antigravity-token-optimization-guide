using System.Threading;
using System.Threading.Tasks;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Application.Interfaces;
using MediatR;

namespace FinancialDashboard.Application.Features.Transactions.Queries.GetTransactionById
{
    public class GetTransactionByIdQueryHandler : IRequestHandler<GetTransactionByIdQuery, Result<TransactionDto>>
    {
        private readonly ITransactionRepository _transactionRepository;

        public GetTransactionByIdQueryHandler(ITransactionRepository transactionRepository)
        {
            _transactionRepository = transactionRepository;
        }

        public async Task<Result<TransactionDto>> Handle(GetTransactionByIdQuery request, CancellationToken cancellationToken)
        {
            var transaction = await _transactionRepository.GetByIdAsync(request.Id);

            if (transaction == null)
            {
                return Result<TransactionDto>.Failure("Transaction not found.");
            }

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
