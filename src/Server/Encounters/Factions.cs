namespace OreanasOffice.Server.Encounters;

// knowledge/features/factions.md: a group of the encounter's creatures with a name and a ring
// colour. Color is "#rrggbb" in lower case.
public record Faction(Guid Id, string Name, string Color);

// The rules for an encounter's factions. The list is ordered and its first faction is the
// default: creatures without a FactionId belong to it, and it can't be deleted. Null (or an
// empty list) means only the default, "Gegner" in red, which the app names itself.
public static class FactionRules
{
    public const int MaxFactions = 8;
    public const int NameMaxLength = 40;
    public const int ColorLength = 7;

    // Null when the factions are valid, else the offending field: "factions" for the list
    // (more than MaxFactions), "factions[i]" for an entry (empty id, an id used twice, a name
    // that is empty, too long or taken ignoring case, or a colour that isn't "#rrggbb").
    public static string? Check(IReadOnlyList<Faction?>? factions)
    {
        if (factions is null)
        {
            return null;
        }

        if (factions.Count > MaxFactions)
        {
            return "factions";
        }

        var ids = new HashSet<Guid>();
        var names = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        for (var i = 0; i < factions.Count; i++)
        {
            var faction = factions[i];
            var name = (faction?.Name ?? "").Trim();
            if (faction is null
                || faction.Id == Guid.Empty
                || !ids.Add(faction.Id)
                || name.Length is 0 or > NameMaxLength
                || !names.Add(name)
                || !IsColor(faction.Color))
            {
                return $"factions[{i}]";
            }
        }

        return null;
    }

    // Checked factions as they are stored: names trimmed, colours in lower case, and null for
    // an empty list.
    public static List<Faction>? Normalize(IReadOnlyList<Faction?>? factions) =>
        factions is null or { Count: 0 }
            ? null
            : [.. factions.Select(f => f! with { Name = f.Name.Trim(), Color = f.Color.ToLowerInvariant() })];

    // Whether a creature may belong to this faction: null (the default) always, else one of
    // the encounter's factions.
    public static bool Known(List<Faction>? factions, Guid? factionId) =>
        factionId is not { } id || (factions?.Any(f => f.Id == id) ?? false);

    // The id a token stores: null for the default faction, which is the first one.
    public static Guid? Stored(List<Faction>? factions, Guid? factionId) =>
        factionId is { } id && factions is [var first, ..] && first.Id == id ? null : factionId;

    // The faction a creature belongs to; null while the encounter has only the implicit default.
    public static Faction? Of(List<Faction>? factions, Guid? factionId) =>
        factions is null or { Count: 0 }
            ? null
            : factions.FirstOrDefault(f => f.Id == factionId) ?? factions[0];

    private static bool IsColor(string? color) =>
        color is { Length: ColorLength } && color[0] == '#' && color[1..].All(char.IsAsciiHexDigit);
}
