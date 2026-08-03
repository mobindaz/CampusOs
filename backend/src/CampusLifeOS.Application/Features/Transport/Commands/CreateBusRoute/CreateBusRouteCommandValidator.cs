using FluentValidation;

namespace CampusLifeOS.Application.Features.Transport.Commands.CreateBusRoute;

public class CreateBusRouteCommandValidator : AbstractValidator<CreateBusRouteCommand>
{
    public CreateBusRouteCommandValidator()
    {
        RuleFor(v => v.Data.RouteName)
            .NotEmpty().WithMessage("Route Name is required.");

        RuleFor(v => v.Data.RouteNumber)
            .NotEmpty().WithMessage("Route Number is required.");

        RuleFor(v => v.Data.StartPoint)
            .NotEmpty().WithMessage("Start Point is required.");

        RuleFor(v => v.Data.EndPoint)
            .NotEmpty().WithMessage("End Point is required.");

        RuleFor(v => v.Data.Stops)
            .NotEmpty().WithMessage("Stops are required.");

        RuleFor(v => v.Data.MonthlyFee)
            .GreaterThan(0).WithMessage("Monthly Fee must be greater than 0.");

        RuleFor(v => v.Data.TotalSeats)
            .GreaterThan(0).WithMessage("Total Seats must be greater than 0.");
    }
}
