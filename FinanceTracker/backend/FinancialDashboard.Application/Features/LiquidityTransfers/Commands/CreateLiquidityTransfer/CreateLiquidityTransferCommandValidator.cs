using FluentValidation;

namespace FinancialDashboard.Application.Features.LiquidityTransfers.Commands.CreateLiquidityTransfer
{
    public class CreateLiquidityTransferCommandValidator : AbstractValidator<CreateLiquidityTransferCommand>
    {
        public CreateLiquidityTransferCommandValidator()
        {
            RuleFor(x => x.Amount).GreaterThan(0).WithMessage("Amount must be greater than zero.");
            RuleFor(x => x.SourceWallet).IsInEnum();
            RuleFor(x => x.DestinationWallet).IsInEnum();
            RuleFor(x => x.UserId).NotEmpty();
            RuleFor(x => x).Must(x => x.SourceWallet != x.DestinationWallet)
                .WithMessage("SourceWallet cannot equal DestinationWallet.");
        }
    }
}
