using OreanasOffice.Server.Api;
using OreanasOffice.Server.Encounters;
using OreanasOffice.Server.Maps;
using OreanasOffice.Server.Rules;
using OreanasOffice.Server.Sessions;

namespace OreanasOffice.Server.Sync;

// Request and response types of the sync protocol
// (knowledge/decisions/offline-prep-pwa.md, "Sync protocol").

public enum SyncItemKind
{
    Campaign,
    CreatureType,
    BattleMap,
    Encounter,
}

// Created: a new item, version 1. Saved: accepted, version + 1 (or a retry of a
// campaign). Conflict: the server version differs; Server holds the server copy.
// Rejected: not allowed or invalid; Error says why.
public enum SyncOutcome
{
    Created,
    Saved,
    Conflict,
    Rejected,
}

// The data of each kind, as a device pushes it and the server sends it back.
public record SyncCampaignData(string Name);

// InitiativeModifier and InitiativeRollMode: what the type's creatures roll initiative with
// (knowledge/features/initiative.md); older devices leave them out. HitPoints: its creatures'
// default maximum, 1 to 999, or null (knowledge/features/hit-points.md).
public record SyncCreatureTypeData(
    string Name,
    CreatureSize Size,
    string Appearance,
    string Notes,
    DateTimeOffset? ArchivedAt,
    int InitiativeModifier = 0,
    InitiativeRollMode InitiativeRollMode = InitiativeRollMode.Normal,
    int? HitPoints = null);

// BackgroundPlacement and GridStyle: the DM's adjustment of the picked background and how
// the grid is drawn over it (knowledge/domain/battle-map.md); older devices leave them out.
public record SyncMapData(
    string Name,
    int Width,
    int Height,
    MapLayout Layout,
    string Scene,
    string Vibe,
    string Lighting,
    DateTimeOffset? ArchivedAt,
    Guid? CopiedFromMapId,
    BackgroundPlacement? BackgroundPlacement = null,
    MapGridStyle GridStyle = MapGridStyle.Normal);

// Status: a device pushes only Draft or Ready. SessionId: the session the fight is planned
// for; a different one moves it (knowledge/domain/session.md). Factions: in order, the first
// the default; null or empty for only "Gegner" in red (knowledge/features/factions.md).
public record SyncEncounterData(
    string Name,
    Guid BattleMapId,
    EncounterStatus Status,
    DateTimeOffset? ArchivedAt,
    List<SyncCreatureToken> Tokens,
    Guid SessionId,
    FogDocument? Fog = null,
    List<Faction>? Factions = null);

// Elevation is not pushed: the server takes the highest elevation under the footprint.
// Hidden: only the session DM sees it until revealed (knowledge/features/fog-of-war.md).
// InitiativeModifier and InitiativeRollMode: this creature's own; null takes the type's
// (knowledge/features/initiative.md). MaxHitPoints: the hit points it starts with, 1 to 999;
// null takes the type's (knowledge/features/hit-points.md). FactionId: one of the encounter's
// factions; null, or the first faction's id, for the default (knowledge/features/factions.md).
public record SyncCreatureToken(
    Guid Id,
    Guid CreatureTypeId,
    string Label,
    int X,
    int Y,
    CreatureSize Size,
    bool Hidden = false,
    int? InitiativeModifier = null,
    InitiativeRollMode? InitiativeRollMode = null,
    int? MaxHitPoints = null,
    Guid? FactionId = null);

// What the server sends back for an encounter: the pushed fields plus the server-only ones.
public record SyncEncounterServerData(
    string Name,
    Guid BattleMapId,
    EncounterStatus Status,
    DateTimeOffset? ArchivedAt,
    List<SyncCreatureToken> Tokens,
    Guid SessionId,
    EncounterMapCopy? MapCopy,
    FogDocument? Fog = null,
    List<Faction>? Factions = null);

// POST /api/sync/push. Items are handled in request order, each in its own transaction.
public record SyncPushRequest(List<SyncPushItem> Items);

// Exactly the field matching Kind is set.
public record SyncPushItem(
    Guid Id,
    SyncItemKind Kind,
    Guid CampaignId,
    int BaseVersion,
    SyncCampaignData? Campaign,
    SyncCreatureTypeData? CreatureType,
    SyncMapData? Map,
    SyncEncounterData? Encounter);

// Results in the order of the request.
public record SyncPushResponse(List<SyncItemResult> Results);

// Server: the server copy now (created, saved, conflict). Error: why it was rejected.
// DependsOnId: the item that was rejected earlier in the push (DependencyRejected).
// Problems: the layout rules broken (LayoutInvalid). ExistingCreatureTypeId: the type
// that has the name (CreatureTypeNameTaken).
public record SyncItemResult(
    Guid Id,
    SyncItemKind Kind,
    SyncOutcome Outcome,
    SyncServerItem? Server,
    ApiError? Error,
    Guid? DependsOnId,
    List<LayoutProblem>? Problems,
    Guid? ExistingCreatureTypeId);

// An item as the server holds it. Campaigns have no version: theirs is always 1 and
// UpdatedAt is the creation time. Exactly the field matching Kind is set.
public record SyncServerItem(
    Guid Id,
    SyncItemKind Kind,
    Guid CampaignId,
    int Version,
    DateTimeOffset UpdatedAt,
    string? UpdatedByDisplayName,
    SyncCampaignData? Campaign,
    SyncCreatureTypeData? CreatureType,
    SyncMapData? Map,
    SyncEncounterServerData? Encounter);

// GET versions: every item of the campaign, archived ones included, and the campaign's
// sessions as they are now. Sessions aren't sync items: devices keep them read-only, so
// fights can be planned into them offline, and replace them on every pull.
public record SyncItemVersion(Guid Id, int Version);

public record SyncVersionList(
    List<SyncItemVersion> CreatureTypes,
    List<SyncItemVersion> BattleMaps,
    List<SyncItemVersion> Encounters,
    List<SyncSession> Sessions);

public record SyncSession(Guid Id, string Title, DateOnly Date, SessionStatus Status, Guid DmUserId, string DmDisplayName);

// POST items: at most SyncProtocol.MaxFetchIds ids.
public record SyncFetchRequest(List<Guid> Ids);
