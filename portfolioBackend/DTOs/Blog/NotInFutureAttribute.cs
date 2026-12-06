using System.ComponentModel.DataAnnotations;

namespace portfolioBackend.DTOs.Blog;

public class NotInFutureAttribute : ValidationAttribute
{
    protected override ValidationResult? IsValid(object? value, ValidationContext context)
    {
        if (value is DateOnly date && date > DateOnly.FromDateTime(DateTime.Today))
        {
            return new ValidationResult("De publicatiedatum mag niet in de toekomst liggen.");
        }
        return ValidationResult.Success;
    }
}