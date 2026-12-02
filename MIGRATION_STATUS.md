# Velora React migration status

Each page of the original static site is migrated to React with the same markup, CSS and behaviour. The original `_original/` backup has been deleted by the owner.

URLs are clean React routes (`/home`, `/men`, ...) since 2026-12-02; old `.html` addresses redirect to them.

| Page | URL | Migrated | Render check vs original (1440×900, 768×1024, 390×844) | Interaction tests | Cross-page / back-forward tests |
|---|---|---|---|---|---|
| Splash | `/` | Yes | Passed | Passed | n/a |
| Home | `/home` | Yes | Passed | Passed (all three sizes) | Pending |
| Men | `/men` | Yes | Passed | **Pending** (desktop and tablet runs passed; mobile incomplete) | **Pending** |
| Women | `/women` | Yes | Passed | **Pending** (not run) | **Pending** |
| Accessories | `/accessories` | Yes | Passed | **Pending** (not run) | **Pending** |
| Footwear | `/footwear` | Yes | Passed | **Pending** (basic smoke check only) | **Pending** |
| Sale | `/sale` | Yes | Passed | **Pending** (basic smoke check only) | **Pending** |
| Search | `/search` | Yes | Passed (empty box, results, no results) | **Pending** (smoke check passed) | **Pending** |
| Wishlist | `/wishlist` | Yes | Passed (empty and with saved items) | **Pending** (smoke check passed) | **Pending** |
| Cart | `/cart` | Yes | Passed (empty and with items) | **Pending** (smoke check passed, including checkout) | **Pending** |
| Login | `/login` | Yes | Passed | **Pending** (smoke check passed) | **Pending** |
| Signup | `/signup` | Yes | Passed | **Pending** (smoke check passed) | **Pending** |
| Reset password | `/reset-password` | Yes | Passed | **Pending** (form flow not smoke-tested) | **Pending** |
| Profile | `/profile` | Yes | Passed (all 8 tabs, signed-in account with orders, addresses, saved items) | **Pending** (smoke check partly completed, see below) | **Pending** |

"Render check" compares the React page with the original page element by element (markup, attributes, position, size, computed styles) plus a full-page screenshot, on first load.

## Pending verification

- Full interaction suites for Men (mobile), Women, Accessories, Footwear, Sale, Search, Wishlist, Cart, Login, Signup, Reset password and Profile.
- Profile smoke check: covered sign-up to profile, address add / edit / set default / delete, personal details, password change, notification preference, Supabase and delete-account dialogs, logout, login with redirect, checkout, order shown under Current Orders, order details. **Not completed:** invoice opened from order details, cancel order, reorder, saved-items actions on the profile, and the reset-password form flow.
- The last two Profile code changes (opening the tab named in the URL on load, and the hidden address-id field) were made after the final browser run and have only been build-checked.
- Search, Wishlist and Cart smoke checks were run at desktop size only; tablet and mobile had the render check only.
- Cross-page checks for all migrated pages: style isolation, state isolation, browser Back/Forward.
- Known open question: when returning to a page with Back/Forward or reload, the original browser behaviour restores form-control state (for example the selected Women/Men tab on Accessories and Footwear, and the sort dropdown). This has not yet been compared in the React version.

## Existing behaviour of the original site, preserved (not fixed)

All 14 pages are migrated; there are no empty routes left.

In local preview mode (no Supabase credentials configured, which is how the site runs today) the original data layer has a bug: its local `update()` and `delete()` calls cannot be chained with `.eq()`. The React version uses the same code, so it behaves the same:

- Editing an address: the change is saved, but the dialog stays open showing "client.from(...).update(...).eq is not a function".
- "Set as Default": the change is saved but the list does not refresh until the page is reloaded.
- Deleting an address: every saved address of the user is deleted, and an alert shows the same error.
- Saving personal details: the details are saved, but the error message is shown instead of the success message.
- Cancelling an order: the status change is applied to all of the user's orders and an alert shows the error.
- Changing a notification preference: saved, with an error in the console.

These would behave correctly against a real Supabase project, where `update().eq()` is valid.

## Shared logic migrated so far

| Original script | React module | Notes |
|---|---|---|
| `js/storage.js`, `js/products.js`, `js/store.js` | `src/lib/storage.js`, `products.js`, `store.js` | Logic and localStorage keys unchanged (`velora:v1:cart`, `velora:v1:wishlist`, `velora:v1:profile`, `velora:v1:prefs`) |
| `js/config.js`, `js/supabase-client.js`, `js/auth.js`, `js/db.js` | `src/lib/config.js`, `supabaseClient.js`, `auth.js`, `db.js` | Ported for the cart checkout. Logic and `velora_db_*` / `velora_config_*` keys unchanged. Supabase now comes from the `@supabase/supabase-js` npm package instead of the CDN script. The auth pages themselves are not migrated yet |
| `js/header.js`, `js/app.js`, `js/cart-ui.js`, `js/wishlist-ui.js` | `Header`, `AuthModal`, `ShopUIContext`, `Toast`, `VariantPicker`, card components, `usePageEffects` | |
| `js/search-page.js`, `js/wishlist-page.js`, `js/cart-page.js` | `src/pages/Search.jsx`, `Wishlist.jsx`, `Cart.jsx` with `SearchCard`, `WishlistCard`, `CartLine`, `CheckoutModal` | |
| Inline scripts of `login.html`, `signup.html`, `reset-password.html` | `src/pages/Login.jsx`, `Signup.jsx`, `ResetPassword.jsx` | |
| `profile.js` | `src/pages/Profile.jsx` with `src/components/profile/*` | |

## Known small differences

- Cart checkout: the address preview is rendered as text. The original inserted the saved address as HTML, so an address containing HTML tags would have been interpreted as markup there; it is shown literally in React.
- Cart checkout: the first `<option>` of the address dropdown lacks the `selected` HTML attribute the original markup had. The dropdown shows the same choice.
- Profile and order views: names, addresses and product names are rendered as text. The original inserted them as HTML.
- Redirects after sign-in, sign-up, sign-out, order placement and the signed-out profile guard are full page loads to the same URLs, as in the original. They need the host to serve the app for every route (the Vite dev server and `vite preview` do; a production host needs a rewrite rule to `index.html`).
