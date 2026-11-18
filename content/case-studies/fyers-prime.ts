import type { CaseStudy, Image } from "@/lib/types";

const img = (file: string, width: number, height: number, alt: string, maxWidth?: number): Image => ({
  src: `/img/prime/${file}`,
  width,
  height,
  alt,
  ...(maxWidth ? { maxWidth } : {}),
});

// FYERS Prime. Her words throughout; numbers only where she gave them.
// Outcomes stays hidden until she supplies real figures.
export const fyersPrime: CaseStudy = {
  slug: "fyers-prime",
  title: "Designing Membership Program for FYERS",
  description:
    "Case study: designing FYERS Prime, a yearly membership for active traders, from the Prime page and checkout to life as a member.",
  cover: {
    ...img(
      "cover.jpg",
      1072,
      540,
      "FYERS Prime promo: Unlock FYERS Prime, a premium membership with trading advantages, exclusive access, and infinite benefits, beside an open gift box with a glowing gold coin",
    ),
    background: ["#111112", "#2332e2"],
  },
  sections: [
    {
      id: "outcomes",
      title: "Outcomes",
      hidden: true,
      blocks: [
        {
          type: "outcomes",
          items: [
            { value: "—", label: "Members in the first 30 days after launch" },
            { value: "—", label: "Of members were existing FYERS customers" },
            { value: "—", label: "More orders placed on FYERS by members after joining" },
          ],
        },
      ],
    },
    {
      id: "context",
      title: "Context",
      blocks: [
        { type: "h3", text: "What is FYERS?" },
        {
          type: "p",
          lead: true,
          text: "An Indian stock broker with 1M+ users, built for people who take trading seriously. You can trade stocks, futures and options, commodities and currencies, or invest in mutual funds and IPOs, all in one place.",
        },
        { type: "h3", text: "So, what's Prime?" },
        {
          type: "p",
          text: "Think of it as a membership for people who trade a lot. You pay once a year, and in return you get brokerage-free orders up to a yearly quota, a better MTF slab, higher limits across the platform, premium options analytics, priority support, partner subscriptions and an exclusive theme.",
        },
        { type: "h3", text: "What problem were we solving?" },
        {
          type: "p",
          text: "Many traders were coming to FYERS for the premium tools, like APIs, automations and order flow, but placing their actual trades with another broker. They were heavy traders, the kind who often keep accounts with two or three brokers at once.",
        },
        {
          type: "p",
          text: "So Prime was built mainly for retention: turn those users into people who also place their orders on FYERS. Brokerage-free orders were the hook. If trading here costs nothing extra, there's little reason to place the trade anywhere else.",
        },
        {
          type: "roleTeam",
          role: "Owned the design end to end, from ideation to dev handoff and post-release feedback.",
          team: ["Abhimanyu Rajput (Lead Product Owner)", "Mayank Agarwal (Senior Software Engineer)"],
        },
      ],
    },
    {
      id: "decisions",
      title: "Decisions made upfront",
      blocks: [
        {
          type: "decisions",
          items: [
            { art: "name", text: "It started with a name: FYERS One." },
            { art: "whitelist", text: "It opened to a whitelist of users first, not everyone." },
            { art: "limits", text: "Members get higher limits on the features they use most." },
            { art: "theme", text: "Members get their own theme, so Prime feels different the moment the app opens." },
            { art: "yearly", text: "One plan, billed yearly." },
            { art: "badge", text: "A clear difference between a basic user and a Prime user, at a glance." },
          ],
        },
      ],
    },
    {
      id: "journey",
      title: "The journey",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Finding Prime",
              blocks: [
                {
                  type: "figure",
                  images: [
                    img(
                      "prime-page.jpg",
                      2400,
                      2063,
                      "The FYERS Prime page inside Profile on web and mobile: a banner with the yearly price, Prime benefits, a Basic vs Prime comparison, an introductory offer with Unlock Prime and Have a voucher? buttons, member reviews and FAQs",
                    ),
                  ],
                },
                {
                  type: "list",
                  items: [
                    "**It lives in Profile.** Prime is part of your account, so its page sits right next to your account details.",
                    "**One page makes the case.** The price up top, then the benefits, a Basic vs Prime comparison and the extra perks members get.",
                    "**Reviews for trust.** Ratings from members, so the decision doesn't rest on our word alone.",
                    "**Answers on the page.** The common questions are answered right there, and anything more goes to the support portal.",
                    '**Vouchers from events.** We sometimes hand out voucher codes at events, so "Have a voucher?" sits right beside Unlock Prime.',
                  ],
                },
              ],
            },
            {
              title: "Using a voucher",
              blocks: [
                {
                  type: "figure",
                  size: "small",
                  images: [
                    img(
                      "prime-voucher-enter.png",
                      976,
                      346,
                      "The Apply your voucher window: a field to enter a voucher code for a discount on Prime, and an Apply voucher button",
                      420,
                    ),
                    img(
                      "prime-voucher-applied.png",
                      516,
                      484,
                      "The introductory offer after a voucher: ₹7,500 struck through, ₹5,500 per year, a ₹2,000 discount applied tag, and the code beside Unlock Prime with an option to remove it",
                      240,
                    ),
                  ],
                },
                {
                  type: "list",
                  items: [
                    "**Have a voucher?** opens a small window to enter the code, right where you'd unlock Prime.",
                    "**The saving is obvious.** The original price is struck through, the new price is big, and a tag confirms the discount.",
                    "**Easy to undo.** The applied code sits beside Unlock Prime, with an × to remove it.",
                  ],
                },
              ],
            },
            {
              title: "Paying for it",
              blocks: [
                {
                  type: "figure",
                  size: "small",
                  images: [
                    img(
                      "prime-payment.png",
                      708,
                      426,
                      "The Make payment window: a registered bank and UPI ID, payment details (approve the UPI request, non-refundable, mandate for auto-renewal), a consent checkbox, and the price, total with GST and yearly frequency beside the Unlock Prime button",
                      708,
                    ),
                  ],
                },
                {
                  type: "list",
                  items: [
                    "**One yearly plan.** Price, total with GST and frequency sit together beside the button, so there's nothing to calculate.",
                    "**Pay with UPI.** Pick a registered bank, check the UPI ID, then approve the request in your UPI app.",
                    "**The fine print, up front.** That it's non-refundable, and the mandate amount for auto-renewal, are stated before you pay, not discovered later in a bank SMS.",
                    "**One consent.** A single checkbox covers the terms and the mandate.",
                  ],
                },
              ],
            },
            {
              title: "Life as a member",
              blocks: [
                {
                  type: "figure",
                  images: [
                    img(
                      "prime-member.png",
                      1298,
                      848,
                      "The Prime page after joining: a Welcome banner with the auto-renewal date, a counter showing 0 of 500 orders used, an Offline and virtual events card, and FAQs with a link to FYERS Support",
                    ),
                  ],
                },
                {
                  type: "list",
                  items: [
                    "**A warm welcome.** Members land on a welcome banner, with the auto-renewal date right there, so it never comes as a surprise.",
                    "**Orders used, at a glance.** A counter shows brokerage-free orders used out of 500, updated as of the last trading day.",
                    "**Events to join.** Offline and virtual events, like webinars, with the details and a button to join.",
                    "**Answers stay close.** The same FAQs as before joining, with a link to FYERS Support for anything more.",
                    "**A membership you can see.** The Prime badge sits on your profile picture.",
                  ],
                },
                {
                  type: "figure",
                  size: "small",
                  images: [
                    img(
                      "prime-theme.png",
                      886,
                      610,
                      "Theme settings with three options: Light, Dark, and a Prime theme in deep blue marked with the Prime badge",
                      443,
                    ),
                  ],
                },
                {
                  type: "p",
                  text: "**A theme of their own.** Members get a Prime theme alongside Light and Dark in settings, so the membership shows up every time the app opens.",
                },
              ],
            },
            {
              title: "Joining events",
              blocks: [
                {
                  type: "figure",
                  images: [
                    img(
                      "prime-events.png",
                      1492,
                      842,
                      "The Offline and virtual events page with Live and upcoming and Past tabs, showing webinar cards in three states: Join now, Register, and a registered confirmation",
                    ),
                  ],
                },
                {
                  type: "list",
                  items: [
                    "**Live and past, apart.** Two tabs keep upcoming events separate from the ones already done.",
                    "**Each card shows its state.** Join now when an event is live, Register before it starts, and a clear note once you're registered that the link is on its way.",
                    "**Details on demand.** Read more opens the full description in place, so the list stays easy to scan.",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "after-release",
      title: "Iterations after release",
      blocks: [
        { type: "h3", text: "Your own usage, on the Prime page" },
        {
          type: "figure",
          images: [
            img(
              "prime-usage-limits.png",
              1188,
              232,
              "Feature usage limits: 0 of 5 FIA prompts, 1 of 5 automations, 0 of 25 screeners, 0 of 20 watchlists, 1 of 10 baskets and 0 of 100 alerts",
            ),
          ],
        },
        {
          type: "list",
          items: [
            "**Limits you can see.** A Feature usage limits section shows how much of each free limit you've used: FIA prompts, automations, screeners, watchlists, baskets and alerts.",
            "**The case for Prime, in your own numbers.** Next to the Basic vs Prime comparison, it shows what you'd unlock based on how you actually trade.",
          ],
        },
        { type: "h3", text: "Paying by QR" },
        {
          type: "figure",
          images: [
            img(
              "prime-qr.png",
              1116,
              684,
              "Two payment windows: Scan QR with a Generate QR button, then the generated QR with a timer showing it expires in 04:30, a Net banking option and a note to pay from your registered bank account",
            ),
          ],
        },
        {
          type: "list",
          items: [
            "**Scan to pay.** Besides typing a UPI ID, you can now generate a QR and scan it with any UPI app.",
            "**A visible timer.** The QR shows when it expires, so nobody scans a dead code.",
            "**Fewer rejected payments.** A note asks you to pay from your registered bank account, and Net banking is there as another option.",
          ],
        },
      ],
    },
    {
      id: "touchpoints",
      title: "Touchpoints",
      blocks: [
        {
          type: "p",
          text: "Prime shows up across the product wherever one of its benefits is relevant: MTF, orders, options analytics, markets, home, menu. Every one of those places has two states: a pitch before you join, a confirmation after.",
        },
        {
          type: "p",
          text: 'The rule I held to was that a nudge has to earn its spot by being specific. A generic "Upgrade to Prime" banner on the MTF screen is noise; _a better MTF slab, on the screen where you\'re using MTF_ is information. Where I couldn\'t name the benefit in context, I left the placement out.',
        },
        {
          type: "p",
          text: "After membership, the same slots stop selling. The banner becomes the Prime mark, the locked reports open, the limits lift. The product stops asking and starts confirming.",
        },
      ],
    },
    {
      id: "next",
      title: "Next steps",
      blocks: [
        {
          type: "list",
          items: [
            "**Monthly alongside yearly.** Today Prime is a single yearly subscription. Monthly lowers the barrier for traders who won't commit to a year up front.",
            "**A queue system**, so demand can be managed at launch moments rather than everything opening at once.",
            "**Direct payment**, cutting a step out of the current checkout.",
          ],
        },
      ],
    },
  ],
};
