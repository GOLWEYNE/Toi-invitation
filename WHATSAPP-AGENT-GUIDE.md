# WhatsApp invitation agent: the simple guide

What the agent will do:

1. A customer writes to your WhatsApp: "I want an invitation".
2. The agent asks for the details, one question at a time (names, date, time, place, 2GIS link, hosts, gold or blue theme).
3. The agent tells the price and **your Kaspi number**.
4. The customer pays in Kaspi and sends the **receipt (чек)** photo to the agent.
5. The agent sends the receipt to **you** and asks: "Did this money arrive? Reply YES or NO."
6. You open your Kaspi app, look, and reply **YES**.
7. The agent makes the invitation and sends the customer two links:
   - the guest link (to share with guests)
   - the private host link (to see who is coming)

Why step 6? A receipt photo can be fake. Only your Kaspi app shows real money. It takes you 10 seconds.

You need **4 things**. Get them in this order. Each one: open the website, click what is written in **bold**.

---

## Part 1: get the keys (do this now)

### Thing 1: Supabase (the place where invitations are stored)

1. Open **supabase.com** on your computer.
2. Click **Sign in**. Choose **Continue with GitHub**.
3. Click **New project**.
4. Name: write `toi-invite`.
5. Password: click **Generate a password**. Copy it into your notes. (You will not give it to anyone.)
6. Region: choose **Central EU (Frankfurt)**.
7. Click **Create new project**. Wait 2 minutes. Drink tea. ☕
8. On the left side, click **SQL Editor**.
9. Click **New query**.
10. Open this page: `github.com/GOLWEYNE/Toi-invitation` → folder `.claude` → `skills` → `toi-invitation` → file `schema.sql`. Copy all the text.
11. Paste it into the big white box in Supabase. Click **Run**.
12. You see "Success". Good! ✅
13. On the left side, click the **gear icon (Project Settings)** → **API**.
14. Write down in your notes:
    - **Project URL** (looks like `https://abcd.supabase.co`)
    - **service_role** key: click **Reveal**, then copy. 🔒 This is a secret. Never send it in chat or WhatsApp.

### Thing 2: Claude API key (the brain of the agent)

1. Open **console.anthropic.com**.
2. Sign up or sign in.
3. On the left side, click **Billing**. Add a card and put **$10** of credit. (One customer chat costs a few tenge.)
4. On the left side, click **API Keys**.
5. Click **Create Key**. Name: `whatsapp-agent`.
6. Copy the key into your notes. 🔒 Secret. It is shown only once.

### Thing 3: WhatsApp Business Platform (so the agent can answer)

⚠️ Read this first: when a number is connected here, the agent answers on it. Many businesses use a **second number** for the agent and keep their personal Business app number. Decide which number you will use.

1. Open **business.facebook.com**. Sign in with your Facebook account. If you have no business portfolio, click **Create** and write your business name.
2. Open **developers.facebook.com**. Click **Get Started** and register as a developer (it asks for your phone and email).
3. Click **My Apps** → **Create App**.
4. Use case: choose **Connect with customers through WhatsApp**. Click **Next**.
5. App name: `Toi Invitation Agent`. Choose your business portfolio. Click **Create app**.
6. On the left side, click **WhatsApp** → **API Setup**.
7. Click **Add phone number**. Type your business name, choose a category, type the number for the agent, and enter the SMS code.
8. On the same page, write down in your notes:
   - **Phone number ID** (a long number)
   - **WhatsApp Business Account ID** (another long number)
9. Now make a key that never expires:
   1. Open **business.facebook.com/settings**.
   2. Click **Users** → **System users** → **Add**. Name: `agent`. Role: **Admin**.
   3. Click **Assign assets** → **Apps** → choose `Toi Invitation Agent` → turn on **Full control** → **Save**.
   4. Click **Generate new token**. Choose the app. Expiration: **Never**.
   5. Tick these two boxes: `whatsapp_business_messaging` and `whatsapp_business_management`.
   6. Click **Generate token**. Copy it into your notes. 🔒 Secret.
10. Make up a password word for the webhook, for example `sakura-gold-2027`. Write it in your notes as **Verify token**. (We use it in Part 2.)

### Thing 4: Vercel (the website where the agent lives)

1. Open **vercel.com**. Click **Sign Up** → **Continue with GitHub**.
2. Click **Add New…** → **Project**.
3. Find **Toi-invitation**. Click **Import**.
   (Not in the list? Click **Adjust GitHub App Permissions** and allow Toi-invitation.)
4. **Root Directory**: click **Edit** → choose `.claude/skills/toi-invitation/template` → **Continue**.
5. Click **Deploy**. Wait 2 minutes.
6. You get an address like `https://toi-invitation-abc.vercel.app`. Write it in your notes.

✅ **Part 1 done.** Tell Claude "Part 1 done" and send **only these two** (they are not secret):
- your Supabase **Project URL**
- your Vercel **address**

Do **not** send the secret keys in chat. You paste them into Vercel yourself in Part 2.

---

## Part 2: connect everything (after Claude builds the agent)

Claude builds the agent code first. Then you do this.

### Step A: paste the keys into Vercel

1. Open **vercel.com** → your project → **Settings** → **Environment Variables**.
2. Add each line below. For each one: write the **Name**, paste the **Value**, click **Save**.

| Name | Value (from your notes) |
|---|---|
| `SUPABASE_URL` | Supabase Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service_role key 🔒 |
| `SITE_URL` | your Vercel address |
| `IP_SALT` | any words, e.g. `apple-river-42` |
| `ANTHROPIC_API_KEY` | Claude API key 🔒 |
| `WHATSAPP_TOKEN` | the token that never expires 🔒 |
| `WHATSAPP_PHONE_NUMBER_ID` | Phone number ID |
| `WHATSAPP_VERIFY_TOKEN` | your made-up word |
| `OWNER_WHATSAPP` | **your own** number, like `77011234567` (the agent asks you YES/NO here) |
| `KASPI_NUMBER` | the Kaspi number customers pay to |
| `KASPI_NAME` | the name customers see in Kaspi, e.g. `Golweyne G.` |
| `PRICE_KZT` | your price, e.g. `15000` |

3. Click **Deployments** → **⋯** on the top one → **Redeploy**.

### Step B: tell WhatsApp where the agent lives

1. Open **developers.facebook.com** → **My Apps** → `Toi Invitation Agent`.
2. On the left side, click **WhatsApp** → **Configuration**.
3. At **Webhook**, click **Edit**:
   - **Callback URL**: your Vercel address + `/api/whatsapp`
     (example: `https://toi-invitation-abc.vercel.app/api/whatsapp`)
   - **Verify token**: your made-up word
4. Click **Verify and save**. ✅
5. Under **Webhook fields**, find **messages** and click **Subscribe**.

### Step C: test it

1. Take another phone. Write "Salem" to the agent's number.
2. The agent answers. Pretend to be a customer and order an invitation.
3. Send any photo as the "receipt".
4. On **your** phone, the agent asks "Did the money arrive?". Reply **YES**.
5. The test customer gets the invitation links. 🎉

Something went wrong? Tell Claude which step number and what you see on the screen.
