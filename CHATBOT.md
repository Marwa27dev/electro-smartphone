# Assistant du magasin

The existing Next.js App Router site now includes a visitor-opened chat widget, `/api/chat` and `/api/chat/handoff`. No production deployment was performed. No credentials are bundled into client code, no transcripts are logged, and the assistant cannot modify store data.

## Setup

1. Copy `.env.example` to `.env.local` and set a server-side `OPENAI_API_KEY` with access to the selected model. Never use `NEXT_PUBLIC_` for secrets. Without a key, the interface explicitly offers a limited, curated FAQ, not simulated AI.
2. `CHAT_MODEL` defaults to `gpt-4.1-mini`, with Responses, function calling and Structured Outputs. It is configurable; any replacement must support all three. The implementation uses the documented Responses REST protocol through native `fetch` to avoid an additional SDK dependency. Provider errors, invalid output, timeouts and quota failures fall back to verified FAQ responses and appropriate contact actions.
3. Production live AI also requires `CHAT_SESSION_SECRET` (random, at least 32 characters) and rate-limit configuration. Use shared `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` for serverless or multiple replicas. Redis increments are atomic; a Redis failure closes the endpoint temporarily. Only a single persistent Node process may explicitly use `CHAT_RATE_LIMIT_MODE=single-instance`. Live AI stays disabled when these production prerequisites are missing.
4. Set `SITE_URL` to the verified HTTPS site origin. It controls same-origin checks and absolute product URLs in prepared WhatsApp messages. Until configured, handoffs omit absolute product URLs instead of inventing a domain. Local in-site links still work.
5. Run `npm run dev` and open the existing site. Hosting must support Node.js Next.js route handlers and HTTPS requests to `api.openai.com`; static export hosting cannot run the assistant. Configure a provider project spending limit as well as the application limits.

## Knowledge and contacts

- Verified WhatsApp number, phone, address and email: `app/lib/business.ts`. The existing WhatsApp number is reused. Invalid/missing numbers produce the existing contact-section fallback, not a broken WhatsApp URL.
- Catalog: `app/data/products.ts`. Chat lookup explicitly allows only ID, name, brand, category, description, image and the real catalog anchor. It does not forward arbitrary source fields or the commercial `details` field. Free text containing commercial terms, policy promises or embedded instructions is excluded. The current four references have no verified detailed specifications, so the assistant must ask or offer confirmation rather than invent configurations. General technical education is permitted.
- Verified opening hours and store policies: `verifiedKnowledge` in `app/lib/chat/knowledge.ts`. These remain `null` until confirmed by the owner. Add only approved terms; monetary/commercial sentences are excluded from model data. The assistant cannot promise warranty, returns, payment or delivery terms that have not been supplied.
- Repair services: `app/data/services.ts`; smartphone troubleshooting: `app/data/troubleshooting.ts`. The diagnostic result has a deliberate **Continuer avec l’assistant virtuel** button. It transfers model, brand, zone, symptom and previous answers; server validation resolves symptom IDs against the real diagnostic data.

## Boundaries

Model instructions, a multilingual/contextual commercial detector, allowlisted lookup, strict JSON output validation and a conservative response filter operate on the server. Commercial/human/safety handoffs are deterministic and cannot be removed by model output. Unknown product IDs and links are discarded. Model text is rendered as React text, never HTML or unrestricted Markdown. Only the server constructs WhatsApp URLs. Visitors can review/edit the message and deliberately click a prepared link; nothing is sent automatically.

The session is an authenticated AES-GCM encrypted token held only in widget memory (not cookies, localStorage or a database). It expires after 30 minutes; at most ten short turns / 16 KB are retained. A refresh/restart clears the browser state. The server rejects client-supplied roles, system messages and tool outputs. User and diagnostic text are untrusted data. `store:false` disables Responses application-state storage; messages still transit OpenAI and its account-level data handling applies. Do not submit passwords, unlock codes, authentication codes or bank details.

Requests are capped at 40 KB, individual messages at 1,500 characters, tool arguments/results are limited, provider output at 1,200 tokens, tools at three sequential calls, and the entire model exchange at 18 seconds. Limits are 12 chat requests/minute per trusted proxy identity, 150 requests/day per identity and 1,000 globally/day. Without a trusted proxy, identities share an anonymous bucket. Upstash stores counters with expiring hashed identity keys, not transcripts. A global maximum of eight in-flight requests per Node process provides another cap. Behind a custom proxy, enable `CHAT_TRUST_PROXY=true` only after configuring the proxy to overwrite forwarded headers.

Commercial recognition and output filtering are intentionally conservative and can route an ambiguous question to the store. They complement the model prompt; no claim of perfect natural-language classification is made. Keep the focused multilingual/adversarial tests when changing them. Reduced-motion preferences disable widget animation. The native modal dialog contains keyboard focus, Escape closes it, focus returns to the opening control, and mobile sizing follows the visual viewport when the on-screen keyboard opens.

## Verification

Run `npm test`, `npx tsc --noEmit`, targeted ESLint on the changed chat files/components, and `npm run build`. Full-project lint also includes existing unrelated legacy components. Focused tests cover sanitized data, multilingual commercial and technical quantities, session tampering/expiry, handoff encoding and fallback, tool limits, provider errors, mixed requests, injected output, missing configuration and diagnostic context.

Browser checklist: ordinary product help; uncertain compatibility; price, quantities and stock; mixed technical/price; contextual “And how much?”; policy override; repair and diagnostic transfer; French/English/Darija/Arabic and RTL; Escape, Tab, focus restoration and product links; mobile keyboard sizing; reduced motion; offline/retry; WhatsApp preview/edit and deliberate click. A real provider call requires credentials and is separate from mocked integration tests.

Official implementation references checked during development: [JavaScript SDK documentation](https://developers.openai.com/api/docs/libraries), [Responses function calling](https://developers.openai.com/api/docs/guides/function-calling), [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs?api-mode=responses), [GPT-4.1 mini capabilities](https://developers.openai.com/api/docs/models/gpt-4.1-mini).

## Implementation checks (16 October 2026)

All 76 native tests pass, including existing brand/diagnostic tests and the new chat policy/integration tests. Targeted ESLint and TypeScript checks pass. The production build generates both dynamic API routes successfully. Full-project lint still reports seven existing errors in legacy Testimonials, AnimatedSection, Button and LanguageContext files; these were not changed for the chatbot.

The local browser was checked at 1280 × 900, 390 × 844 and a short 390 × 430 viewport. Verified flows: general product help, uncertain compatibility, prices, quantities, mixed questions, contextual pricing, policy-override refusal, Darija/English/Arabic switching and RTL, diagnostic transfer with Samsung Galaxy A54 + cracked screen, repair-price handoff, message editing/URL encoding, Tab/Shift+Tab focus containment, Escape/focus restoration and service-link navigation. No page-level horizontal overflow was observed. The short viewport checks available space for a mobile keyboard; a real operating-system keyboard was not available to test.

The current browser tools do not expose offline or reduced-motion emulation. Those branches are implemented and the reduced-motion stylesheet was reviewed, but neither preference was toggled in a real browser test. Network/quota/malformed-provider failures were tested with controlled responses; the UI retry path was exercised after a failed local request. The OpenAI integration and shared Upstash limiter have not been verified against live credentials. The current site is explicitly in limited FAQ mode.

Business information still needed: verified opening hours, warranty/returns/delivery/payment terms, detailed product configurations and compatibility records, and the public production origin. The existing WhatsApp number and contact details are already configured.
