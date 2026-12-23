# The Averato Messenger's own words, for support

For the support assistant (averato_support/knowledge.md): the app's exact labels, in English and Bulgarian, and
where each thing is. Taken from the app's code and its dictionary (updated 23 Dec 2026). If a screen is not
named here, say what it does rather than inventing a name.

The tabs at the bottom: **Chats / Чатове**, **Agents / Агенти**, **Map / Карта**, **Market / Пазар**, **◈ AVER**
(the same word in Bulgarian), **Me / Аз**. Almost everything about money is in the **◈ AVER** tab, as cards with an
**Open / Отвори** button; a card opens its own screen with **← Back / Назад**.

## History, reporting a payment, returning it
- The history is the card **What happened / Какво се случи** in the AVER tab.
- On a payment the person made, the **⚑** button: **Report this payment / Подай сигнал за това плащане**. Reasons:
  **I sent it by mistake / Изпратих го по грешка**, **I did not get what I paid for / Не получих това, за което
  платих**, **It was a fraud / Беше измама**.
- The card **⚑ Reported payments / Плащания със сигнал** (only when there are any). The receiver chooses **Send it back
  / Върни го** (a payment back that they sign) or **Decline / Откажи**.
- On every history entry, the **?** button: **Get help with this payment / Помощ за това плащане**.
- **What the entries are called** (the Ledger's own names never appear):
  - **Payment / Плащане**, **Payment by an agent / Плащане от агент**;
  - **Moved into my agents (AVER to AVERa) / Прехвърлени към агентите ми (AVER в AVERa)**, **Brought back from an
    agent (AVERa to AVER) / Върнати от агент (AVERa в AVER)**;
  - **Marketplace: deal opened / paid into escrow / vote on a deal / deal settled / disputed / cancelled** (Пазар: …);
  - **Electricity bill settled / Платена сметка за ток**, **Bill settled automatically / Сметката е платена
    автоматично**;
  - **Set aside for paying offline / Заделено за плащане без мрежа**, **Offline note paid / Платена офлайн бележка**;
  - **Pay several people: list signed / funded / paid / cancelled**;
  - anything else: **Account operation / Операция по сметката**.
- **The state after each entry:** **done / извършено**, **failed / неуспешно**, **waiting for a signature / чака
  подпис**, and **not completed: it expired before it was signed, and nothing moved / не е извършено: изтече, преди да
  бъде подписано, и нищо не е преместено** (e.g. a top-up of an agent the person didn't finish signing).
- Hourly meter readings are not listed on screen (they move no money); they are in **Export (CSV)**.

## Statements
- In the history's header: **📄 Statements / Извлечения** → a month → **Download PDF / Изтегли PDF** or **Download CSV /
  Изтегли CSV**, then **⬇ Save <file> / Запази <file>** (or **Share it / Сподели го**). The file is fetched first and
  saved with that second tap, because phones refuse a download that starts by itself. The current month is marked
  "not over yet".

## Electricity
- The card **⚡ My electricity / Моят ток** in the AVER tab.
- On that screen, **Settle my bills automatically / Плащай сметките ми автоматично**: an amount "AVER in 30 days" and
  **Turn on / Включи**; then **Also use my credit line / Ползвай и кредитната ми линия** (or **Do not use my credit line
  / Не ползвай кредитната ми линия**) and **Turn off / Изключи**.
- The interest-free essential credit line is shown on the same screen, with settling the bill and repaying it.

## Account security and recovery
- The card **🛡 Account security / Сигурност на сметката** in the AVER tab.
- While someone is moving the account, a red line shows at the top of EVERY screen of the old phone while the app is
  open: "Someone is moving your account to a new phone. If it is not you, open Account security and cancel now." /
  „Някой премества сметката ви на нов телефон…"; tapping it opens the AVER tab. A phone that can't receive pushes
  says so under Account alerts.
- **Account alerts / Известия за сметката** at the top of that screen, **Switch on / Включи**: the phone is then woken
  at once if someone asks to move the account, when support answers, or a payment of the person's is reported. It
  needs notifications allowed for the app. The alert only says to open the app.
- **Trusted contacts / Доверени контакти** → **Choose trusted contacts / Избери доверени контакти**, tick the people,
  **How many must confirm / Колко трябва да потвърдят**, then sign.
- A contact helps: **Help someone recover their account / Помогни на някого да възстанови сметката си**, chooses whose
  account and types the new phone's wallet; the others see **Someone needs your help / Някой има нужда от помощта ви**
  and press **Confirm / Потвърди**.
- The old phone, during the 3 days, shows a red warning with **Cancel the move / Отмени преместването**.
- **This phone's wallet / Портфейлът на този телефон** (with **Show as QR code / Покажи като QR код**), and **Move my
  account to a new phone / Премести сметката ми на нов телефон** while the old phone still works.
- The NEW phone: on the AVER tab, before opening an account, **I had an account on a phone I lost / Имах сметка на
  телефон, който загубих** → **Getting your account back / Връщане на сметката ви**: its wallet and QR code, the
  progress, and when it's done **Open my account / Отвори сметката ми**. It must NOT use **Open my AVER account /
  Открий моята AVER сметка** first.

## Offline purse
- The card **💳 Paying without a network / Плащане без мрежа** in the AVER tab.

## Paying a shop, payment requests, scanning
- In the AVER tab, right under the balance: **Scan to pay / Сканирай и плати**, or type the 6-character code in **or code / или код** and press
  **Find / Намери**; the screen shows **Payment to / Плащане към**, the shop and the amount, and **Pay / Плати**.
- A shop's web page sends you to its payment page (averato.com/pay/…), whose button is **Pay with Averato Messenger /
  Плати с Averato Messenger**; on a computer it shows a QR code to scan with the phone.
- Asking someone for money: **Request a payment / Поискай плащане** → **Show QR / Покажи QR**.
- Paying many at once: **👥 Pay several people / Плащане на няколко души**. Companies' tills: **🏪 My companies /
  Моите фирми** → **Till / Каса**.
- Opening a company: **🏪 My companies / Моите фирми** → **＋ Open a company / Регистрирай фирма** (legal name, EIK if it
  has one) → **Open it / Регистрирай**. A new company shows **Not verified yet / Още не е проверена** until Averato
  verifies it. Its owner then adds members and, under **Members / Членове**, **Who signs for the company / Кой подписва
  за фирмата**.

## Refunds (a shop's owner or operator)
- **🏪 My companies / Моите фирми** → the company → **Refunds / Възстановявания**: find the payment by the 6-character
  code on the receipt (or its id) → **Find / Намери**, or pick it under **Paid recently / Платени наскоро** →
  **All that is left / Всичко останало** or **Part of it / Част от него**, a reason, **Refund … AVER / Възстанови …
  AVER**, then sign. The AVER goes back to whoever paid; the shop never learns who. A company with several signers
  waits for the next one under **To sign / За подпис**. A refund can't be made with a merchant key or at the till.

## Payroll (a company's owner or operators)
- **🏪 My companies / Моите фирми** → the company → **Payroll / Заплати** → **＋ New payroll / Нови заплати**: a name, the
  **Day of the month / Ден от месеца** (1–28), payees by AVER id with amounts → **Save / Запази**. On that day each
  month a run appears under **Due now / Дължими сега**: **Approve and pay / Одобри и плати** (the company signs the
  list, then the money; everyone is paid together) or **Skip this month / Пропусни този месец**. **Pause / Пауза** stops
  it. A company with several signers waits for the others under **To sign / За подпис**.

## The energy desk sign-in (producers and traders)
- On the desk's screen a QR code; in the Messenger, **◈ AVER → Scan to pay / Сканирай и плати** reads it and asks: **Sign
  in to the Averato energy desk? … for 8 hours. It can't move AVER.** with the company to choose → **Sign in / Влез** or
  **Not me / Не съм аз**. Only a producer's or trader's owner, operator or viewer can sign in.

## The status page
- There is no link to it inside the app yet: it is **averato.com/status** (on the test city,
  test-city.averato.com/status).

## Help itself
- The card **🛟 Help / Помощ** in the AVER tab → **Write to Averato support / Пиши на поддръжката на Averato**. A case is
  closed with **My question is answered / Въпросът ми е отговорен**; a case handed to a person reads **A person from
  Averato will answer / Ще отговори човек от Averato**.
