import type { Metadata } from "next";
import Img from "@/components/Img";
import Icon from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site";
import "../styles/pages/detail.css";

export const metadata: Metadata = pageMetadata({
  title: "6 Nights Yoga Teacher Training — Balitrees Retreats",
  description: "A 7-day program combining yoga, meditation and culture retreats with Balinese Watukaru yoga style teacher training and a Balinese Yoga Training Certificate.",
  path: "/teacher-training/",
  og: "img-20220928-wa0044",
});

const MAIN = { name: "204482532", alt: "Guests in a seated stretch with the yoga teacher in the shala" };

const THUMBS = [
  { name: "653x490-2-2", alt: "A teacher assisting a guest with a backbend" },
  { name: "204482508", alt: "Guests in downward dog facing the garden" },
  { name: "653x490-5-1", alt: "Guests in a seated twist on the yoga deck" },
  { name: "653x490-17", alt: "Guests learning Balinese music" },
  { name: "653x490-16", alt: "Guests working the rice fields with a farmer" },
];

const INCLUDED = [
  "6 nights accommodation",
  "Twice-daily yoga & meditation",
  "One beach yoga session",
  "Daily village culture",
  "Balinese massage",
  "Three meals daily, veg or vegan",
  "Waterfall purification ritual",
  "Tea, coffee, water & Wi-Fi",
];

// Same names as the first four Retreats packages.
const PACKAGES = [
  "Shared twin room · standard",
  "Shared twin room · superior",
  "Private room · standard",
  "Private room · superior",
];

const DAY_1 = [
  ["13:00", "Arrival and lunch"],
  ["16:00", "Watukaru yoga & meditation (to 17:30)"],
  ["18:00", "Afternoon activity"],
  ["19:00", "Dinner"],
];
const DAYS_2_6 = [
  ["08:00", "Morning yoga with all retreat guests"],
  ["09:30", "Breakfast"],
  ["11:00", "Village culture activity"],
  ["13:00", "Lunch"],
  ["16:00", "Watukaru yoga & meditation (to 17:30)"],
  ["18:00", "Afternoon activity"],
  ["19:00", "Dinner"],
];
const DAY_7 = [
  ["08:00", "Morning yoga with all retreat guests"],
  ["09:30", "Breakfast"],
  ["11:00", "Village culture activity"],
  ["13:00", "Lunch"],
  ["14:00", "Departure"],
];

