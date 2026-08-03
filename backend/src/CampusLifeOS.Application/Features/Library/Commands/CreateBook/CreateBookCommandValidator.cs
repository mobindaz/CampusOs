using FluentValidation;

namespace CampusLifeOS.Application.Features.Library.Commands.CreateBook;

public class CreateBookCommandValidator : AbstractValidator<CreateBookCommand>
{
    public CreateBookCommandValidator()
    {
        RuleFor(x => x.Data.ISBN).NotEmpty();
        RuleFor(x => x.Data.Title).NotEmpty();
        RuleFor(x => x.Data.Author).NotEmpty();
        RuleFor(x => x.Data.Publisher).NotEmpty();
        RuleFor(x => x.Data.RackLocation).NotEmpty();
        RuleFor(x => x.Data.TotalCopies).GreaterThan(0);
        RuleFor(x => x.Data.Price).GreaterThanOrEqualTo(0);
    }
}
