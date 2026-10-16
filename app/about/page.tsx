import Link from "next/link";
import type { Metadata } from "next";
import Img from "@/components/Img";
import Icon from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import "../styles/pages/about.css";

export const metadata: Metadata = pageMetadata({
  title: "About Us — Balitrees Retreats",
  description: "Balitrees is a unique yoga retreat in Tabanan, Bali, opened in 2017 with the ashram Perguruan Seruling Dewata — experience real Balinese culture while learning traditional yoga and meditation.",
  path: "/about/",
  og: "img-20220817-wa0004",
});

const SPECIAL = [
  { icon: "pin", title: "A peaceful sanctuary", text: "In the spiritual region of Tabanan, away from other tourism." },
  { icon: "lotus", title: "Self-healing practice", text: "Meditation, yoga, chakra opening, pranayama and more." },
  { icon: "temple", title: "Watukaru yoga & culture", text: "Traditional Balinese practice amid Hindu rituals and wild, untouched nature." },
  { icon: "users", title: "Real connection", text: "With fellow travellers, trees, animals and locals who greet you with a Balinese smile." },
  { icon: "sprout", title: "Mind’s Garden partnership", text: "Our UK-based wellness partner runs other yoga styles and signature programmes each year." },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-hero" aria-labelledby="about-title">
        <div className="container">
          <div className="reveal">
            <h1 id="about-title">A Retreat Rooted in <span className="accent">Bali</span></h1>
            <p className="lead">
              Since 2017, Balitrees has let travellers experience real Balinese culture first hand while learning traditional Balinese yoga and meditation in Sesandan village, Tabanan.
            </p>
            <div className="btn-row">
              <a className="btn" href="#story">Our Story <Icon name="arrow" /></a>
              <Link className="btn btn--ghost" href="/retreats/">View Retreats</Link>
            </div>
          </div>
          <div className="blob-wrap reveal" data-delay="1">
            <div className="blob">
              <Img name="img-20220927-wa0027" alt="Guests in Balinese temple dress walking through the rice fields" eager />
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <ul className="stats about-stats reveal" aria-label="Balitrees in numbers">
          <li><strong>2017</strong><span>Retreat opened</span></li>
          <li><strong>13</strong><span>Original yoga lineages</span></li>
          <li><strong>72</strong><span>Ancient martial arts styles</span></li>
          <li><strong>{"2\u00A0hrs"}</strong><span>From Ngurah Rai Airport</span></li>
        </ul>
      </div>

      <section className="section" id="story" aria-labelledby="story-title">
        <div className="container">
          <div className="split split--wide-media">
            <div className="mosaic reveal">
              <div><Img name="img-20220817-wa0020" alt="A guest meditating in the open shala facing the palm trees" /></div>
              <div><Img name="653x490-7-2" alt="A Balinese teacher explaining at a whiteboard" /></div>
              <div><Img name="1000108454" alt="Guests in seated meditation in the hall" /></div>
            </div>
            <div className="about-story__copy reveal" data-delay="1">
              <h2 id="story-title">Our Story &amp; <span className="accent">the Ashram</span></h2>
              <p>
                Balitrees works with local retreats and the ashram Perguruan (Pasraman) Seruling Dewata — the only ashram in the world that still conserves the original 13 yoga lineages, 72 styles of ancient martial arts and original Balinese meditation. It now welcomes foreigners as members to help spread and preserve this knowledge.
              </p>
              <ul className="checks checks--2">
                <li>Yoga</li>
                <li>Meditation</li>
                <li>Healing</li>
                <li>Silat (Balinese martial arts)</li>
                <li>Tali rasa (Balinese tai chi)</li>
                <li>9th generation of Seruling Dewata</li>
              </ul>
              <div className="about-story__note">
                <Icon name="heart" />
                <p>
                  <strong>Why it’s low budget:</strong> all our teachers are ashram members who teach voluntarily, and every activity is run by the villagers — who share their traditions and are supported in return.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt leaves" aria-labelledby="special-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <h2 id="special-title">What Makes Us Special</h2>
            <p>An authentic cultural experience and a spiritual world of self-healing, at the heart of Bali’s wild nature.</p>
          </div>
          <ul className="about-special">
            {SPECIAL.map((s, i) => (
              <li className="tile reveal" data-delay={String(i % 3)} key={s.title}>
                <span className="tile__icon"><Icon name={s.icon} /></span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
            <li className="about-special__photo reveal" data-delay="2">
              <Img name="653x490-6-2" alt="A woman placing offerings at a Balinese shrine" />
            </li>
          </ul>
        </div>
      </section>

      <section className="section about-philosophy" aria-labelledby="philosophy-title">
        <div className="container">
          <div className="split">
            <div className="panel panel--cream about-philosophy__copy reveal">
              <h2 id="philosophy-title">Our <span className="accent">Philosophy</span></h2>
              <blockquote className="lead">
                To all who share the journey of life with us, we offer an experience of profound beauty, grace, authenticity, wholesomeness, human warmth and respect.
              </blockquote>
              <ul className="chips" aria-label="Our values">
                <li>Love</li>
                <li>Peace</li>
                <li>Integrity</li>
                <li>Openness</li>
                <li>Kindness</li>
              </ul>
            </div>
            <div className="media media--wide reveal" data-delay="1">
              <Img name="653x490-9" alt="Guests sharing a Balinese meal together" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper section--tight about-travel" aria-labelledby="travel-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <h2 id="travel-title">How to Get There</h2>
            <p>We’re in the village of Sesandan, Megati, Tabanan, Bali, Indonesia.</p>
          </div>
          <div className="about-travel__grid">
            <div className="panel reveal">
              <h3><Icon name="pin" />Where we are</h3>
              <ul className="icon-list icon-list--compact">
                <li><Icon name="car" /><div><strong>Tabanan city</strong><span>{"30\u00A0minutes"}</span></div></li>
                <li><Icon name="temple" /><div><strong>Tanah Lot Temple</strong><span>{"45\u00A0minutes"}</span></div></li>
                <li><Icon name="plane" /><div><strong>Ngurah Rai Airport (DPS)</strong><span>{"2\u00A0hours"}</span></div></li>
              </ul>
            </div>
            <div className="panel reveal" data-delay="1">
              <div className="about-travel__block">
                <h3><Icon name="plane" />Flights</h3>
                <p>Book your flight to Ngurah Rai International Airport (DPS), then take an airport taxi to Tabanan city.</p>
              </div>
              <div className="about-travel__block">
                <h3><Icon name="car" />Transfers</h3>
                <p>Transfers from Tabanan city are included in our packages. Airport pick-up is available for an extra charge.</p>
              </div>
            </div>
            <div className="about-travel__photo reveal" data-delay="2">
              <Img name="653x490-12" alt="Green rice terraces near Balitrees in Tabanan" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
