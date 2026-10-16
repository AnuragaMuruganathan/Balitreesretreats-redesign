import Link from "next/link";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site";
import Socials from "./Socials";

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link className="footer-brand" href="/" aria-label="Balitrees Retreats — home">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/img/balitrees-logo-clear.webp" width={480} height={134} alt="Balitrees" loading="lazy" />
              </Link>
              <p>A traditional Balinese Watukaru yoga retreat in Sesandan village, Tabanan — a joint effort of the local Ashram, Perguruan Seruling Dewata, and the villagers of Sesandan.</p>
              <Socials />
            </div>
            <div>
              <h2>Explore</h2>
              <ul className="footer-links">
                <li><Link href="/about/">About Us</Link></li>
                <li><Link href="/rooms/">Our Rooms</Link></li>
                <li><Link href="/yoga-watukaru/">Yoga Watukaru</Link></li>
                <li><Link href="/gallery/">Gallery</Link></li>
                <li><Link href="/contact/">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h2>Retreats</h2>
              <ul className="footer-links">
                <li><Link href="/retreats/">Yoga Retreats</Link></li>
                <li><Link href="/teacher-training/">Teacher Training</Link></li>
                <li><Link href="/taichi-qigong/">Tai Chi &amp; Yoga</Link></li>
                <li><Link href="/retreats/#enquiry">Book a Retreat</Link></li>
              </ul>
            </div>
            <div>
              <h2>Get in Touch</h2>
              <ul className="footer-contact">
                <li><svg aria-hidden="true"><use href="#i-pin" /></svg><span>{ADDRESS}</span></li>
                <li><svg aria-hidden="true"><use href="#i-phone" /></svg><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
                <li><svg aria-hidden="true"><use href="#i-whatsapp" /></svg><a href={WHATSAPP_URL} rel="noopener">WhatsApp us</a></li>
                <li><svg aria-hidden="true"><use href="#i-mail" /></svg><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} balitreesretreats.com</span>
            <span>Self-healing with ancient yoga and meditation</span>
          </div>
        </div>
      </footer>

      <a className="float-wa is-hidden" href={WHATSAPP_URL} rel="noopener" aria-label="Chat with us on WhatsApp">
        <svg aria-hidden="true"><use href="#i-whatsapp" /></svg>
      </a>
    </>
  );
}
