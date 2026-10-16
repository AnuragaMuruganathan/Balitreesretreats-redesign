import Link from "next/link";
import type { Metadata } from "next";
import Img from "@/components/Img";
import Icon from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import "../styles/pages/rooms.css";

export const metadata: Metadata = pageMetadata({
  title: "Our Rooms — Balitrees Retreats",
  description: "Shared twin and private single rooms in homestay and guest house/bungalow style at Balitrees Retreats, Selemadeg, Tabanan, Bali.",
  path: "/rooms/",
  og: "204480362",
});

// Guest house rooms first, then homestay. `key` = the few differentiators shown up front;
// `more` = the rest of the facilities, tucked into an "All facilities" disclosure.
const ROOMS = [
  {
    img: "204487952",
    alt: "Guest house twin room with two beds under mosquito nets",
    title: "Guest House Twin Room",
    beds: "2 twin beds",
    bath: "Private bathroom",
    key: ["Air-conditioned", "Terrace", "Free Wi-Fi", "Bathtub"],
    more: ["Shower", "TV", "Desk", "Mosquito net", "Free bottled water", "Free toiletries", "Towels", "Ironing / ironing board", "Computer access"],
  },
  {
    img: "204480342",
    imgClass: "rooms-card__media--left",
    alt: "Guest house single room with wardrobe, TV and air conditioning",
    title: "Guest House Single Room",
    beds: "1 single bed",
    bath: "Private bathroom",
    key: ["Air-conditioned", "Terrace", "Internet access", "TV", "Refrigerator"],
    more: [],
  },
  {
    img: "204480362",
    alt: "Homestay twin room with mosquito nets and terracotta floor",
    title: "Homestay Twin Room",
    beds: "2 twin beds",
    bath: "Shared bathroom",
    key: ["Terrace", "Internet access", "TV", "Shower"],
    more: ["Free toiletries", "Towels", "Ironing / ironing board"],
  },
  {
    img: "204488021",
    alt: "Batik pillows on a single bed in the homestay",
    title: "Homestay Single Room",
    beds: "1 single bed",
    bath: "",
    key: ["Air-conditioned", "Terrace", "Free Wi-Fi", "Coffee / Tea"],
    more: ["TV", "Desk", "Mosquito net", "Hair dryer", "Free bottled water", "Toiletries", "Towels", "Room cleaning", "Ironing / ironing board", "Computer access"],
  },
];

const PROPERTY = [
  "Restaurant — buffet or Asian breakfast",
  "Free bikes for cycling around Selemadeg",
  "Shared lounge and garden",
  "Spa centre",
  "Evening entertainment",
  "24-hour front desk",
  "Luggage storage",
  "Airport shuttle (paid)",
];

const PHOTOS = [
  { img: "180199116-1", alt: "A guest serving herself from the Balinese buffet" },
  { img: "653x490-3", alt: "A guest relaxing in a woven bird's-nest seat" },
  { img: "653x490-17", alt: "Guests learning Balinese music in the garden pavilion" },
  { img: "204482523", alt: "Morning yoga in the bamboo shala" },
  { img: "180045293", alt: "A massage treatment at the spa" },
  { img: "653x490-13", alt: "Rice terraces near the retreat" },
];

export default function RoomsPage() {
  return (
    <>
      <section className="page-hero rooms-hero" aria-labelledby="rooms-hero-title">
        <div className="container">
          <div className="reveal">
            <h1 id="rooms-hero-title">Our Rooms at <span className="accent">Balitrees Retreats</span></h1>
            <p>Twin and single rooms in a village homestay or guest house in Selemadeg, Tabanan — your home base for a Watukaru yoga retreat.</p>
            <div className="btn-row">
              <Link className="btn" href="/retreats/#enquiry">Book Your Stay <Icon name="arrow" /></Link>
              <a className="btn btn--ghost" href="#rooms-title">See Room Types</a>
            </div>
          </div>
          <div className="blob-wrap reveal" data-delay="1">
            <div className="blob">
              <Img name="204487982" alt="Batik bedding beside a garden window in a twin room" eager />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="rooms-title">
        <div className="container">
          <div className="section-head section-head--split reveal">
            <h2 id="rooms-title">Choose Your Room</h2>
            <p>Every room is in a shared house. The guest house rooms add more in-room comforts.</p>
          </div>
          <div className="rooms-grid">
            {ROOMS.map((r, i) => (
              <article className="rooms-card reveal" data-delay={String(i % 2)} key={r.img} aria-labelledby={`room-${i}`}>
                <div className={`rooms-card__media${r.imgClass ? ` ${r.imgClass}` : ""}`}><Img name={r.img} alt={r.alt} /></div>
                <div className="rooms-card__body">
                  <h3 id={`room-${i}`}>{r.title}</h3>
                  <ul className="rooms-card__facts">
                    <li><Icon name="bed" />{r.beds}</li>
                    {r.bath && <li><Icon name="water" />{r.bath}</li>}
                  </ul>
                  <ul className="chips" aria-label="Key facilities">
                    {r.key.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  {r.more.length > 0 && (
                    <details className="rooms-card__more">
                      <summary>All Facilities</summary>
                      <ul className="chips" aria-label="More facilities">
                        {r.more.map((f) => <li key={f}>{f}</li>)}
                      </ul>
                    </details>
                  )}
                  <Link className="link-arrow" href="/retreats/#enquiry">Enquire About This Room <Icon name="arrow" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt leaves" aria-labelledby="stay-title">
        <div className="container">
          <div className="rooms-stay">
            <div className="reveal">
              <h2 id="stay-title">A Village Home in Selemadeg</h2>
              <p>A shared village house with everything you need for a restful retreat.</p>
              <ul className="checks checks--2">
                {PROPERTY.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
            <div className="panel reveal" data-delay="1">
              <h3>Getting Here</h3>
              <p className="muted">Transfers from Tabanan city are included. Airport pick-up costs extra.</p>
              <ul className="icon-list icon-list--compact">
                <li><Icon name="car" /><div><strong>Tabanan city</strong><span>{"30\u00A0minutes"}</span></div></li>
                <li><Icon name="temple" /><div><strong>Tanah Lot Temple</strong><span>{"45\u00A0minutes"}</span></div></li>
                <li><Icon name="plane" /><div><strong>Ngurah Rai Airport (DPS)</strong><span>{"2\u00A0hours"}</span></div></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="photos-title">
        <div className="container">
          <div className="section-head section-head--left reveal">
            <h2 id="photos-title">Around Your Stay</h2>
          </div>
          <div className="gallery-strip reveal">
            {PHOTOS.map((p) => (
              <button className="gallery__item" type="button" data-lightbox={`/assets/img/${p.img}.webp`} aria-label={`Enlarge photo: ${p.alt}`} key={p.img}>
                <Img name={p.img} alt={p.alt} />
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