const WEEK = [
  { day: "Sunday", am: "Balinese music or language class", pm: "Extra meditation" },
  { day: "Monday", am: "Making offerings or waterfall visit", pm: "Trekking / village walk" },
  { day: "Tuesday", am: "Ceremonial dance or coconut oil-making", pm: "Rice farm walk" },
  { day: "Wednesday", am: "Beach yoga & relaxation (leaves 8:30 am)", pm: "Extra meditation" },
  { day: "Thursday", am: "Waterfall visit or Balinese music", pm: "Trekking / village walk" },
  { day: "Friday", am: "Coconut oil-making or cooking class", pm: "Extra meditation" },
  { day: "Saturday", am: "Beach yoga & relaxation (leaves 8:30 am)", pm: "Village trash hero" },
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

export default function TeacherTrainingPage() {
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
              <h1 id="detail-title">6 Nights Yoga <span className="accent">Teacher Training</span></h1>
              <p className="detail-hero__summary">Seven days of yoga, meditation and Balinese culture, combined with Watukaru-style yoga teacher training.</p>
              <ul className="meta-list">
                <li><Icon name="calendar" />7&nbsp;days&nbsp;/&nbsp;6&nbsp;nights, starting every Sunday</li>
                <li><Icon name="pin" />Sesandan village, Tabanan, Bali</li>
                <li><Icon name="users" />Beginner &amp; intermediate levels</li>
                <li><Icon name="star" />Balinese Yoga Training Certificate</li>
              </ul>
              <div className="btn-row">
                <a className="btn" href="#enquiry">Enquire Now <Icon name="arrow" /></a>
                <a className="btn btn--ghost" href="#schedule">Daily Schedule</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ytt-title">
        <div className="container">
          <div className="split split--wide-media">
            <div className="mosaic reveal">
              <div><Img name="653x490-7-2" alt="A Balinese teacher giving a lesson at the whiteboard" /></div>
              <div><Img name="204482572" alt="A morning yoga class in the bamboo shala" /></div>
              <div><Img name="653x490-4-1" alt="Guests in downward dog in the thatched shala" /></div>
            </div>
            <div className="detail-copy reveal" data-delay="1">
              <h2 id="ytt-title">Learn the Wisdom of <span className="accent">Ancient Balinese Yoga</span></h2>
              <p className="lead">A traditional Balinese yoga and meditation teacher training, hosted by a family in the Sesandan village community.</p>
              <p>It follows the Watukaru Yoga system of the Balinese Yoga Organisation. It is not affiliated with Yoga Alliance or similar bodies; you receive our own Balinese Yoga Training Certificate.</p>
              <ul className="checks">
                <li>Twice-daily yoga and meditation</li>
                <li>Balinese culture workshops every day</li>
                <li>Time to relax and recharge</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt leaves" aria-labelledby="incl-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <h2 id="incl-title">What&rsquo;s Included</h2>
            <p>Accommodation, meals, daily practice, culture and a massage, all in your 7&nbsp;days&nbsp;/&nbsp;6&nbsp;nights.</p>
          </div>
          <div className="detail-grid detail-grid--included">
            <div className="panel detail-grid__panel reveal">
              <h3>In Your Program</h3>
              <ul className="checks checks--2">
                {INCLUDED.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="tile reveal" data-delay="1">
              <span className="tile__icon"><Icon name="spa" /></span>
              <div>
                <h3>Spa Treatment</h3>
                <p>A complimentary Balinese deep tissue, modern or traditional massage. Extra treatments cost extra.</p>
              </div>
            </div>
            <div className="tile reveal" data-delay="2">
              <span className="tile__icon"><Icon name="star" /></span>
              <div>
                <h3>Certificate</h3>
                <p>The Balitrees Balinese Yoga Training Certificate, based on the Watukaru Yoga system.</p>
              </div>
            </div>
            <div className="tile reveal" data-delay="3">
              <span className="tile__icon"><Icon name="calendar" /></span>
              <div>
                <h3>Booking</h3>
                <p>Starts on Sundays for 7&nbsp;days&nbsp;/&nbsp;6&nbsp;nights, added to any retreat room package.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="schedule" aria-labelledby="schedule-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <h2 id="schedule-title">Daily Schedule</h2>
            <p>Morning yoga with all retreat guests, an afternoon Watukaru session, and village culture in between.</p>
          </div>
          <div className="detail-days">
            <div className="panel reveal">
              <h3><span className="detail-day__num" aria-hidden="true">1</span>Arrival Day</h3>
              <Timeline items={DAY_1} />
            </div>
            <div className="panel detail-day--main reveal" data-delay="1">
              <h3><span className="detail-day__num" aria-hidden="true">2–6</span>Training Days</h3>
              <Timeline items={DAYS_2_6} />
              <p className="detail-note">
                <Icon name="info" />
                <span>A sample schedule: times may change with the weather, host availability and guests present.</span>
              </p>
            </div>
            <div className="panel reveal">
              <h3><span className="detail-day__num" aria-hidden="true">7</span>Departure Day</h3>
              <Timeline items={DAY_7} />
            </div>
          </div>
          <details className="panel detail-week reveal">
            <summary>See Weekly Activities</summary>
            <div className="detail-week__head" aria-hidden="true"><span>Day</span><span>Morning, 11&nbsp;am</span><span>Afternoon, 6&nbsp;pm</span></div>
            <ul>
              {WEEK.map((w) => (
                <li key={w.day}>
                  <strong>{w.day}</strong>
                  <span><time>11:00</time>{w.am}</span>
                  <span><time>18:00</time>{w.pm}</span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <section className="section section--paper" id="enquiry" aria-labelledby="enquiry-title">
        <div className="container">
          <div className="detail-book">
            <div className="detail-book__info reveal">
              <h2 id="enquiry-title">Book Your <span className="accent">Training</span></h2>
              <p>Pick a room package and a Sunday start; we&rsquo;ll confirm availability and prices.</p>
              <ul className="icon-list icon-list--compact">
                <li><Icon name="calendar" /><div><strong>Starts every Sunday</strong><span>7&nbsp;days&nbsp;/&nbsp;6&nbsp;nights</span></div></li>
                <li><Icon name="bed" /><div><strong>Four room packages</strong><span>Shared twin or private room, standard or superior</span></div></li>
                <li><Icon name="clock" /><div><strong>Arrive 13:00 on day 1</strong><span>Depart 14:00 on day 7</span></div></li>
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
            <form className="form reveal" data-delay="1" data-enquiry="" data-subject="6 Nights Yoga Teacher Training enquiry" data-endpoint="" noValidate>
              <h3>Enquiry Form</h3>
              <p>Fields marked * are required.</p>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="t-first">First name <span className="req" aria-hidden="true">*</span></label>
                  <input id="t-first" name="First name" autoComplete="given-name" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="t-last">Last name <span className="req" aria-hidden="true">*</span></label>
                  <input id="t-last" name="Last name" autoComplete="family-name" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="t-email">Email <span className="req" aria-hidden="true">*</span></label>
                  <input id="t-email" name="Email" type="email" autoComplete="email" inputMode="email" spellCheck="false" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="t-phone">Phone <span className="req" aria-hidden="true">*</span></label>
                  <input id="t-phone" name="Phone" type="tel" autoComplete="tel" inputMode="tel" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="t-arrive">Arrival Date (a Sunday) <span className="req" aria-hidden="true">*</span></label>
                  <input id="t-arrive" name="Arrival date" type="date" data-weekday="0" data-min-today="" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="t-people">Number of people</label>
                  <select id="t-people" name="Number of people">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5+</option>
                  </select>
                </div>
                <fieldset className="field field--full">
                  <legend>Select your package</legend>
                  <div className="options">
                    {PACKAGES.map((p, i) => (
                      <label className="option" key={p}>
                        <input type="radio" name="Package" value={p} defaultChecked={i === 0} />
                        {p}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="field field--full">
                  <label htmlFor="t-msg">Message</label>
                  <textarea id="t-msg" name="Message" />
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
