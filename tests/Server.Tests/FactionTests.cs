using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using OreanasOffice.Server.Api;
using OreanasOffice.Server.Encounters;
using OreanasOffice.Server.Sync;
using OreanasOffice.Server.Table;
using OreanasOffice.Server.Tests.Images;
using static OreanasOffice.Server.Tests.SyncTestApi;

namespace OreanasOffice.Server.Tests;

// Factions (knowledge/features/factions.md): groups of an encounter's creatures with a name
// and a ring colour. Prepared offline and pushed with the encounter; at the table everyone
// sees the colour, only the session DM which faction it is.
public sealed class FactionTests(AppFixture fixture) : IClassFixture<AppFixture>
{
    private static readonly Guid Gegner = Guid.NewGuid();
    private static readonly Guid Allies = Guid.NewGuid();

    private AppFactory App => fixture.App;

    // The encounter's factions: "Gegner" renamed to "Orks", and "Verbündete" in green, pushed
    // with untrimmed names and an upper-case colour. The ogre joins the allies.
    private static async Task PrepareAsync(EncounterTable table)
    {
        var encounter = await table.Dm.FetchOneAsync(table.CampaignId, table.Encounter.Id);
        var data = encounter.Encounter!;
        var tokens = data.Tokens
            .Select(t => (t.X, t.Y) == (1, 3) ? t with { FactionId = Allies } : t with { FactionId = Gegner })
            .ToArray();
        var item = Encounter(
            table.CampaignId, table.Session.Id, data.BattleMapId, encounter.Id, encounter.Version, data.Name, data.Status, data.ArchivedAt, tokens);
        var pushed = await table.Dm.PushOneAsync(item with
        {
            Encounter = item.Encounter! with
            {
                Factions = [new Faction(Gegner, " Orks ", "#e5484d"), new Faction(Allies, "Verbündete", "#4CC76A")],
            },
        });
        Assert.Equal(SyncOutcome.Saved, pushed.Outcome);
    }

    [Fact]
    public async Task Factions_are_pushed_with_the_encounter_and_pulled_back_tidied()
    {
        var table = await App.CreateEncounterTableAsync();

        await PrepareAsync(table);

        var pulled = (await table.Dm.FetchOneAsync(table.CampaignId, table.Encounter.Id)).Encounter!;
        Assert.Equal(
            [new Faction(Gegner, "Orks", "#e5484d"), new Faction(Allies, "Verbündete", "#4cc76a")],
            pulled.Factions);
        // The default faction is stored as no faction at all.
        Assert.Equal(Allies, pulled.Tokens.Single(t => (t.X, t.Y) == (1, 3)).FactionId);
        Assert.Null(pulled.Tokens.Single(t => (t.X, t.Y) == (5, 1)).FactionId);
    }

    [Fact]
    public async Task Malformed_factions_and_creatures_in_unknown_factions_are_refused()
    {
        var table = await App.CreateEncounterTableAsync();
        var encounter = await table.Dm.FetchOneAsync(table.CampaignId, table.Encounter.Id);
        var data = encounter.Encounter!;
        SyncPushItem Push(List<Faction> factions, Guid? goblinFaction = null)
        {
            var tokens = data.Tokens
                .Select(t => (t.X, t.Y) == (5, 1) ? t with { FactionId = goblinFaction } : t)
                .ToArray();
            var item = Encounter(
                table.CampaignId, table.Session.Id, data.BattleMapId, encounter.Id, encounter.Version, data.Name, data.Status, data.ArchivedAt, tokens);
            return item with { Encounter = item.Encounter! with { Factions = factions } };
        }

        var goblinIndex = data.Tokens.FindIndex(t => (t.X, t.Y) == (5, 1));
        foreach (var (item, field) in new[]
                 {
                     (Push([new(Gegner, "Gegner", "#e5484d"), new(Allies, "gegner", "#4cc76a")]), "factions[1]"),
                     (Push([new(Gegner, "Gegner", "#e5484d"), new(Gegner, "Wölfe", "#4cc76a")]), "factions[1]"),
                     (Push([new(Gegner, "Gegner", "rot")]), "factions[0]"),
                     (Push([new(Gegner, "  ", "#e5484d")]), "factions[0]"),
                     (Push([new(Gegner, new string('x', 41), "#e5484d")]), "factions[0]"),
                     (Push([.. Enumerable.Range(0, 9).Select(i => new Faction(Guid.NewGuid(), $"F{i}", "#e5484d"))]), "factions"),
                     (Push([new(Gegner, "Gegner", "#e5484d")], Allies), $"tokens[{goblinIndex}]"),
                 })
        {
            var result = await table.Dm.PushOneAsync(item);
            Assert.Equal(SyncOutcome.Rejected, result.Outcome);
            Assert.Equal(new ApiError(ApiErrorCode.FactionsInvalid, field), result.Error);
        }
    }

