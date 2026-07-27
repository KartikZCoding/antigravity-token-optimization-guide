using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using FinancialDashboard.Application.Common;
using FinancialDashboard.Application.DTOs;
using FinancialDashboard.Application.Features.LiquidityTransfers.Commands.CreateLiquidityTransfer;
using FinancialDashboard.Application.Features.LiquidityTransfers.Commands.UpdateTransferStatus;
using FinancialDashboard.Application.Features.LiquidityTransfers.Queries.GetLiquidityTransfers;
using MediatR;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace FinancialDashboard.API.Controllers
{
    [ApiController]
    [Route("api/liquidity-transfers")]
    public sealed class LiquidityTransfersController : ControllerBase
    {
        private readonly ISender _mediator;

        public LiquidityTransfersController(ISender mediator)
        {
            _mediator = mediator;
        }

        /// <summary>Creates a new liquidity transfer.</summary>
        [HttpPost]
        [ProducesResponseType(typeof(LiquidityTransferDto), StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<LiquidityTransferDto>> Create(
            [FromBody] CreateLiquidityTransferCommand command,
            CancellationToken cancellationToken)
        {
            Result<LiquidityTransferDto> result = await _mediator.Send(command, cancellationToken);
            return result.IsSuccess
                ? StatusCode(StatusCodes.Status201Created, result.Value)
                : BadRequest(result.Error);
        }

        /// <summary>Gets all liquidity transfers.</summary>
        [HttpGet]
        [ProducesResponseType(typeof(IEnumerable<LiquidityTransferDto>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<LiquidityTransferDto>>> GetAll(
            [FromQuery] Guid? userId,
            CancellationToken cancellationToken)
        {
            Result<IEnumerable<LiquidityTransferDto>> result = await _mediator.Send(
                new GetLiquidityTransfersQuery(userId), cancellationToken);
            return result.IsSuccess ? Ok(result.Value) : BadRequest(result.Error);
        }

        /// <summary>Updates the status of a liquidity transfer.</summary>
        [HttpPatch("{id:guid}/status")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateStatus(
            Guid id,
            [FromBody] UpdateTransferStatusCommand command,
            CancellationToken cancellationToken)
        {
            if (id != command.Id)
            {
                return BadRequest("ID in URL does not match ID in body.");
            }

            Result<bool> result = await _mediator.Send(command, cancellationToken);
            return result.IsSuccess ? NoContent() : BadRequest(result.Error);
        }
    }
}
