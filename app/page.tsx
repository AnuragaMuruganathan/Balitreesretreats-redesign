import Link from "next/link";
import type { Metadata } from "next";
import Img from "@/components/Img";
import Icon from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import ConnectBand from "@/components/ConnectBand";
import { MAP_LINK } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Balitrees Retreats — Traditional Balinese Watukaru Yoga Retreat in Tabanan, Bali",
  description: "Escape the bustle of modern-day life. Traditional Balinese Watukaru yoga, meditation and village culture retreats in Sesandan, Tabanan, Bali.",
  path: "/",
  og: "img-20220522-wa0043",
});

const FEATURES = [
  { icon: "lotus", label: "Traditional Balinese Yoga" },
  { icon: "sprout", label: "Village Experience" },
  { icon: "mountain", label: "Near Mount Batukaru" },
  { icon: "sun", label: "Nourishing Food" },
];

const RETREATS = [
  { href: "/retreats/", img: "img-20220522-wa0043", alt: "A guest practising standing yoga in the bamboo shala", title: "Yoga Retreats", text: "Twice-daily yoga, village activities, three meals a day, your room and a spa treatment." },
  { href: "/teacher-training/", img: "img-20220928-wa0044", alt: "Guests practising yoga together on the beach", title: "Yoga Teacher Training", text: "7\u00A0days of yoga, meditation and Balinese teacher training, with a certificate." },
  { href: "/taichi-qigong/", img: "1000108723", alt: "Guests walking through the rice terraces", title: "Tai Chi & Yoga Retreat", text: "4\u00A0days of yoga, Tai Chi and village culture, starting on Sundays." },
];

const VIDEOS = [
  { id: "LupfAUGdN2Q", img: "maxresdefault", label: "Sunset Yoga Bali" },
  { id: "CJewWuUjTLs", img: "maxresdefault-2", label: "The Balitrees" },
  { id: "zsQuTEyVv3k", img: "maxresdefault-3", label: "Balinese offerings" },
  { id: "TZsrGJemu8k", img: "maxresdefault-5", label: "Practice in the shala" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__media">
          <Img name="img-20220817-wa0004" alt="A guest meditating in the open shala facing the jungle" sizes="(max-width: 960px) 100vw, 80vw" eager />
        </div>
        <div className="container">
          <div className="hero__copy reveal">
            <h1 className="hero__title" id="hero-title">
              <span className="l1">Refreshing</span>
              <span className="l2">Body and Soul</span>
            </h1>
            <p className="hero__text">Traditional Balinese Watukaru yoga retreat in the heart of Sesandan village, Tabanan.</p>
            <div className="btn-row">
              <Link className="btn" href="/retreats/">Explore Our Retreats <Icon name="arrow" /></Link>
              <button className="btn btn--ghost" type="button" data-video="LupfAUGdN2Q" aria-label="Watch video: Sunset Yoga Bali">
                <span className="play-dot"><Icon name="play" /></span>Watch Video
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <ul className="feature-bar feature-bar--overlap reveal" aria-label="Highlights">
          {FEATURES.map((f) => (
            <li className="feature-bar__item" key={f.label}><Icon name={f.icon} />{f.label}</li>
          ))}
        </ul>
      </div>

      <section className="section" aria-labelledby="about-title">
        <div className="container">
          <div className="split split--wide-media">
            <div className="mosaic reveal">
              <div><Img name="img-20220522-wa0049" alt="Guests dancing together in the open-air yoga shala" /></div>
              <div><Img name="653x490-5-2" alt="Guests in rice-farmer hats in the paddy fields" /></div>
              <div><Img name="653x490-19" alt="Guests cooking with a local host" /></div>
            </div>
            <div className="reveal" data-delay="1">
              <h2 id="about-title">Balitrees Retreats</h2>
              <p className="lead" style={{ marginTop: "var(--s-3)" }}>A traditional Balinese Watukaru yoga retreat.</p>
              <p>A joint effort of the local Ashram, Perguruan Seruling Dewata and the villagers of Sesandan. We host retreats and teacher trainings in Watukaru yoga, meditation, chakra opening, Pencak Silat, Tai Chi and Balinese village culture — supporting the local community and sustainable eco-tourism.</p>
              <ul className="icon-list icon-list--compact">
                <li><Icon name="heart" /><span>Guided by love, peace, integrity, openness and kindness</span></li>
                <li><Icon name="users" /><span>Stay with a Balinese family, part of village life</span></li>
              </ul>
              <Link className="btn" href="/about/">Our Story <Icon name="arrow" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt leaves" aria-labelledby="retreats-title">
        <div className="container">
          <div className="section-head section-head--left reveal">
            <h2 id="retreats-title">Our Retreats</h2>
          </div>
          <div className="cards">
            {RETREATS.map((r, i) => (
              <Link className="card reveal" data-delay={String(i)} href={r.href} key={r.href}>
                <div className="card__media"><Img name={r.img} alt={r.alt} /></div>
                <div className="card__body">
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="videos-title">
        <div className="container">
          <div className="section-head section-head--left reveal">
            <h2 id="videos-title">Moments from Balitrees</h2>
          </div>
          <div className="videos">
            {VIDEOS.map((v, i) => (
              <button className="video-card reveal" data-delay={String(i)} type="button" data-video={v.id} aria-label={`Play video: ${v.label}`} key={v.id}>
                <Img name={v.img} />
                <span className="video-card__play"><span><Icon name="play" /></span></span>
                <span className="video-card__label">{v.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="location-title">
        <div className="container">
          <div className="location">
            <div className="reveal">
              <h2 id="location-title">Find Us in Sesandan</h2>
              <p style={{ marginTop: "var(--s-3)" }}>Sesandan Megati, Selemadeg Timur, Tabanan — surrounded by rice fields, close to Mount Batukaru. Transfers from Tabanan city are included; airport pick-up is available for an extra charge.</p>
              <ul className="icon-list">
                <li><Icon name="car" /><div><strong>Tabanan city</strong><span>{"30\u00A0minutes"}</span></div></li>
                <li><Icon name="temple" /><div><strong>Tanah Lot Temple</strong><span>{"45\u00A0minutes"}</span></div></li>
                <li><Icon name="plane" /><div><strong>Ngurah Rai Airport (DPS)</strong><span>{"2\u00A0hours"}</span></div></li>
              </ul>
              <a className="btn" href={MAP_LINK.href} target="_blank" rel="noopener">Open in Google Maps <Icon name="arrow" /></a>
            </div>
            <div className="map reveal" data-delay="1">
              <iframe src="https://maps.google.com/maps?q=balitrees&t=m&z=13&output=embed&iwloc=near" title="Map showing Balitrees Retreats in Sesandan, Tabanan" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>

      <ConnectBand />
    </>
  );
}
