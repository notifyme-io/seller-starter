# Approval cards

Show the right card, fill every field with the merchant's own numbers, and wait for a yes that answers it. A yes covers only what the card lists. If any amount changes, show a new card.

## Launch card

```
LAUNCH FOR APPROVAL  (nothing is spent until you switch it on)
Platform / tool:      <Meta via Meta Ads MCP / Google PMax via the Google & YouTube channel / TikTok MCP / brief only>
Campaign:             <name>   Objective: Sales (purchases)
Products:             <titles, all in stock on <date>>   Excluded: <sold-out items>
Countries / language: <list>
Daily budget:         <amount currency>
Worst case on 1 day:  <for example "Meta may spend up to <1.75 x daily> on one day, at most <7 x daily> a week">
Total (hard stop):    <amount currency> via <lifetime budget / campaign spending limit / campaign total budget>
Dates:                <start> to <end>
Created as:           PAUSED. You switch it on in <exact place>.
Special ad category:  <NONE / category, held for review>
Creative:             <ads, the product fact each uses>
Kill rules:           pause at about 2x target CPA (<n>) with 0 purchases; pause any ad on a sold-out item
After a pause:        <for example "charges already accrued can still be billed" / Shop Campaigns: up to 7 days>
Reply "yes, create it paused at <daily> a day, <total> total" to approve.
```

## Budget change card

```
BUDGET CHANGE FOR APPROVAL
Platform / campaign:  <name, ID>
Daily budget:         <old> -> <new>   (<+/- n>%)
Total (hard stop):    <old> -> <new>
New worst case 1 day: <amount>
Inside caps?          <yes / no: the cap must be raised by you first>
Why:                  <rule that fired, with the reconciled numbers and dates>
Learning impact:      <for example "a large Meta budget change may restart learning" / "Google: budget changes do not trigger Learning">
Reply "yes, change <campaign> to <new daily> a day" to approve.
```

More than 20% in one day: say so on the card. Above a cap: do not show this card; ask the merchant whether they want to raise the cap first.

## Pause card (kill rule)

```
PAUSE PROPOSAL
Campaign / ad set / ad: <name, ID>
Rule that fired:        <rule, with numbers>
Spend so far:           <amount>   Reconciled purchases: <n>
Pausing:                stops new spend; reversible. Note: <charges after a pause, if any>
Reply "yes, pause it" to approve.
```

## Log line (append to `seller-starter/action-log.md`)

```
## <date time> | paid-ads-builder | surface <A to E>
Proposed: <launch / budget change / pause>, <platform>, <campaign>, daily <old -> new>, total <old -> new>
Approved by merchant: "<exact words>"
Executed: <tool call or brief handed over>, IDs <ids>
Read back: status <PAUSED / ...>, daily <n>, total <n>, dates <...>, special_ad_categories <...>
Before: <...> | After: <...>
Result: <success / differs: what>
Undo: <pause / delete the paused campaign / set budget back to <n>>
```
