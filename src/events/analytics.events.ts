/** Single application event consumed by the Google Analytics bridge. */
export const ANALYTICS_TRACK_EVENT = "analytics:track" as const;

/** Contact destinations that are useful as conversion signals. */
export type AnalyticsContactMethod = "email" | "resume" | "call" | "github" | "linkedin";

const ANALYTICS_CONTACT_METHODS: readonly AnalyticsContactMethod[] = ["email", "resume", "call", "github", "linkedin"];

/** Stable UI surfaces used to group conversion and navigation events. */
export type AnalyticsSurface =
  | "migration_help_inline"
  | "migration_help_toast"
  | "home_contact"
  | "pricing_contact"
  | "showcase_cta"
  | "home_work"
  | "blog_index"
  | "showcase_index"
  | "blog_article"
  | "showcase_article";

/**
 * Stable route identities used to compare page-level engagement in GA4.
 *
 * These values intentionally describe the route role rather than copying the
 * current document title. Detail pages use the same category for every slug;
 * the slug is carried separately in the page-view parameters.
 */
export type AnalyticsPage =
  | "home"
  | "pricing"
  | "events"
  | "event_archive"
  | "event_article"
  | "design"
  | "cards"
  | "subscription"
  | "coffee"
  | "support"
  | "blog"
  | "blog_article"
  | "news"
  | "news_article"
  | "showcase"
  | "showcase_article"
  | "terms"
  | "privacy"
  | "offline"
  | "error";

/**
 * Visible surfaces whose appearance indicates meaningful page consumption.
 *
 * Components opt in by setting `data-analytics-section`. The section tracker
 * publishes one event per route and section after the element enters the
 * viewport, keeping scroll noise out of the analytics stream.
 */
export type AnalyticsSection =
  | "migration_help_inline"
  | "news_feed"
  | "news_subscription"
  | "coffee_order"
  | "support_help"
  | "project_brief"
  | "home_hero"
  | "home_journey"
  | "home_work"
  | "home_speaking"
  | "home_skills"
  | "home_services"
  | "home_contact"
  | "pricing_hero"
  | "pricing_offering"
  | "blog_featured"
  | "blog_archive"
  | "blog_subscription"
  | "blog_article"
  | "showcase_hero"
  | "showcase_projects"
  | "showcase_support"
  | "showcase_article"
  | "pricing_estimator"
  | "pricing_faq"
  | "pricing_contact"
  | "terms_document"
  | "privacy_document";

/** Blog or showcase content opened from a listing or related navigation. */
export type AnalyticsProjectKind = "blog" | "showcase";

/** Stable identities for the portfolio's pullable card-deck surfaces. */
export type AnalyticsCardDeck = "showcase" | "about_me" | "reach_out";

/** Input used to change the active card. */
export type AnalyticsCardDeckInput = "pointer" | "button" | "keyboard" | "card_picker";

/** Stable destination roles for links embedded within a card deck. */
export type AnalyticsCardDeckLink = "cta" | "profile" | "project" | "content" | "home";

const ANALYTICS_CARD_DECK_LINKS: readonly AnalyticsCardDeckLink[] = ["cta", "profile", "project", "content", "home"];

/**
 * Narrows a deck-link data attribute to the roles supported by the analytics contract.
 *
 * The shared card-deck lifecycle service calls this before publishing a link event, preventing
 * unmarked or misspelled content attributes from creating an uncontrolled GA4 dimension.
 *
 * @param value - Raw `data-card-deck-link` value read from the clicked anchor.
 * @returns Whether the value is a stable card-deck link role.
 */
export const isAnalyticsCardDeckLink = (value: string | undefined): value is AnalyticsCardDeckLink =>
  value != null && ANALYTICS_CARD_DECK_LINKS.includes(value as AnalyticsCardDeckLink);

/** Public Markdown families measured for depth and time. */
export type AnalyticsContentKind = "blog" | "news" | "showcase";

/** Stable identifiers for forms whose completed submissions are measured. */
export type AnalyticsFormName = "blog_subscription" | "project_brief" | "support_ticket";

/** Non-identifying categories for failures in the aggregate blog-view metric. */
export type AnalyticsBlogViewTrackingFailureReason = "network" | "client" | "server" | "invalid_response";

