import Link from "next/link";
import type { Metadata } from "next";
import Img from "@/components/Img";
import Icon from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import "../styles/pages/watukaru.css";

export const metadata: Metadata = pageMetadata({
  title: "Yoga Watukaru — Spiritual Yoga Retreat in Bali | Balitrees Retreats",
  description: "Learn the 13 original types of yoga, traditional Balinese meditation and the 72 original styles of Pencak Silat at Pasraman Seruling Dewata, Mount Batukaru, Bali.",
  path: "/yoga-watukaru/",
  og: "img-20220522-wa0043",
});

const YOGA_TYPES = ["Surya", "Chandra", "Siva", "Vishnu", "Brahma", "Isvara"];

const SURYA = [
  "Surya Namaskara", "Surya Daryam", "Surya Kertalam", "Nadwityam Suryam", "Surya Arkayam", "Surya Khagata",
  "Surya Maricam", "Surya Sawitri", "Surya Pusne", "Surya Bhaskaram", "Surya Hiranyagarbha", "Surya Gerhanam",
];

const CHANDRA = [
  "Chandra Namaskara", "Chandra Kirana", "Chandra Lomawati", "Chandra Kumari", "Chandra Mimba", "Chandra Rekawati",
  "Chandra Huta Mahini", "Chandra Kumula", "Chandra Satya Wahini", "Chandra Yumati", "Chandra Kresna", "Chandra Rasa Sukisma",
  "Chandra Udaya", "Chandra Gomayika", "Chandra Asmara", "Chandra Gerhanam",
];

const CHAKRAS = ["Muladhara", "Swadistana", "Manipura", "Anahata", "Wisuda", "Ajna", "Sahasra"];

const SILAT_STYLES = ["Drunken", "Tali Rasa (Tai Chi)", "Earth and Sky", "Tiger", "Snake", "Eagle", "Mantis", "Crane", "Monkey", "Dragon"];

const LINEAGE = [
  { when: "18\u00A0years", what: "Budhi Dharma lives in Bali, training under master Ki Goplo" },
  { when: "641\u00A0AD", what: "He founds Silat Seruling Dewata at Mount Batukaru and leads its first generation" },
  { when: "Later", what: "He travels on to China and founds the Shaolin Temple style" },
  { when: "2nd\u00A0gen.", what: "Leadership passes to the twin masters Ki Mudra and Ki Madra" },
  { when: "Today", what: "Ki Nantra leads the ninth generation" },
];

/** Crescent moon for the Chandra panel (the shared icon sprite has no moon). */
function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z" />
    </svg>
  );
}

