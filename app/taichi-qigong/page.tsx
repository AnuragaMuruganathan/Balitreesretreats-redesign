import type { Metadata } from "next";
import Img from "@/components/Img";
import Icon from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site";
import "../styles/pages/detail.css";

export const metadata: Metadata = pageMetadata({
  title: "3-Night Tai Chi, Qigong & Yoga Retreat — Balitrees Retreats",
  description: "A 3-night journey of yoga, Tai Chi, Qigong and authentic Balinese cultural immersion in Sesandan village, Tabanan. Starts on Sundays.",
  path: "/taichi-qigong/",
  og: "1000108723",
});

const MAIN = { name: "1000102727", alt: "A Tai Chi class in the open hall" };

const THUMBS = [
  { name: "1000108723", alt: "Guests walking through the rice terraces" },
  { name: "653x490-4-2", alt: "Guests in Balinese dress dancing in the rice fields" },
  { name: "653x490-20", alt: "Guests swimming at the foot of a waterfall" },
  { name: "653x490-19", alt: "Guests cooking with a local host" },
  { name: "653x490-8-1", alt: "Rice terraces near Sesandan village" },
];

const DAY_1 = [
  ["14:00", "Arrival"],
  ["16:00", "Yoga or Tai Chi & Qigong"],
  ["18:00", "Afternoon activity"],
  ["19:00", "Dinner"],
];
const DAYS_2_3 = [
  ["08:00", "Morning yoga"],
  ["09:30", "Breakfast"],
  ["11:00", "Village culture activity"],
  ["13:00", "Lunch"],
  ["16:00", "Yoga or Tai Chi & Qigong"],
  ["18:00", "Afternoon activity"],
  ["19:00", "Dinner"],
];
const DAY_4 = [
  ["08:00", "Morning yoga"],
  ["09:30", "Breakfast"],
  ["11:00", "Village culture activity"],
  ["13:00", "Lunch and departure"],
];

function Timeline({ items }: { items: string[][] }) {
  return (
    <ol className="timeline">
      {items.map(([t, label]) => (
        <li key={t + label}><time>{t}</time>{label}</li>
      ))}
    </ol>
  );
}

