Stream Connector includes a native, local-only Streamer.bot integration. Stream Connector connects to
Streamer.bot's WebSocket server, subscribes to custom events, and runs the chain you target. This
gives you a single path from any Streamer.bot trigger (Twitch, YouTube, Kick, timers, and more) into
a Stream Connector automation.

> This is for the Stream Connector edition. The [Rust app](/docs/rust-rewrite), which is still in testing, takes the
> same actions, and shows follows, subs, cheers and Super Chats on its overlays too.

---

## Connection overview

Stream Connector connects to Streamer.bot's WebSocket server, by default at:

```
ws://127.0.0.1:8080/
```

Enable it in Streamer.bot under **Servers / Clients > WebSocket Server**, then start the server.
Stream Connector connects automatically and subscribes. The connection is local-only, reconnects
automatically with backoff, and never opens an inbound internet port.

---

## Ready-made actions

The easiest way to start. The application's `Streamer Kit/Streamerbot Example` folder has
`Stream Connector Actions (Streamer.bot import).txt`. Copy all of it, choose **Import** in
Streamer.bot, and paste it. Streamer.bot warns about imported code; that is expected.

You get one action per event, all on a queue named **Stream Connector** so events go out in order.
Each action runs the Stream Connector chain with the name below. Make the chains you want, or change
the name at the top of an action's code. Capitals do not matter.

| Action | Chain it runs |
| --- | --- |
| Twitch Follow, Sub, Resub, Gift Sub, Gift Bomb | `Twitch Follow`, `Twitch Sub`, `Twitch Resub`, `Twitch Gift Sub`, `Twitch Gift Bomb` |
| Twitch Cheer, Raid, Hype Train Start | `Twitch Cheer`, `Twitch Raid`, `Twitch Hype Train` |
| Twitch Reward Redemption | `Twitch Reward` |
| YouTube Super Chat, Super Sticker, New Member, Gift Members, New Subscriber | `YouTube Super Chat`, `YouTube Super Sticker`, `YouTube New Member`, `YouTube Gift Members`, `YouTube Subscriber` |
| Kick Follow, Sub, Resub, Gift Sub, Mass Gift, Kicks | `Kick Follow`, `Kick Sub`, `Kick Resub`, `Kick Gift Sub`, `Kick Mass Gift`, `Kick Kicks` |
| Tools Test (no trigger) | `Test` |

- A gift bomb runs its chain once. The single gift subs inside it are skipped, so devices do not fire
  once per gift.
- **Twitch Reward Redemption** needs a reward: open its trigger in Streamer.bot and pick one.
- To pick a chain on the fly, set an argument named `chain` before the action's code step.
- Every Streamer.bot argument is passed to the chain, along with the user, the platform and the
  event name.
- Use **Tools Test** to check the connection: make a chain named `Test`, then run the action.

### In the Rust app, any chain can listen

The same actions work there, and the name doesn't have to match. Set a chain's trigger to **Stream event**, pick
**Streamer.bot** under **From**, then pick follows, subscriptions, raids, or cheers, Super Chats and Kicks. You can set
the smallest amount and how long it waits. If an action already ran a chain by its name, that event doesn't run the
chain a second time.

Chat commands need your Twitch chat, which the ready-made actions don't send. Broadcast each message yourself with
the `twitch_chat` type, any `commandId`, and these in its `context`: `user`, `message`, `isSubscriber`, `isModerator`
and `isBroadcaster`.

---

## Subscription

On connect, Stream Connector sends this subscription request and listens only for general custom
events:

```json
{
  "request": "Subscribe",
  "id": "streamconnector-sub",
  "events": {
    "General": ["Custom"]
  }
}
```

Only custom events broadcast by your Streamer.bot actions are processed.

---

## Event payload

To trigger a chain, a Streamer.bot action broadcasts a JSON payload over the WebSocket. Stream
Connector reads these fields from the broadcast `data` object:

```json
{
  "type": "external_hook",
  "provider": "streamconnector",
  "commandId": "test",
  "context": {
    "user": "viewer123",
    "message": "hello world",
    "source": "streamerbot"
  }
}
```

- **type** selects the event parser (use `external_hook` for the standard path)
- **provider** is the routing namespace (`streamconnector` for chains)
- **commandId** is the target chain's name (capitals do not matter)
- **context** is optional structured data, forwarded to the chain untouched

All three of `type`, `provider`, and `commandId` are required, or the event is ignored.

---

## Streamer.bot sub-action (C#)

