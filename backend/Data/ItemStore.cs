using System.Collections.Concurrent;
using KataryApi.Models;

namespace KataryApi.Data;

// Almacén en memoria: se reinicia cada vez que corres la API.
// Reto para casa: reemplázalo por una base de datos con Entity Framework Core.
public class ItemStore
{
    private readonly ConcurrentDictionary<int, Item> _items = new();
    private int _nextId;

    public ItemStore()
    {
        // Servicios de ejemplo de La Navaja (precio en COP, duración en minutos).
        Seed(new Item(0, "Corte clásico", "Corte a tijera y máquina con acabado a navaja.", "Corte", 25000, 30));
        Seed(new Item(0, "Fade moderno", "Degradado bajo, medio o alto con diseño a elección.", "Corte", 30000, 45));
        Seed(new Item(0, "Perfilado de barba", "Perfilado con navaja, toalla caliente y aceite.", "Barba", 18000, 20));
        Seed(new Item(0, "Combo corte + barba", "Corte a elección más perfilado completo de barba.", "Combo", 40000, 60));
        Seed(new Item(0, "Tratamiento capilar", "Limpieza profunda, masaje e hidratación del cuero cabelludo.", "Tratamiento", 35000, 40));
    }

    public IEnumerable<Item> GetAll() => _items.Values.OrderBy(i => i.Id);

    public Item? Get(int id) => _items.GetValueOrDefault(id);

    public Item Add(Item item)
    {
        var created = item with { Id = Interlocked.Increment(ref _nextId) };
        _items[created.Id] = created;
        return created;
    }

    public bool Remove(int id) => _items.TryRemove(id, out _);

    private void Seed(Item item) => Add(item);
}
