# Discord event times for a sketch club

2 pm in Los Angeles on January 16, 2027 is already January 17 in Tokyo. I’m Ariel from CopySprig. I built Sketch Invite so a host can share one invitation across time zones.

[![One stream on two clocks. Saturday, January 16, 2027 at 2 pm in Los Angeles is Sunday, January 17 at 7 am in Tokyo.](./sketch-invite.png)](https://ariel-hi.github.io/sketch-invite/)

## Use the form

[Open Sketch Invite](https://ariel-hi.github.io/sketch-invite/) or [download the standalone HTML file](https://github.com/ariel-hi/sketch-invite/releases/latest/download/sketch-invite.html) and open it offline. Choose English, Spanish or Brazilian Portuguese, set the time on your device’s local clock and edit the title and reminder. Check the displayed time zone before copying. Nothing is sent to Discord. The form keeps your inputs in the page and makes no network requests while you edit.

### Why does the copied text have numbers?

The preview shows a readable date and time. Switch from your time zone to Tokyo to check whether guests will see a different day. Choose **Show both messages** to compare what gets copied.

**Copy for Discord** keeps both Discord tags. One gives the full date and the other shows how far away it is. Paste into a regular Discord message without backticks or backslashes. Discord chooses each reader’s local time and wording. The preview countdown is approximate.

**Copy as plain text** writes out the date and time in the preview time zone. Everyone sees the same time, even in email, group chats and calendar notes. I left the countdown out of this version so it stays accurate when someone opens the message later.

If a clock change repeats an hour, the form takes the earlier instant. To choose the later one, use the command below with the later offset. The form rejects a skipped hour.

**Español** · Usa **Copiar para Discord** para que cada persona vea su hora local. Para un correo, elige la zona horaria de la vista previa y pulsa **Copiar como texto**.

**Português** · Use **Copiar para o Discord** para mostrar o horário local de cada pessoa. Para enviar por e-mail, escolha o fuso da prévia e toque em **Copiar como texto**.

## Find a time to work together

Saturday afternoon for one teammate can be Sunday morning for another. [Share one time slot on Discord](https://ariel-hi.github.io/sketch-invite/#team) in the browser. Choose a local start and the number of minutes you have. Use the time zone shown to check both ends. If you change your mind, your original event title and reminder stay in the tab. If you saved v1.0.0, get the latest file for availability and guest previews.

For example, I can offer two hours from 2 pm on Saturday, January 16, 2027 in Los Angeles. In Tokyo that is 7 to 9 am on Sunday, January 17. On Discord I can paste this line without the code fence.

```text
I'm available from <t:1800136800:F> to <t:1800144000:F>.
```

Keep your usual time zone and availability in a team post. This is one specific slot. Discord converts both ends to each reader’s time. For a forum, **Copy as plain text** includes both dates and their offsets. Duration uses elapsed minutes even when a clock changes.

## Use the command line

Save `invite.mjs` and run it with Node.js 22 or newer. The script prints text locally. It needs no packages, bot token or network connection.

```sh
node invite.mjs 2027-01-16T14:00-08:00 en
```

Copy the five output lines into a regular Discord message and preview before sending. Leave out the code fences.

```text
✧ Sketch club ✧
─ ⋆ ✦ ⋆ ─
<t:1800136800:F> · <t:1800136800:R>
✦ Bring a pencil
⋆ ˚ ✧ ˚ ⋆
```

Discord shows the first tag as a full local date and time and the second as a relative time. Both use the same instant in Unix **seconds**. The host chooses the event date and its UTC offset. Check the offset for that date, especially across daylight saving changes. For a weekly club, generate the next date separately.

## Same instant, different invitation

Use the last argument to change the wording. Discord handles the reader’s time display independently of that choice.

```sh
node invite.mjs 2027-01-16T22:00Z es
node invite.mjs 2027-01-16T19:00-03:00 pt
```

For another event, edit the title and reminder in the script. Keep mentions out unless you intend to notify people. To change the decoration in a browser, open the matching example in [English](https://copysprig.com/dividers/#example-sketch), [español](https://copysprig.com/es/separadores-de-texto/#example-sketch) or [português](https://copysprig.com/pt/divisores-de-texto/#example-sketch). Keep the timestamp line intact when you combine them.

[Discord timestamp reference](https://docs.discord.com/developers/reference#message-formatting)

To test the form, run `node test.mjs` with Node.js 22 or newer. The checks use a substitute clipboard.

I used AI assistance to write and test this example. The output was checked locally without sending a Discord message.
