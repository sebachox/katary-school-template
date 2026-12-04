namespace KataryApi.Models;

// Servicio de la barbería La Navaja.
// DurationMinutes: duración del servicio en minutos (dato extra de IDEA.md).
public record Item(int Id, string Name, string Description, string Category, decimal Price, int DurationMinutes);
