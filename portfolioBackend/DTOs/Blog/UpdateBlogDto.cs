namespace portfolioBackend.DTOs.Blog;

public class UpdateBlogDto
{
    public string? Titel { get; set; }
    public string? Inhoud { get; set; }
    [NotInFuture]
    public DateOnly? PublicatieDatum { get; set; }
}