Add a C# sub-action to a Streamer.bot action and paste the code below. It builds the payload and
broadcasts it with `CPH.WebsocketBroadcastJson`. Set the target chain by changing the `commandId`
default, or by passing a `commandId` argument from the action.

```csharp
using System;

public class CPHInline
{
    public bool Execute()
    {
        try
        {
            // Routing namespace used by Stream Connector. "streamconnector" targets chains.
            string provider = args.ContainsKey("provider") ? args["provider"].ToString() : "streamconnector";

            // The chain to run, lower-cased. Change "test" to your chain's name.
            string commandId = args.ContainsKey("commandId") ? args["commandId"].ToString() : "test";

            // Event type. Must match a Stream Connector parser key; "external_hook" is the default path.
            string eventType = args.ContainsKey("eventType") ? args["eventType"].ToString() : "external_hook";

            // Optional context.
            string user = args.ContainsKey("user") ? args["user"].ToString() : "unknown";
            string rawInput = args.ContainsKey("rawInput") ? args["rawInput"].ToString() : "";

            // Streamer.bot broadcasts a string, so build the JSON manually.
            string json =
                "{"
                + "\"type\":\"" + Escape(eventType) + "\","
                + "\"provider\":\"" + Escape(provider) + "\","
                + "\"commandId\":\"" + Escape(commandId) + "\","
                + "\"context\":{"
                    + "\"user\":\"" + Escape(user) + "\","
                    + "\"message\":\"" + Escape(rawInput) + "\","
                    + "\"source\":\"streamerbot\","
                    + "\"timestamp\":\"" + DateTime.UtcNow.ToString("o") + "\""
                + "}"
                + "}";

            CPH.WebsocketBroadcastJson(json);

            CPH.LogInfo(
                "[StreamConnector] WS broadcast sent -> "
                + "eventType=" + eventType
                + " provider=" + provider
                + " commandId=" + commandId
            );

            return true;
        }
        catch (Exception ex)
        {
            CPH.LogError("[StreamConnector] WS broadcast ERROR: " + ex.ToString());
            return false;
        }
    }

    // Escapes characters that would otherwise produce invalid JSON.
    private string Escape(string input)
    {
        if (string.IsNullOrEmpty(input)) return "";

        return input
            .Replace("\\", "\\\\")
            .Replace("\"", "\\\"")
            .Replace("\n", "\\n")
            .Replace("\r", "\\r");
    }
}
```

---

## Setup steps

1. In Streamer.bot, start the WebSocket Server (`127.0.0.1:8080`) and confirm Stream Connector
   connects and subscribes.
2. Create an action and add a trigger (for example, a Twitch channel-point reward or chat command).
3. Add an **Execute C# Code** sub-action and paste the code above.
4. Change `commandId` to the name of the chain you want to run.
5. Save and compile, then use **Test Trigger**. The chain runs and appears in the Stream Connector
   live log.

The [ready-made actions](#ready-made-actions) already do all of this for the common events.

---

## Passing dynamic values

Because the payload is built from Streamer.bot arguments, you can forward live event data into the
chain context. Set arguments such as `user`, `rawInput`, or `commandId` earlier in the action (for
example from the trigger's variables), and they flow through to Stream Connector unchanged.

---

## Supported event types

The `type` field selects a parser. The standard integration uses `external_hook`; these `type`
values are also recognized:

| `type` | Typical fields |
| --- | --- |
| `external_hook` | `provider`, `commandId`, `context` |
| `twitch_chat` | `user`, `message` |
| `twitch_sub` | `user`, `tier`, `months`, `isGift`, `gifter` |
| `twitch_cheer` | `user`, `bits`, `message` |
| `obs_scene` | `scene` |
| `timer` | `timer` |
| `button` | `button` |

---

## How a trigger reaches a chain

```
Streamer.bot action
   |
   v
CPH.WebsocketBroadcastJson  (Custom event)
   |
   v
Stream Connector WebSocket listener
   |
   v
Validation + typed parser
   |
   v
execute_external_hook(provider, commandId, context)
   |
   v
Chain runs
```

---

## Behavior and safety

- The WebSocket connection is local-only, with no inbound internet exposure
- Only payloads with a known `type` run, and the app never runs code it receives
- Chains are looked up by name each time, so new, renamed and edited chains work without a restart
- A chain that is switched off, or that belongs to another avatar, does not run. The log says why
- Malformed events are logged and ignored rather than guessed at
- Reconnection uses backoff and avoids duplicate subscriptions
