import Link from "next/link";
import type { Metadata } from "next";
import Img from "@/components/Img";
import Icon from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site";
import "../styles/pages/retreats.css";

export const metadata: Metadata = pageMetadata({
  title: "Yoga Retreats — Balitrees Retreats, Bali",
  description: "A truly traditional Balinese Watukaru yoga and meditation retreat near Mount Batukaru: twice-daily yoga, village culture activities, meals, accommodation and spa.",
  path: "/retreats/",
  og: "img-20220522-wa0049",
});

// Same tag format (length · start day) and same action on every card.
const RETREATS = [
  { href: "#program", img: "653x490-10-2", alt: "Two guests stretching in the open-air garden shala", tag: "3+ nights · Any day", title: "Watukaru Yoga Retreat", text: "Twice-daily yoga, village culture, three meals a day and a massage." },
  { href: "/teacher-training/", img: "img-20220928-wa0044", alt: "Guests practising yoga together on the beach", tag: "6 nights · Sundays", title: "Yoga Teacher Training", text: "Watukaru-style teacher training with culture, meals and a certificate." },
  { href: "/taichi-qigong/", img: "maxresdefault-5", alt: "Guests holding Tai Chi stances in the bamboo shala", tag: "3 nights · Sundays", title: "Tai Chi & Yoga Retreat", text: "Yoga, Tai Chi and Qigong with village culture every day." },
];

const INCLUDED = [
  "3 nights accommodation",
  "Twice-daily Watukaru yoga",
  "One beach yoga session",
  "Morning village culture",
  "Afternoon village excursion",
  "30-minute Balinese massage",
  "Three meals daily, veg or vegan",
  "Tea, coffee, water & Wi-Fi",
];

const NOT_INCLUDED = ["Additional requested activities", "Additional meals and drinks", "Airfare", "Arrival visa", "Insurance", "Personal expenses"];

// Same package names as the Teacher Training form (which offers the first four).
const PACKAGES = [
  "Shared twin room · standard",
  "Shared twin room · superior",
  "Private room · standard",
  "Private room · superior",
  "Twin room for 2 · standard",
  "Twin room for 2 · superior",
];

const FACILITIES = ["Yoga shala", "Meditation garden", "Spa", "Air-conditioned rooms", "Free Wi-Fi", "Free bicycle", "Laundry", "Tour assistance"];

const ARRIVAL = [["14:00", "Arrival"], ["16:00", "Afternoon yoga & meditation"], ["18:00", "Afternoon activity"], ["19:00", "Dinner"]];
const RETREAT_DAYS = [["08:00", "Morning yoga & meditation"], ["09:30", "Breakfast"], ["11:00", "Village culture activity"], ["13:00", "Lunch"], ["16:00", "Afternoon yoga & meditation"], ["18:00", "Afternoon activity"], ["19:00", "Dinner"]];
const DEPARTURE = [["08:00", "Morning yoga & meditation"], ["09:30", "Breakfast"], ["11:00", "Village culture activity"], ["13:00", "Lunch and departure"]];

const WEEK = [
  ["Sunday", "Balinese music or language class", "Extra meditation"],
  ["Monday", "Making offerings or waterfall visit", "Trekking / village walk"],
  ["Tuesday", "Ceremonial dance or coconut oil-making", "Rice farm walk"],
  ["Wednesday", "Beach yoga & relaxation (leaves 8:30 am)", "Extra meditation"],
  ["Thursday", "Waterfall visit or Balinese music", "Trekking / village walk"],
  ["Friday", "Coconut oil-making or cooking class", "Extra meditation"],
  ["Saturday", "Beach yoga & relaxation (leaves 8:30 am)", "Village trash hero"],
];

function Timeline({ items }: { items: string[][] }) {
  return (
    <ol className="timeline">
      {items.map(([t, label]) => <li key={t + label}><time>{t}</time>{label}</li>)}
    </ol>
  );
}

