export type HelpArticle = {
  slug: string;
  title: string;
  excerpt: string;
  content: readonly { title: string; paragraphs: readonly string[] }[];
};

export type HelpCategory = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  articleCount: number;
  articles: readonly HelpArticle[];
};

const article = (
  slug: string,
  title: string,
  excerpt: string,
  first: string,
): HelpArticle => ({
  slug,
  title,
  excerpt,
  content: [
    { title: 'What to do', paragraphs: [first] },
    {
      title: 'Still need help?',
      paragraphs: [
        'If these steps do not solve the issue, send our support team a request. Include your device type and app version, but never include your full Hush Key.',
      ],
    },
  ],
});

export const helpCategories: readonly HelpCategory[] = [
  {
    slug: 'getting-started',
    title: 'Getting started',
    description:
      'Install HushVPN on iPhone or Android, create your Hush Key and connect to your first server.',
    icon: 'rocket',
    articleCount: 8,
    articles: [
      article(
        'install-hushvpn',
        'How do I install HushVPN?',
        'Download the app and get set up in a few minutes.',
        'Download HushVPN from the App Store or Google Play, open it and follow the onboarding steps.',
      ),
      article(
        'first-connection',
        'Connect for the first time',
        'Choose a location and start a secure connection.',
        'Open HushVPN, choose the recommended server and tap Connect. Accept the VPN permission when your device asks.',
      ),
      article(
        'create-hush-key',
        'How is my Hush Key created?',
        'Your private key is generated on your device.',
        'Your Hush Key is generated when you create an account. Save it before leaving the setup flow.',
      ),
    ],
  },
  {
    slug: 'connection-speed',
    title: 'Connection & speed',
    description:
      'Fix drops and slow speeds, pick the right server and get past restrictive Wi-Fi networks.',
    icon: 'wifi',
    articleCount: 12,
    articles: [
      article(
        'slow-connection',
        'Why is my connection slow?',
        'Try a closer server and rule out local network issues.',
        'Disconnect, select a nearby server and reconnect. If speed is still low, compare Wi-Fi and mobile data.',
      ),
      article(
        'connection-drops',
        'My connection keeps dropping',
        'Restore a stable VPN session.',
        'Switch networks, restart the app and reconnect. Make sure battery-saving settings are not stopping HushVPN in the background.',
      ),
      article(
        'choose-server',
        'How do I choose a server?',
        'Pick the best location for speed or access.',
        'For the best speed, use the recommended location or a server geographically close to you.',
      ),
    ],
  },
  {
    slug: 'hush-key-devices',
    title: 'Hush Key & devices',
    description:
      'Find, save and restore your Hush Key, and use it on up to 5 of your phones.',
    icon: 'key',
    articleCount: 9,
    articles: [
      article(
        'what-is-hush-key',
        'What is a Hush Key?',
        'Your private key replaces email and password — here’s how it works.',
        'A Hush Key is a private 16-digit credential that gives access to your account. Keep it private and never post it in a support request.',
      ),
      article(
        'find-hush-key',
        'Where can I find my Hush Key?',
        'Open Settings → My account → Hush Key to view or copy it.',
        'In the HushVPN app, open Settings, choose My account and then Hush Key. You can view or securely copy it there.',
      ),
      article(
        'lost-hush-key',
        'What if I lose my Hush Key?',
        'Restore access on a new phone with a saved key or an active subscription.',
        'Use the recovery page to check your password manager, another signed-in device, an active subscription or App Store purchase history.',
      ),
      article(
        'keep-key-safe',
        'How do I keep my Hush Key safe?',
        'Save it to a password manager or keep a printed copy.',
        'Store the key in a trusted password manager or in a secure offline place. Do not send it by email or chat.',
      ),
      article(
        'add-device',
        'How do I add another device?',
        'Use the same Hush Key on up to five phones.',
        'Install HushVPN on the new phone, choose Sign in and enter the same 16-digit Hush Key.',
      ),
    ],
  },
  {
    slug: 'subscription-billing',
    title: 'Subscription & billing',
    description:
      'Plans and prices, payment methods, renewals and restoring a purchase on a new phone.',
    icon: 'card',
    articleCount: 10,
    articles: [
      article(
        'restore-purchase',
        'How do I restore my purchase?',
        'Recover a subscription bought on your phone.',
        'Open HushVPN on a device using the same App Store or Google Play account, then choose Restore purchase.',
      ),
      article(
        'payment-methods',
        'Which payment methods are supported?',
        'Learn where your payment is managed.',
        'Web payments, App Store purchases and Google Play purchases are managed by the service where you subscribed.',
      ),
      article(
        'renewal',
        'When does my subscription renew?',
        'Check the next billing date.',
        'Your account or store subscription screen shows the next renewal date and current plan.',
      ),
    ],
  },
  {
    slug: 'cancellation-refunds',
    title: 'Cancellation & refunds',
    description:
      'Cancel your trial or subscription on the web, in the App Store or Google Play, and request a refund.',
    icon: 'refund',
    articleCount: 7,
    articles: [
      article(
        'cancel-free-trial',
        'How do I cancel my free trial?',
        'Cancel where you originally subscribed.',
        'If you subscribed on the web, cancel in your HushVPN account. Otherwise use the App Store or Google Play subscription settings.',
      ),
      article(
        'cancel-subscription',
        'How do I cancel my subscription?',
        'Stop future renewals without losing current access.',
        'Cancel from the same service used to subscribe. Access remains active until the displayed end date.',
      ),
      article(
        'request-refund',
        'How can I request a refund?',
        'Find the correct refund route for your purchase.',
        'Contact the payment provider that processed the purchase and include the transaction reference, but not your Hush Key.',
      ),
    ],
  },
  {
    slug: 'privacy-security',
    title: 'Privacy & security',
    description:
      'Our no-logs policy, how we protect your data, and how to report a bug or share feedback.',
    icon: 'shield',
    articleCount: 8,
    articles: [
      article(
        'no-logs',
        'Does HushVPN keep any logs?',
        'Understand what HushVPN does and does not retain.',
        'HushVPN is designed not to keep activity logs that reveal the sites you visit or the content of your traffic.',
      ),
      article(
        'protect-data',
        'How does HushVPN protect my data?',
        'Learn about encrypted VPN connections.',
        'HushVPN encrypts traffic between your device and the VPN server to reduce exposure on untrusted networks.',
      ),
      article(
        'report-bug',
        'How do I report a security issue?',
        'Send a responsible disclosure to support.',
        'Describe the issue and its impact without including live credentials or personal data. Our support team will route it securely.',
      ),
    ],
  },
];

export const allHelpArticles = helpCategories.flatMap((category) =>
  category.articles.map((item) => ({ ...item, category })),
);

export function getHelpCategory(slug: string) {
  return helpCategories.find((category) => category.slug === slug);
}

export function getHelpArticle(categorySlug: string, articleSlug: string) {
  const category = getHelpCategory(categorySlug);
  const item = category?.articles.find((entry) => entry.slug === articleSlug);
  return category && item ? { category, article: item } : undefined;
}