export default function TaichiQigongPage() {
  return (
    <>
      <section className="detail-hero" aria-labelledby="detail-title">
        <div className="container">
          <div className="detail-hero__grid">
            <div className="detail-media reveal">
              <div className="detail-media__thumbs">
                {THUMBS.map((t) => (
                  <div key={t.name}>
                    <button className="detail-shot" type="button" data-lightbox={`/assets/img/${t.name}.webp`} aria-label={`View photo: ${t.alt}`}>
                      <Img name={t.name} alt={t.alt} eager sizes="96px" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="detail-media__main">
                <button className="detail-shot" type="button" data-lightbox={`/assets/img/${MAIN.name}.webp`} aria-label={`View photo: ${MAIN.alt}`}>
                  <Img name={MAIN.name} alt={MAIN.alt} eager sizes="(max-width: 960px) 100vw, 640px" />
                </button>
              </div>
            </div>
            <div className="reveal" data-delay="1">
              <h1 id="detail-title">3-Night Tai Chi &amp; <span className="accent">Yoga Retreat</span></h1>
              <p className="detail-hero__summary">Yoga, Tai Chi and Qigong with authentic Balinese village culture.</p>
              <ul className="meta-list">
                <li><Icon name="calendar" />4&nbsp;days&nbsp;/&nbsp;3&nbsp;nights, starting on Sundays</li>
                <li><Icon name="pin" />Sesandan village, Tabanan, Bali</li>
                <li><Icon name="users" />Beginner &amp; intermediate levels</li>
                <li><Icon name="sun" />Tai Chi, Qigong and daily yoga</li>
              </ul>
              <div className="btn-row">
                <a className="btn" href="#enquiry">Enquire Now <Icon name="arrow" /></a>
                <a className="btn btn--ghost" href="#schedule">Daily Schedule</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="taichi-title">
        <div className="container">
          <div className="split split--wide-media">
            <div className="mosaic reveal">
              <div><Img name="maxresdefault-5" alt="Guests holding Tai Chi stances in the bamboo shala beside the rice fields" /></div>
              <div><Img name="1000108454" alt="Seated breathing practice in the open hall" /></div>
              <div><Img name="653x490-2-1" alt="Guests in a slow standing practice in the bamboo shala" /></div>
            </div>
            <div className="detail-copy reveal" data-delay="1">
              <h2 id="taichi-title">Tai Chi &amp; <span className="accent">Qigong</span></h2>
              <p className="lead">Tai Chi is a branch of Qigong: a moving meditation and an energy practice.</p>
              <p>Slow, deliberate movement is joined with breathwork and deep focus to build internal energy for health and a calm mind.</p>
              <p>Qigong has medical, Daoist, Buddhist, martial and Confucian traditions; our sessions draw on gentle health forms and Tai Chi Qigong.</p>
              <ul className="checks">
                <li>Better balance, posture and flexibility</li>
                <li>Calmer breathing and a quieter mind</li>
                <li>Gentle on joints, open to beginners</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="schedule" aria-labelledby="schedule-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <h2 id="schedule-title">Daily Schedule</h2>
            <p>Yoga every morning, Tai Chi or yoga in the afternoon, and village culture in between.</p>
          </div>
          <div className="detail-days">
            <div className="panel reveal">
              <h3><span className="detail-day__num" aria-hidden="true">1</span>Arrival Day</h3>
              <Timeline items={DAY_1} />
            </div>
            <div className="panel detail-day--main reveal" data-delay="1">
              <h3><span className="detail-day__num" aria-hidden="true">2–3</span>Retreat Days</h3>
              <Timeline items={DAYS_2_3} />
              <p className="detail-note">
                <Icon name="info" />
                <span>A sample itinerary: times may change with the weather, host availability and guests present.</span>
              </p>
            </div>
            <div className="panel reveal">
              <h3><span className="detail-day__num" aria-hidden="true">4</span>Departure Day</h3>
              <Timeline items={DAY_4} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="enquiry" aria-labelledby="enquiry-title">
        <div className="container">
          <div className="detail-book">
            <div className="detail-book__info reveal">
              <h2 id="enquiry-title">Book Your <span className="accent">Retreat</span></h2>
              <p>Tell us your Sunday arrival and group size; we&rsquo;ll confirm availability and prices.</p>
              <ul className="icon-list icon-list--compact">
                <li><Icon name="calendar" /><div><strong>Starts on Sundays</strong><span>Sunday to Wednesday</span></div></li>
                <li><Icon name="clock" /><div><strong>Arrive 14:00 on day 1</strong><span>Lunch and departure on day 4</span></div></li>
                <li><Icon name="pin" /><div><strong>Sesandan village</strong><span>Tabanan, Bali</span></div></li>
              </ul>
              <div className="contact-cards">
                <a className="contact-card" href={WHATSAPP_URL} rel="noopener">
                  <Icon name="whatsapp" />
                  <div><strong>{PHONE_DISPLAY}</strong><small>WhatsApp</small></div>
                </a>
                <a className="contact-card" href={PHONE_TEL}>
                  <Icon name="phone" />
                  <div><strong>{PHONE_DISPLAY}</strong><small>Call Us</small></div>
                </a>
                <a className="contact-card" href={`mailto:${EMAIL}`}>
                  <Icon name="mail" />
                  <div><strong>{EMAIL}</strong><small>Email</small></div>
                </a>
              </div>
            </div>
            <form className="form reveal" data-delay="1" data-enquiry="" data-subject="3-Night Tai Chi & Yoga enquiry" data-endpoint="" noValidate>
              <h3>Enquiry Form</h3>
              <p>Fields marked * are required.</p>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="q-first">First name <span className="req" aria-hidden="true">*</span></label>
                  <input id="q-first" name="First name" autoComplete="given-name" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="q-last">Last name <span className="req" aria-hidden="true">*</span></label>
                  <input id="q-last" name="Last name" autoComplete="family-name" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="q-email">Email <span className="req" aria-hidden="true">*</span></label>
                  <input id="q-email" name="Email" type="email" autoComplete="email" inputMode="email" spellCheck="false" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="q-phone">Phone <span className="req" aria-hidden="true">*</span></label>
                  <input id="q-phone" name="Phone" type="tel" autoComplete="tel" inputMode="tel" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="q-arrive">Arrival Date (a Sunday) <span className="req" aria-hidden="true">*</span></label>
                  <input id="q-arrive" name="Arrival date" type="date" data-weekday="0" data-min-today="" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="q-people">Number of persons <span className="req" aria-hidden="true">*</span></label>
                  <input id="q-people" name="Number of persons" type="number" min="1" max="10" inputMode="numeric" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field field--full">
                  <label htmlFor="q-msg">Message</label>
                  <textarea id="q-msg" name="Message" />
                </div>
              </div>
              <div className="form__actions">
                <button className="btn" type="submit">Send Enquiry <Icon name="arrow" /></button>
                <p className="form__status" role="status" />
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
