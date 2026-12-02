import Image from 'next/image';
import { Accordion } from '@/components/ui/accordion/accordion';
import { LinkButton } from '@/components/ui/button/button';
import { AppLink } from '@/components/ui/link/app-link';
import styles from './page.module.css';

const locations = [
  {
    country: 'Netherlands',
    src: '/landing/location-netherlands.png',
    width: 188,
  },
  { country: 'Poland', src: '/landing/location-poland.png', width: 162 },
  { country: 'Germany', src: '/landing/location-germany.png', width: 185 },
  { country: 'United States', src: '/landing/location-us.png', width: 179 },
  { country: 'Japan', src: '/landing/location-japan.png', width: 164 },
  { country: 'France', src: '/landing/location-france.png', width: 153 },
] as const;

const highlightLocations = [
  locations[2],
  locations[3],
  locations[4],
  locations[5],
  locations[0],
  locations[1],
] as const;

const securityFeatures = [
  {
    title: 'Wi‑Fi Auto Protect',
    text: 'Turns on by itself on networks you don’t trust.',
    status: 'Auto‑on',
    icon: '/landing/security-wifi.svg',
  },
  {
    title: 'Wi‑Fi Security',
    text: 'See every device on your network.',
    status: '3 devices found',
    icon: '/landing/security-network.svg',
  },
  {
    title: 'Identity Guard',
    text: 'Find out if your email leaked.',
    status: 'No leaks found',
    icon: '/landing/security-identity.svg',
  },
  {
    title: 'Link Safety',
    text: 'Check a link before you open it.',
    status: 'Link is safe',
    icon: '/landing/security-link.svg',
  },
] as const;

const plans = [
  {
    name: 'Weekly',
    badge: 'Most popular',
    price: '$9.99',
    period: '/ week',
    note: '3‑day free trial',
    action: 'Try free for 3 days',
    featured: true,
  },
  {
    name: 'Monthly',
    badge: 'Best value',
    price: '$19.99',
    period: '/ month',
    note: 'Save 50% vs. weekly',
    action: 'Choose monthly',
    featured: false,
  },
] as const;

const faqItems = [
  {
    id: 'email',
    title: 'Do I need an email to sign up?',
    content:
      'No. HushVPN creates a private 16‑digit Hush Key for your account. Service emails connected to a web payment are not marketing mail.',
  },
  {
    id: 'lost-key',
    title: 'What if I lose my Hush Key?',
    content:
      'Keep a secure copy of your key. It is the only way to restore access without sharing personal details with us.',
  },
  {
    id: 'other-phones',
    title: 'How do I use HushVPN on my other phones?',
    content:
      'Open Devices in your account and add a phone with a secure link or QR code. One subscription supports up to five phones.',
  },
  {
    id: 'legal',
    title: 'Is using a VPN legal?',
    content:
      'VPNs are legal in most countries. You remain responsible for following the laws that apply where you live or travel.',
  },
  {
    id: 'cancel',
    title: 'How do I cancel?',
    content:
      'Cancel from your HushVPN account if you subscribed on the web, or from the store where you started the subscription.',
  },
] as const;

