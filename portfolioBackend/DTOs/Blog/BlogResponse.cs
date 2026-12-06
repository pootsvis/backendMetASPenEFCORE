namespace portfolioBackend.DTOs.Blog;

public class BlogResponse
{
    public int Id { get; set; }
    public string Titel { get; set; }
    public string Inhoud { get; set; }
    public DateOnly PublicatieDatum { get; set; }
}