export default function YogaWatukaruPage() {
  return (
    <>
      <section className="page-hero watukaru-hero" aria-labelledby="watukaru-title">
        <div className="container">
          <div className="reveal">
            <h1 id="watukaru-title">Yoga <span className="accent">Watukaru</span></h1>
            <p>Practise at Pasraman Seruling Dewata on Mount Batukaru, one of the world’s oldest ashrams, which still keeps yoga as it was first created in the Himalayas.</p>
            <div className="btn-row">
              <Link className="btn" href="/retreats/">Book a Retreat <Icon name="arrow" /></Link>
              <Link className="btn btn--ghost" href="/teacher-training/">Teacher Training</Link>
            </div>
          </div>
          <div className="blob-wrap reveal" data-delay="1">
            <div className="blob">
              <Img name="img-20220522-wa0043" alt="A teacher in a standing yoga pose in the bamboo shala above the rice terraces" eager />
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <ul className="stats reveal" aria-label="Yoga Watukaru in numbers">
          <li><strong>13</strong><span>Original types of yoga</span></li>
          <li><strong>12</strong><span>Surya yoga sequences</span></li>
          <li><strong>16</strong><span>Chandra yoga sequences</span></li>
          <li><strong>72</strong><span>Original Pencak Silat styles</span></li>
        </ul>
      </div>

      <section className="section watukaru-lineage" aria-labelledby="origin-title">
        <div className="container">
          <div className="split split--wide-media">
            <div className="mosaic reveal">
              <div><Img name="653x490-11-2" alt="A woman holding a yoga pose in the jungle" /></div>
              <div><Img name="204482523" alt="Guests practising yoga in the thatched shala" /></div>
              <div><Img name="img-20220817-wa0020" alt="A guest in reverse prayer pose on a mat facing the jungle" /></div>
            </div>
            <div className="reveal" data-delay="1">
              <h2 id="origin-title">Yoga as It Was <span className="accent">First Created</span></h2>
              <p>Found today only at Mount Batukaru. Among so many modern styles, we host yoga in its original form, each type with its own sequence.</p>
              <ul className="chips" aria-label="Some of the original types of yoga">
                {YOGA_TYPES.map((t) => <li key={t}>Yoga {t}</li>)}
                <li>and More</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt leaves" aria-labelledby="sequences-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <h2 id="sequences-title">Surya &amp; Chandra Yoga</h2>
            <p>Two of the original types, each practised as its own series of sequences.</p>
          </div>
          <div className="watukaru-seq">
            <div className="panel reveal">
              <div className="watukaru-seq__head">
                <span className="tile__icon"><Icon name="sun" /></span>
                <h3>Surya Yoga <small>12 sequences</small></h3>
              </div>
              <ol className="chips watukaru-num">
                {SURYA.map((s) => <li key={s}>{s}</li>)}
              </ol>
            </div>
            <div className="panel reveal" data-delay="1">
              <div className="watukaru-seq__head">
                <span className="tile__icon"><MoonIcon /></span>
                <h3>Chandra Yoga <small>16 sequences</small></h3>
              </div>
              <ol className="chips watukaru-num">
                {CHANDRA.map((s) => <li key={s}>{s}</li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section watukaru-med" aria-labelledby="chakra-title">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <h2 id="chakra-title">Chakra <span className="accent">Meditation</span></h2>
              <p style={{ marginTop: "var(--s-3)" }}>Traditional Balinese meditation through the seven major chakras that govern body and mind, for healing and a quiet mind.</p>
              <ol className="chips watukaru-num watukaru-chakras" aria-label="The seven major chakras">
                {CHAKRAS.map((c) => <li key={c}>{c}</li>)}
              </ol>
              <div className="btn-row">
                <Link className="btn" href="/retreats/">Explore Retreats <Icon name="arrow" /></Link>
              </div>
            </div>
            <div className="media reveal" data-delay="1">
              <Img name="653x490-5-1" alt="Two guests in seated meditation on the shala deck" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="silat-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <h2 id="silat-title">The Legend of Silat Seruling Dewata</h2>
            <p>Pencak Silat, the Balinese martial art, taught in a lineage that reaches back to Budhi Dharma.</p>
          </div>
          <div className="watukaru-silat">
            <div className="watukaru-silat__media reveal">
              <Img name="maxresdefault-5" alt="Students practising Pencak Silat stances in the shala" sizes="(max-width: 960px) 100vw, 720px" />
            </div>
            <div className="watukaru-silat__story reveal" data-delay="1">
              <p>Budhi Dharma, the legend of original Kalaripayattu and Kundalini, stopped at Mount Batukaru on his journey from India to China to spread Buddhism.</p>
              <p>There he trained under Ki Goplo, last disciple of Silat Arda Chandra. One of its 12 styles, Silat Seruling Dewata, holds 72 original styles, such as:</p>
              <ul className="chips" aria-label="Some of the original Silat styles">
                {SILAT_STYLES.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div className="panel panel--dark watukaru-silat__lineage reveal" data-delay="2">
              <h3>The Lineage</h3>
              <ol className="timeline">
                {LINEAGE.map((l) => (
                  <li key={l.when}><strong>{l.when}</strong><span>{l.what}</span></li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
