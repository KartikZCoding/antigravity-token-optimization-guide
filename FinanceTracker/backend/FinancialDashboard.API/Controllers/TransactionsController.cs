using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Application.Features.Transactions.Commands.CreateTransaction;
using FinancialDashboard.Application.Features.Transactions.Commands.DeleteTransaction;
using FinancialDashboard.Application.Features.Transactions.Queries.GetTransactionById;
using FinancialDashboard.Application.Features.Transactions.Queries.GetTransactions;
using FinancialDashboard.Domain.Enums;
using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace FinancialDashboard.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public sealed class TransactionsController : ControllerBase
    {
        private readonly ISender _mediator;

        public TransactionsController(ISender mediator)
        {
            _mediator = mediator;
        }

        /// <summary>Creates a new transaction.</summary>
        [HttpPost]
        [ProducesResponseType(typeof(TransactionDto), StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<TransactionDto>> Create(
            [FromBody] CreateTransactionCommand command,
            CancellationToken cancellationToken)
        {
            Result<TransactionDto> result = await _mediator.Send(command, cancellationToken);
            return result.IsSuccess
                ? CreatedAtAction(nameof(GetById), new { id = result.Value!.Id }, result.Value)
                : BadRequest(result.Error);
        }

        /// <summary>Gets a transaction by ID.</summary>
        [HttpGet("{id:guid}")]
        [ProducesResponseType(typeof(TransactionDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<TransactionDto>> GetById(
            Guid id,
            CancellationToken cancellationToken)
        {
            Result<TransactionDto> result = await _mediator.Send(
                new GetTransactionByIdQuery(id), cancellationToken);
            return result.IsSuccess ? Ok(result.Value) : NotFound(result.Error);
        }

        /// <summary>Gets all transactions with optional filters.</summary>
        [HttpGet]
        [ProducesResponseType(typeof(IEnumerable<TransactionDto>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<TransactionDto>>> GetAll(
            [FromQuery] Guid? userId,
            [FromQuery] TransactionType? type,
            [FromQuery] WalletType? walletType,
            CancellationToken cancellationToken)
        {
            Result<IEnumerable<TransactionDto>> result = await _mediator.Send(
                new GetTransactionsQuery(userId, type, walletType), cancellationToken);
            return result.IsSuccess ? Ok(result.Value) : BadRequest(result.Error);
        }

        /// <summary>Deletes a transaction.</summary>
        [HttpDelete("{id:guid}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Delete(
            Guid id,
            CancellationToken cancellationToken)
        {
            Result<bool> result = await _mediator.Send(
                new DeleteTransactionCommand(id), cancellationToken);
            return result.IsSuccess ? NoContent() : NotFound(result.Error);
        }
    }
}
