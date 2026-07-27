using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Application.Interfaces;
using MediatR;

namespace FinancialDashboard.Application.Features.Transactions.Queries.GetTransactions
{
    public class GetTransactionsQueryHandler : IRequestHandler<GetTransactionsQuery, Result<IEnumerable<TransactionDto>>>
    {
        private readonly ITransactionRepository _transactionRepository;

        public GetTransactionsQueryHandler(ITransactionRepository transactionRepository)
        {
            _transactionRepository = transactionRepository;
        }

        public Task<Result<IEnumerable<TransactionDto>>> Handle(GetTransactionsQuery request, CancellationToken cancellationToken)
        {
            var query = _transactionRepository.GetQueryable();

            if (request.UserId.HasValue)
            {
                query = query.Where(t => t.UserId == request.UserId.Value);
            }

            if (request.Type.HasValue)
            {
                query = query.Where(t => t.Type == request.Type.Value);
            }

            if (request.WalletType.HasValue)
            {
                query = query.Where(t => t.WalletType == request.WalletType.Value);
            }

            var dtos = query.Select(transaction => new TransactionDto
            {
                Id = transaction.Id,
                Amount = transaction.Amount,
                Description = transaction.Description,
                Type = transaction.Type,
                WalletType = transaction.WalletType,
                UserId = transaction.UserId,
                CreatedAt = transaction.CreatedAt
            }).ToList();

            return Task.FromResult(Result<IEnumerable<TransactionDto>>.Success(dtos));
        }
    }
}