    [Fact]
    public async Task Everyone_sees_the_faction_colour_but_only_the_session_DM_the_faction()
    {
        var fight = await App.StartFightAsync(PrepareAsync);

        var board = await fight.Table.Dm.BoardAsync(fight);
        Assert.Equal(["Orks", "Verbündete"], board.Factions!.Select(f => f.Name));
        var ogre = board.Tokens.Single(t => t.Id == fight.Ogre);
        var goblin = board.Tokens.Single(t => t.Id == fight.Goblin);
        Assert.Equal((Allies, "#4cc76a"), (ogre.FactionId, ogre.Color));
        Assert.Equal((Gegner, "#e5484d"), (goblin.FactionId, goblin.Color));
        Assert.All(board.Tokens.Where(t => t.Kind == TokenKind.Character), t => Assert.Null(t.FactionId));

        foreach (var other in new[]
                 {
                     await fight.Table.Player.BoardAsync(fight),
                     await fight.Table.SecondDm.BoardAsync(fight),
                     await fight.Table.Dm.PlayerBoardAsync(fight),
                 })
        {
            Assert.Null(other.Factions);
            Assert.All(other.Tokens, t => Assert.Null(t.FactionId));
            Assert.Equal("#4cc76a", other.Tokens.Single(t => t.Id == fight.Ogre).Color);
        }
    }

    [Fact]
    public async Task An_encounter_without_factions_draws_its_creatures_in_the_default_red()
    {
        var fight = await App.StartFightAsync();

        var board = await fight.Table.Dm.BoardAsync(fight);

        Assert.Null(board.Factions);
        Assert.All(board.Tokens.Where(t => t.Kind == TokenKind.Creature), t => Assert.Equal((null, null), (t.FactionId, t.Color)));
    }

    [Fact]
    public async Task Spawned_creatures_join_the_picked_faction()
    {
        var fight = await App.StartFightAsync(PrepareAsync);
        var goblin = (await fight.Table.Dm.BoardAsync(fight)).Tokens.Single(t => t.Id == fight.Goblin).CreatureTypeId!.Value;
        await using var player = await FogTestClient.JoinAsync(App, fight.Table.Player, fight.EncounterId);
        await using var dm = await FogTestClient.JoinAsync(App, fight.Table.Dm, fight.EncounterId);

        var result = await dm.InvokeAsync<SpawnResult>(
            nameof(ITableHub.SpawnCreatures),
            new SpawnCreaturesRequest(
                fight.EncounterId,
                [new SpawnedCreature(goblin, 2, 0, Allies), new SpawnedCreature(goblin, 2, 1, Gegner), new SpawnedCreature(goblin, 2, 2)],
                false));

        Assert.Null(result.Error);
        var forDm = (await dm.WaitForAsync(nameof(ITableClient.TokensAdded)))[0].GetProperty("tokens").EnumerateArray().ToList();
        Assert.Equal([Allies, Gegner, Gegner], forDm.Select(t => t.GetProperty("factionId").GetGuid()));
        Assert.Equal(["#4cc76a", "#e5484d", "#e5484d"], forDm.Select(t => t.GetProperty("color").GetString()));
        var forPlayers = (await player.WaitForAsync(nameof(ITableClient.TokensAdded)))[0].GetProperty("tokens").EnumerateArray().ToList();
        Assert.All(forPlayers, t => Assert.Equal(JsonValueKind.Null, t.GetProperty("factionId").ValueKind));
        Assert.Equal("#4cc76a", forPlayers[0].GetProperty("color").GetString());

        // The first faction is stored as no faction.
        var saved = await App.InDbAsync(db => db.Tokens.Where(t => result.TokenIds!.Contains(t.Id)).Select(t => t.FactionId).ToListAsync());
        Assert.Equal(1, saved.Count(id => id == Allies));
        Assert.Equal(2, saved.Count(id => id is null));

        var unknown = await dm.InvokeAsync<SpawnResult>(
            nameof(ITableHub.SpawnCreatures),
            new SpawnCreaturesRequest(fight.EncounterId, [new SpawnedCreature(goblin, 3, 0, Guid.NewGuid())], false));
        Assert.Equal(ApiErrorCode.SpawnInvalid, unknown.Error);
    }
}

[Trait(TestCategory.Name, TestCategory.Unit)]
public sealed class FactionRulesTests
{
    private static readonly Guid First = Guid.NewGuid();
    private static readonly Guid Second = Guid.NewGuid();
    private static readonly List<Faction> Two = [new(First, "Gegner", "#e5484d"), new(Second, "Verbündete", "#4cc76a")];

    [Fact]
    public void Creatures_without_a_known_faction_belong_to_the_first()
    {
        Assert.Null(FactionRules.Of(null, null));
        Assert.Equal(Second, FactionRules.Of(Two, Second)!.Id);
        Assert.Equal(First, FactionRules.Of(Two, null)!.Id);
        Assert.Equal(First, FactionRules.Of(Two, Guid.NewGuid())!.Id);
    }

    [Fact]
    public void The_first_faction_is_stored_as_none()
    {
        Assert.Null(FactionRules.Stored(Two, First));
        Assert.Equal(Second, FactionRules.Stored(Two, Second));
        Assert.True(FactionRules.Known(null, null));
        Assert.False(FactionRules.Known(null, First));
        Assert.True(FactionRules.Known(Two, Second));
    }

    [Fact]
    public void Normalizing_trims_names_lowers_colours_and_drops_an_empty_list()
    {
        Assert.Null(FactionRules.Normalize([]));
        Assert.Equal([new Faction(First, "Orks", "#abcdef")], FactionRules.Normalize([new Faction(First, " Orks ", "#ABCDEF")]));
    }
}