export default function RetreatsPage() {
  return (
    <>
      <section className="section retreats-head leaves" aria-labelledby="retreats-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <div>
              <h1 id="retreats-title">Yoga Retreats <span className="accent">in Bali</span></h1>
            </div>
            <div>
              <div className="btn-row">
                <a className="btn" href="#enquiry">Enquire Now <Icon name="arrow" /></a>
              </div>
            </div>
          </div>
          <div className="cards">
            {RETREATS.map((r, i) => (
              <Link className="card reveal" data-delay={String(i)} href={r.href} key={r.href}>
                <div className="card__media"><Img name={r.img} alt={r.alt} eager={i === 0} /></div>
                <div className="card__body">
                  <span className="tag">{r.tag}</span>
                  <h2 style={{ fontSize: "var(--fs-h4)" }}>{r.title}</h2>
                  <p>{r.text}</p>
                  <span className="link-arrow">View Program <Icon name="arrow" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="intro-title">
        <div className="container">
          <div className="split split--wide-media">
            <div className="mosaic reveal">
              <div><Img name="img-20220522-wa0049" alt="Guests dancing together in the open-air yoga shala" /></div>
              <div><Img name="img-20220927-wa0027-1" alt="Guests in traditional Balinese dress in the village" /></div>
              <div><Img name="653x490-6-2" alt="A guest placing offerings at a village shrine" /></div>
            </div>
            <div className="reveal" data-delay="1">
              <h2 id="intro-title">Live With a Balinese <span className="accent">Village Family</span></h2>
              <p className="lead" style={{ marginTop: "var(--s-3)" }}>Breathing, relaxation and meditation, while joining the daily cultural life of Sesandan village.</p>
              <ul className="retreats-facts">
                <li><small>Skill level</small><span>Beginner, intermediate</span></li>
                <li><small>Yoga styles</small><span>Balinese Watukaru, hatha, vinyasa, ashtanga, yin</span></li>
                <li><small>Every day</small><span>Morning & afternoon yoga and village activities</span></li>
                <li><small>Meals</small><span>3 vegetarian / vegan / regular meals daily</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="included-title">
        <div className="container">
          <div className="section-head section-head--left reveal">
            <h2 id="included-title">What’s Included</h2>
          </div>
          <div className="retreats-incl">
            <div className="panel reveal">
              <h3>Included</h3>
              <ul className="checks checks--2">
                {INCLUDED.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
            <div className="panel panel--cream reveal" data-delay="1">
              <h3>Not Included</h3>
              <ul className="checks checks--x">
                {NOT_INCLUDED.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="accommodation-title">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <h2 id="accommodation-title">Accommodation &amp; Packages</h2>
              <p style={{ marginTop: "var(--s-3)" }}>Choose a <strong>superior room</strong> by the lobby and dining area, or a <strong>standard room</strong> a 3–5 minute walk away, in village guesthouses among the rice paddies. All have a garden terrace, air-conditioning and Balinese bedding.</p>
              <p>Six packages: shared or private, standard or superior. Pick yours in the enquiry form.</p>
              <h3 className="retreats-facilities__title" id="facilities-title">On-Site Facilities</h3>
              <ul className="chips" aria-labelledby="facilities-title">
                {FACILITIES.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div className="btn-row">
                <Link className="btn btn--ghost" href="/rooms/">See Our Rooms <Icon name="arrow" /></Link>
              </div>
            </div>
            <div className="mosaic reveal" data-delay="1">
              <div><Img name="204480342" alt="A bedroom with twin beds and mosquito nets" /></div>
              <div><Img name="204487982" alt="Balinese-style bedding and pillows" /></div>
              <div><Img name="653x490-15" alt="The open dining pavilion" /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="program" aria-labelledby="program-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <h2 id="program-title">Daily Schedule</h2>
            <p>Take what you need from the program. We can plan breaks and book excursions for you.</p>
          </div>
          <div className="retreats-days">
            <div className="retreats-days__stack">
              <div className="panel reveal">
                <h3><span aria-hidden="true">1</span>Arrival Day</h3>
                <Timeline items={ARRIVAL} />
              </div>
              <div className="panel reveal" data-delay="1">
                <h3><span aria-hidden="true"><Icon name="check" /></span>Departure Day</h3>
                <Timeline items={DEPARTURE} />
              </div>
            </div>
            <div className="panel retreats-days__main reveal" data-delay="1">
              <h3><span aria-hidden="true">2+</span>Retreat Days</h3>
              <Timeline items={RETREAT_DAYS} />
              <p className="retreats-note"><Icon name="info" />Times may change with the weather, host availability and guests present.</p>
            </div>
          </div>
          <div className="panel retreats-weekpanel reveal">
            <h3>Village Activities by Day</h3>
            <ul className="retreats-week">
              {WEEK.map(([d, am, pm]) => (
                <li key={d}>
                  <strong>{d}</strong>
                  <span><time>11:00</time>{am}</span>
                  <span><time>18:00</time>{pm}</span>
                </li>
              ))}
            </ul>
            <p className="retreats-extras"><strong>On request:</strong> shaman blessing, Hindu purification, sound healing, island tours, extra massage.</p>
          </div>
        </div>
      </section>

      <section className="section section--alt leaves" id="enquiry" aria-labelledby="enquiry-title">
        <div className="container">
          <div className="retreats-enquiry">
            <div className="reveal">
              <h2 id="enquiry-title">Enquiry &amp; Booking</h2>
              <p style={{ marginTop: "var(--s-3)" }}>Tell us your dates and package and we’ll confirm availability and prices.</p>
              <ul className="icon-list icon-list--compact">
                <li><Icon name="calendar" /><div><strong>Arrive any day</strong><span>Stay as long as you like</span></div></li>
                <li><Icon name="shield" /><div><strong>30% deposit secures your stay</strong><span>Non-refundable; the rest is paid on arrival</span></div></li>
                <li><Icon name="heart" /><div><strong>Respect local life</strong><span>Ritual is part of everyday village life</span></div></li>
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
            <form className="form reveal" data-delay="1" data-enquiry="" data-subject="Yoga Retreat enquiry" data-endpoint="" noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="r-first">First name <span className="req" aria-hidden="true">*</span></label>
                  <input id="r-first" name="First name" autoComplete="given-name" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="r-last">Last name <span className="req" aria-hidden="true">*</span></label>
                  <input id="r-last" name="Last name" autoComplete="family-name" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="r-email">Email <span className="req" aria-hidden="true">*</span></label>
                  <input id="r-email" name="Email" type="email" autoComplete="email" inputMode="email" spellCheck="false" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="r-phone">Phone <span className="req" aria-hidden="true">*</span></label>
                  <input id="r-phone" name="Phone" type="tel" autoComplete="tel" inputMode="tel" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="r-arrive">Arrival date <span className="req" aria-hidden="true">*</span></label>
                  <input id="r-arrive" name="Arrival date" type="date" data-min-today="" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="r-depart">Departure date <span className="req" aria-hidden="true">*</span></label>
                  <input id="r-depart" name="Departure date" type="date" data-min-today="" required />
                  <span className="field__error" aria-live="polite" />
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
                  <label htmlFor="r-msg">Message</label>
                  <textarea id="r-msg" name="Message" />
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