/** Accepts only contact destinations declared in the analytics contract. */
export const isAnalyticsContactMethod = (value: string | undefined): value is AnalyticsContactMethod =>
  value != null && ANALYTICS_CONTACT_METHODS.includes(value as AnalyticsContactMethod);

/**
 * Typed facts that the application can send to the analytics bridge.
 *
 * Components publish these facts through {@link ANALYTICS_TRACK_EVENT}; the
 * analytics listener converts the discriminated payload into a GA4 event. The
 * values describe user intent and content identity, never form contents or PII.
 */
export type AnalyticsTrackEvent =
  | {
      /** A fresh server confirmation, independent of the initial email request. */
      eventName: "subscription_confirmed";
      params: {form_name: "blog_subscription"};
    }
  | {
      /** The article remained visible for 30 consecutive seconds during this visit. */
      eventName: "content_engaged";
      params: {kind: AnalyticsContentKind; slug: string};
    }
  | {
      /** Sparse funnel facts emitted without reading or retaining field contents. */
      eventName: "form_start" | "form_submit" | "form_success" | "form_error";
      /** Form identity and a bounded outcome category for funnel reports. */
      params: {
        /** Form whose visitor journey advanced. */
        form_name: AnalyticsFormName;
        /** Broad failure category, never a server message or submitted value. */
        reason?: "validation" | "attachment" | "request";
      };
    }
  | {
      /** Measures which shared navigation surface sends visitors to a destination. */
      eventName: "navigation_click";
      /** Authored internal path and navigation placement. */
      params: {
        /** Same-origin destination, excluding query strings and fragments. */
        destination: string;
        /** Chrome surface containing the selected link. */
        surface: "header" | "footer" | "blog_article" | "news_article";
      };
    }
  | {
      /** Records content discovery from Dispatch listing and adjacent-note links. */
      eventName: "news_open";
      /** Public content identity, without link queries or visible copy. */
      params: {
        /** Public note slug extracted from the destination path. */
        slug: string;
      };
    }
  | {
      /** Records article-body depth once per milestone during a route visit. */
      eventName: "content_progress";
      /** Public content identity and maximum viewport depth, not proof of reading. */
      params: {
        /** Editorial domain of the rendered Markdown body. */
        kind: AnalyticsContentKind;
        /** Public content slug taken from the route. */
        slug: string;
        /** Percentage milestone reached by the bottom of the viewport. */
        percent: 25 | 50 | 75 | 100;
      };
    }
  | {
      /** Coffee funnel milestones, emitted by the component that owns the visitor action. */
      eventName: "coffee_form_filled" | "coffee_amount_selected" | "coffee_quantity_selected" | "coffee_payment_button_clicked" | "coffee_payment_started" | "coffee_payment_success";
      /** Non-identifying selection and payment context; never includes supporter details. */
      params: {
        /** Authored coffee size selected by the visitor. */
        size_id?: string;
        /** Selected number of coffees. */
        quantity?: number;
        /** Contribution in major currency units, rather than backend minor units. */
        value?: number;
        /** ISO currency code used for the reported value. */
        currency?: string;
        /** Whether the visitor selected the custom quantity control. */
        is_custom?: boolean;
      };
    }
  | {
      /** Records a completed route view after the destination metadata is rendered. */
      eventName: "page_view";
      /** Route identity and optional content slug used to segment page engagement. */
      params: {
        /** Stable route category, independent of the visible page title. */
        page: AnalyticsPage;
        /** Browser pathname without query parameters or hash fragments. */
        page_path: string;
        /** Blog or showcase slug when the route is a content detail page. */
        slug?: string;
      };
    }
  | {
      /** Records a non-blocking blog-view tracking failure without exposing transport details. */
      eventName: "blog_view_tracking_failed";
      /** Stable failure category used to monitor the metric endpoint in GA4. */
      params: {
        /** Broad transport outcome; no error message, URL, or reader identifier is sent. */
        reason: AnalyticsBlogViewTrackingFailureReason;
      };
    }
  | {
      /** Identifies a contact or profile destination selected by the visitor. */
      eventName: "contact_click";
      /** Conversion destination and the surface that presented it. */
      params: {
        /** Contact destination selected by the visitor. */
        method: AnalyticsContactMethod;
        /** Stable surface identifier, not visible copy. */
        surface: AnalyticsSurface;
      };
    }
  | {
      /** Identifies a non-contact conversion action selected by the visitor. */
      eventName: "cta_click";
      /** Stable action and surface used to group the conversion signal. */
      params: {
        /** Action represented by the CTA. */
        action: "conversation" | "pricing";
        /** Stable surface identifier, not visible copy. */
        surface: "showcase_cta";
      };
    }
  | {
      /** Identifies a blog article or showcase case study opened by the visitor. */
      eventName: "project_open";
      /** Content identity and source surface used for attribution. */
      params: {
        /** Whether the destination is a blog article or showcase project. */
        kind: AnalyticsProjectKind;
        /** Stable route slug for the selected content. */
        slug: string;
        /** Stable surface identifier, not visible copy. */
        surface: AnalyticsSurface;
      };
    }
  | {
      /** Identifies a meaningful section entering the viewport. */
      eventName: "section_view";
      /** Section identity and route path used for grouping. */
      params: {
        /** Stable section identifier from `data-analytics-section`. */
        section: AnalyticsSection;
        /** Route pathname without query parameters or hash fragments. */
        page_path: string;
      };
    }
  | {
      /** Records one completed pointer pull, including pulls that settle back. */
      eventName: "card_deck_swipe";
      /** Gesture depth is reported once on release instead of for every pointer move. */
      params: {
        /** Deck that received the gesture. */
        deck: AnalyticsCardDeck;
        /** One-based card position at which the pull began. */
        card: number;
        /** Number of cards available in the deck. */
        card_count: number;
        /** Absolute horizontal pull distance, rounded to whole CSS pixels. */
        distance_pixels: number;
        /** Pull distance as a percentage of the commit threshold, capped at 200%. */
        progress_percent: number;
        /** Whether the pull advanced to the next card. */
        completed: boolean;
      };
    }
  | {
      /** Records a card-position change from any supported navigation input. */
      eventName: "card_deck_navigation";
      /** Position and input data used to measure deck consumption. */
      params: {
        /** Deck whose active card changed. */
        deck: AnalyticsCardDeck;
        /** Input that caused the position change. */
        input: AnalyticsCardDeckInput;
        /** One-based position before the navigation. */
        from_card: number;
        /** One-based position after the navigation. */
        to_card: number;
        /** Number of cards available in the deck. */
        card_count: number;
        /** Highest one-based card position seen during this visit. */
        furthest_card_reached: number;
      };
    }
  | {
      /** Records a call-to-action, profile, project, or content link selected in a deck. */
      eventName: "card_deck_link_click";
      /** Stable link role and destination, with the visitor's deck progress for context. */
      params: {
        /** Deck that presented the link. */
        deck: AnalyticsCardDeck;
        /** Semantic role of the selected link. */
        link: AnalyticsCardDeckLink;
        /** Stable route path or external destination category; never visible copy. */
        destination: string;
        /** One-based active card when the link was selected. */
        card: number;
        /** Highest one-based card position seen during this visit. */
        furthest_card_reached: number;
      };
    }
  | {
      /** Records a successful hand-off from a subscription form to verification. */
      eventName: "subscribe";
      /** Stable form identity; no submitted form values are sent to analytics. */
      params: {
        /** Form that completed the subscription request. */
        form_name: AnalyticsFormName;
      };
    };

const ANALYTICS_SECTIONS: readonly AnalyticsSection[] = [
  "migration_help_inline",
  "news_feed",
  "news_subscription",
  "coffee_order",
  "support_help",
  "project_brief",
  "home_hero",
  "home_journey",
  "home_work",
  "home_speaking",
  "home_skills",
  "home_services",
  "home_contact",
  "pricing_hero",
  "pricing_offering",
  "blog_featured",
  "blog_archive",
  "blog_subscription",
  "blog_article",
  "showcase_hero",
  "showcase_projects",
  "showcase_support",
  "showcase_article",
  "pricing_estimator",
  "pricing_contact",
  "pricing_faq",
  "terms_document",
  "privacy_document",
];

/** Accepts only section names that the analytics tracker is allowed to publish. */
export const isAnalyticsSection = (value: string | undefined): value is AnalyticsSection =>
  value != null && ANALYTICS_SECTIONS.includes(value as AnalyticsSection);
