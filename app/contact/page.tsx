import type { Metadata } from "next";
import Icon from "@/components/Icon";
import Img from "@/components/Img";
import { pageMetadata } from "@/lib/metadata";
import { ADDRESS, EMAIL, MAP_LINK, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site";
import "../styles/pages/contact.css";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Balitrees Retreats",
  description: "Contact Balitrees Retreats in Sesandan, Megati, Tabanan, Bali. WhatsApp +62 817 7043 1327 or email balitrees2@gmail.com.",
  path: "/contact/",
  og: "img-20220817-wa0004",
});

const MAP_LABEL = "Open in Google Maps (opens in a new tab)";

export default function ContactPage() {
  return (
    <>
      <section className="section leaves contact-hero" aria-labelledby="contact-title">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-intro reveal">
              <h1 id="contact-title">We’d Love to <span className="accent">Hear from You</span></h1>
              <p className="contact-intro__text">Questions about a retreat, rooms or getting here? WhatsApp is usually the quickest way to reach us.</p>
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
              <div className="media contact-intro__photo">
                <Img name="653x490-15" alt="The open-air dining area at Balitrees under a thatched roof" sizes="(max-width: 960px) 100vw, 45vw" />
              </div>
            </div>
            <form className="form reveal" data-delay="1" data-enquiry="" data-subject="Message from balitreesretreats.com" data-endpoint="" noValidate>
              <h2 className="contact-form__title">Send Us a Message</h2>
              <p>Fields marked{" "}<span className="req" aria-hidden="true">*</span>{" "}are required.</p>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="c-first">First name{" "}<span className="req" aria-hidden="true">*</span></label>
                  <input id="c-first" name="First name" autoComplete="given-name" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field">
                  <label htmlFor="c-last">Last name{" "}<span className="req" aria-hidden="true">*</span></label>
                  <input id="c-last" name="Last name" autoComplete="family-name" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field field--full">
                  <label htmlFor="c-email">Email{" "}<span className="req" aria-hidden="true">*</span></label>
                  <input id="c-email" name="Email" type="email" autoComplete="email" inputMode="email" spellCheck="false" required />
                  <span className="field__error" aria-live="polite" />
                </div>
                <div className="field field--full">
                  <label htmlFor="c-msg">Comment or message{" "}<span className="req" aria-hidden="true">*</span></label>
                  <textarea id="c-msg" name="Message" className="contact-form__msg" required />
                  <span className="field__error" aria-live="polite" />
                </div>
              </div>
              <div className="form__actions">
                <button className="btn" type="submit">Send Message <Icon name="arrow" /></button>
                <p className="form__status" role="status" />
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="location-title">
        <div className="container">
          <div className="location">
            <div className="reveal">
              <h2 id="location-title">Find Us in <span className="accent">Sesandan, Tabanan, Bali</span></h2>
              <p className="contact-location__text">
                <a href={MAP_LINK.href} target="_blank" rel="noopener" aria-label={`${ADDRESS} (opens Google Maps in a new tab)`}>{ADDRESS}</a>
              </p>
              <ul className="icon-list">
                <li><Icon name="car" /><div><strong>Tabanan City</strong><span>30&nbsp;minutes</span></div></li>
                <li><Icon name="temple" /><div><strong>Tanah Lot Temple</strong><span>45&nbsp;minutes</span></div></li>
                <li><Icon name="plane" /><div><strong>Ngurah Rai Airport (DPS)</strong><span>2&nbsp;hours</span></div></li>
              </ul>
              <div className="btn-row">
                <a className="btn btn--ghost" href={MAP_LINK.href} target="_blank" rel="noopener" aria-label={MAP_LABEL}>
                  <Icon name={MAP_LINK.icon} /> Open in Google Maps
                </a>
              </div>
            </div>
            <div className="map contact-map reveal" data-delay="1">
              <a className="contact-map__fallback" href={MAP_LINK.href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                <Icon name={MAP_LINK.icon} /> Open in Google Maps
              </a>
              <iframe src="https://maps.google.com/maps?q=balitrees&t=m&z=15&output=embed" title="Map showing Balitrees Retreats in Sesandan, Tabanan" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