function StorePills() {
  return (
    <div className={styles.storePills} aria-label="Download HushVPN">
      <AppLink href="#download" className={styles.storePill}>
        <Image
          src="/landing/apple-icon.png"
          alt=""
          width={18}
          height={18}
          loading="eager"
        />
        <span>App Store</span>
      </AppLink>
      <AppLink href="#download" className={styles.storePill}>
        <Image
          src="/landing/google-play.png"
          alt=""
          width={18}
          height={20}
          loading="eager"
        />
        <span>Google Play</span>
      </AppLink>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className={styles.hero} id="overview">
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>
            <span /> Your freedom on the internet
          </p>
          <h1>Private. By design.</h1>
          <p className={styles.lead}>
            Stream, browse and travel without borders.
            <br />
            No email, no password, no logs — just one key.
          </p>
          <div className={styles.actions}>
            <LinkButton size="lg" href="/subscribe">
              Try free for 3 days
            </LinkButton>
            <LinkButton variant="secondary" size="lg" href="/sign-in">
              Sign in
            </LinkButton>
          </div>
          <p className={styles.trust}>
            <span>★ 4.8 on the App Store</span>
            <i />
            <span>No logs, ever</span>
            <i />
            <span>Cancel anytime</span>
          </p>
        </div>
        <div className={styles.heroVisual} aria-hidden="true">
          <div className={styles.halo} />
          <Image
            className={styles.globe}
            src="/landing/globe.png"
            alt=""
            width={2172}
            height={724}
            priority
          />
          <Image
            className={`${styles.phone} ${styles.phoneLeft}`}
            src="/landing/phone-locations.png"
            alt=""
            width={326}
            height={337}
            priority
          />
          <Image
            className={`${styles.phone} ${styles.phoneCenter}`}
            src="/landing/phone-home.png"
            alt=""
            width={368}
            height={426}
            priority
          />
          <Image
            className={`${styles.phone} ${styles.phoneRight}`}
            src="/landing/phone-security.png"
            alt=""
            width={326}
            height={337}
            priority
          />
          <div className={styles.locations}>
            {locations.map((location, index) => (
              <Image
                className={styles.location}
                data-location={index}
                key={location.country}
                src={location.src}
                alt=""
                width={location.width}
                height={50}
                loading="eager"
              />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.statement} id="hush-key">
        <p>
          <strong>No email. No password. No logs. </strong>Your entire account
          is a single 16‑digit key — and that’s all we’ll ever know about you.
        </p>
      </section>

      <section
        className={`${styles.panelSection} ${styles.highlights}`}
        id="features"
      >
        <h2>
          Everything a VPN should be.
          <br />
          Nothing it shouldn’t.
        </h2>
        <div className={styles.highlightsGrid}>
          <article className={`${styles.featureCard} ${styles.locationsCard}`}>
            <h3>60+ locations</h3>
            <p>
              The fastest server is picked for you — or choose any country
              yourself.
            </p>
            <div className={styles.flagStack}>
              {highlightLocations.map((item) => (
                <Image
                  key={item.country}
                  src={item.src}
                  alt=""
                  width={48}
                  height={48}
                  loading="eager"
                />
              ))}
              <span className={styles.moreDesktop}>+56</span>
              <span className={styles.moreMobile}>+54</span>
            </div>
          </article>
          <article className={`${styles.featureCard} ${styles.devicesCard}`}>
            <h3>Up to 5 devices</h3>
            <p className={styles.devicesDesktopCopy}>
              iPhone and Android — up to 5 of your phones on one subscription.
              Add a new one with a QR code.
            </p>
            <p className={styles.devicesMobileCopy}>
              All your phones — iPhone and Android — on one subscription.
            </p>
            <Image
              className={styles.devicesDesktop}
              src="/landing/devices-desktop.png"
              alt=""
              width={357}
              height={318}
              loading="eager"
            />
            <Image
              className={styles.devicesMobile}
              src="/landing/devices-phone.png"
              alt="HushVPN devices screen"
              width={237}
              height={275}
              loading="eager"
            />
          </article>
          <div className={styles.miniGrid}>
            <article className={`${styles.miniCard} ${styles.oneTapCard}`}>
              <Image
                className={styles.miniIcon}
                src="/landing/highlight-one-tap.svg"
                alt=""
                width={72}
                height={72}
                loading="eager"
                unoptimized
              />
              <h3>
                <em>One tap</em>
                <br />
                to go private
              </h3>
              <p className={styles.desktopCopy}>
                Stream, game, work — protected in a second.
              </p>
            </article>
            <article className={`${styles.miniCard} ${styles.killSwitchCard}`}>
              <Image
                className={styles.miniIcon}
                src="/landing/highlight-kill-switch.svg"
                alt=""
                width={48}
                height={48}
                loading="eager"
                unoptimized
              />
              <h3>Kill switch</h3>
              <p>Traffic stops if the connection drops.</p>
            </article>
            <article className={`${styles.miniCard} ${styles.noEmailCard}`}>
              <Image
                className={styles.miniIcon}
                src="/landing/highlight-no-email.svg"
                alt=""
                width={48}
                height={48}
                loading="eager"
                unoptimized
              />
              <h3>No email</h3>
              <p>One 16‑digit Hush Key — that’s it.</p>
            </article>
            <article className={`${styles.miniCard} ${styles.smoothCard}`}>
              <Image
                className={`${styles.miniIcon} ${styles.smoothDesktopIcon}`}
                src="/landing/highlight-smooth-desktop.svg"
                alt=""
                width={72}
                height={72}
                loading="eager"
                unoptimized
              />
              <Image
                className={`${styles.miniIcon} ${styles.smoothMobileIcon}`}
                src="/landing/highlight-smooth.svg"
                alt=""
                width={36}
                height={36}
                loading="eager"
                unoptimized
              />
              <h3>
                <span className={styles.desktopCopy}>Smooth &amp; fast</span>
                <span className={styles.mobileCopy}>Smooth</span>
              </h3>
              <p>
                <span className={styles.desktopCopy}>
                  60+ locations, smart routing, no buffering.
                </span>
                <span className={styles.mobileCopy}>
                  &amp; fast, no buffering
                </span>
              </p>
            </article>
          </div>
          <article className={styles.noLogsCard}>
            <Image
              src="/landing/no-logs.png"
              alt=""
              fill
              sizes="(max-width: 768px) 335px, 352px"
              loading="eager"
            />
            <div>
              <h3>0 logs. Ever.</h3>
              <p>
                No email, no usernames. What you do online is never tracked or
                stored.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.hushKeySection}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Hush Key</p>
          <h2>
            Your account is a key.
            <br />
            Not your name.
          </h2>
          <p>
            One private key, created on your phone. Add your other phones by
            link or QR — no sign-up, ever.
          </p>
        </div>
        <div
          className={styles.keyVisual}
          role="img"
          aria-label="One Hush Key connects up to five phones"
        >
          <Image
            className={styles.hushDesktopVisual}
            src="/landing/hush-key-desktop.png"
            alt=""
            width={908}
            height={383}
            loading="eager"
          />
          <Image
            className={styles.hushMobileKey}
            src="/landing/hush-key-mobile.png"
            alt=""
            width={375}
            height={128}
            loading="eager"
          />
          <Image
            className={styles.hushMobileDevices}
            src="/landing/hush-devices-mobile.png"
            alt=""
            width={335}
            height={372}
            loading="eager"
          />
        </div>
        <p className={styles.keyCaption}>
          One key for all your phones · Up to 5
        </p>
      </section>

      <section className={`${styles.panelSection} ${styles.howSection}`}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Quick start</p>
          <h2>Ready, set, connect.</h2>
          <p>
            <span className={styles.desktopCopy}>
              Three steps to a freer internet. No forms, no sign‑up — we handle
              the complicated stuff.
            </span>
            <span className={styles.mobileCopy}>
              Three steps to a freer internet. No forms, no sign‑up.
            </span>
          </p>
        </div>
        <div className={styles.steps}>
          <article>
            <div className={styles.stepCopy}>
              <b>01</b>
              <h3>Start your free trial</h3>
              <p>Try every feature free for 3 days. Cancel anytime.</p>
            </div>
            <div className={styles.stepVisual}>
              <Image
                className={styles.stepDesktop}
                src="/landing/step-1-desktop.png"
                alt="Weekly plan preview"
                width={328}
                height={226}
                loading="eager"
              />
              <Image
                className={styles.stepMobile}
                src="/landing/step-1-mobile.png"
                alt=""
                width={311}
                height={190}
                loading="eager"
              />
            </div>
          </article>
          <article>
            <div className={styles.stepCopy}>
              <b>02</b>
              <h3>Get your Hush Key</h3>
              <p>
                The app creates a private 16‑digit key right on your phone. No
                email, no password.
              </p>
            </div>
            <div className={styles.stepVisual}>
              <Image
                className={styles.stepDesktop}
                src="/landing/step-2-desktop.png"
                alt="Hush Key preview"
                width={328}
                height={226}
                loading="eager"
              />
              <Image
                className={styles.stepMobile}
                src="/landing/step-2-mobile.png"
                alt=""
                width={311}
                height={190}
                loading="eager"
              />
            </div>
          </article>
          <article>
            <div className={styles.stepCopy}>
              <b>03</b>
              <h3>Connect in one tap</h3>
              <p>
                Pick a country or let us choose the fastest one. You’re online.
              </p>
            </div>
            <div className={styles.stepVisual}>
              <Image
                className={styles.stepDesktop}
                src="/landing/step-3-desktop.png"
                alt="Connected to Germany preview"
                width={328}
                height={226}
                loading="eager"
              />
              <Image
                className={styles.stepMobile}
                src="/landing/step-3-mobile.png"
                alt=""
                width={311}
                height={190}
                loading="eager"
              />
            </div>
          </article>
        </div>
        <p className={styles.supportLine}>
          Need a hand? Our support team is here 24/7 for every step.
        </p>
      </section>

      <section className={styles.securitySection} id="security">
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Security Center</p>
          <h2>More than a VPN.</h2>
          <p>Four quiet layers of protection, built right in.</p>
        </div>
        <div className={styles.securityGrid}>
          {securityFeatures.map((feature) => (
            <article key={feature.title}>
              <span className={styles.securityIcon}>
                <Image
                  src={feature.icon}
                  alt=""
                  width={28}
                  height={28}
                  loading="eager"
                  unoptimized
                />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <small>
                <i />
                {feature.status}
              </small>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.photoBand}>
        <Image
          src="/landing/photo-band.png"
          alt="A quiet evening by the sea"
          fill
          sizes="(max-width: 768px) 335px, 1300px"
          loading="eager"
        />
        <div />
        <h2>
          Wherever you are.
          <br />
          Stay private.
        </h2>
      </section>

      <section className={styles.glanceSection}>
        <div className={styles.sectionHeader}>
          <h2>HushVPN at a glance.</h2>
          <p>
            A quick look at privacy, coverage, support, and our App Store
            rating.
          </p>
        </div>
        <div className={styles.stats}>
          <div>
            <strong>
              4.8 <span>★</span>
            </strong>
            <p>App Store rating</p>
          </div>
          <div>
            <strong>0</strong>
            <p>Activity logs</p>
          </div>
          <div>
            <strong>60+</strong>
            <p>Server locations</p>
          </div>
          <div>
            <strong>24/7</strong>
            <p>Human support</p>
          </div>
        </div>
      </section>

      <section
        className={`${styles.panelSection} ${styles.pricingSection}`}
        id="pricing"
      >
        <div className={styles.sectionHeader}>
          <h2>Simple pricing.</h2>
          <p>Start free for 3 days. Cancel anytime.</p>
        </div>
        <div className={styles.plans}>
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={plan.featured ? styles.featuredPlan : undefined}
            >
              <header>
                <h3>{plan.name}</h3>
                <span>{plan.badge}</span>
              </header>
              <div className={styles.price}>
                <strong>{plan.price}</strong>
                <span>{plan.period}</span>
              </div>
              <p>{plan.note}</p>
              <ul>
                <li>60+ locations</li>
                <li>Up to 5 phones</li>
                <li>Kill switch</li>
                <li>Wi‑Fi, identity &amp; link protection</li>
              </ul>
              <LinkButton
                href="/subscribe"
                variant={plan.featured ? 'primary' : 'secondary'}
              >
                {plan.action}
              </LinkButton>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.faqSection}>
        <h2>Questions? Answers.</h2>
        <div className={styles.faqList}>
          <Accordion items={faqItems} />
        </div>
        <AppLink href="/help" className={styles.helpLink}>
          Visit Help Center ›
        </AppLink>
      </section>

      <section className={styles.finalCta} id="download">
        <div className={styles.ctaPanel}>
          <Image
            src="/landing/cta-photo.png"
            alt="HushVPN for a quiet life online"
            fill
            sizes="(max-width: 768px) 335px, 1300px"
            loading="eager"
          />
          <div className={styles.ctaShade} />
          <div className={styles.ctaContent}>
            <h2>Go quiet online.</h2>
            <p>
              Try HushVPN free for 3 days.
              <br />
              No email, no password — just your key.
            </p>
            <LinkButton href="/subscribe" size="lg">
              Try free for 3 days
            </LinkButton>
            <StorePills />
          </div>
        </div>
      </section>
    </>
  );
}
