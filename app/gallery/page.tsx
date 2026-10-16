import type { Metadata } from "next";
import GalleryGrid, { type GalleryPhoto } from "@/components/GalleryGrid";
import { pageMetadata } from "@/lib/metadata";
import "../styles/pages/gallery.css";

export const metadata: Metadata = pageMetadata({
  title: "Gallery — Balitrees Retreats",
  description: "Photos of yoga, village life, rooms, food and the rice terraces of Sesandan at Balitrees Retreats, Tabanan, Bali.",
  path: "/gallery/",
  og: "180045293",
});

const CATEGORIES = ["Yoga", "Wellness", "Accommodation", "Food", "Village Life", "Nature", "Community"];

const PHOTOS: GalleryPhoto[] = [
  { name: "653x490-12", alt: "Rice terraces stretching towards the palm trees", category: "Nature" },
  { name: "204482572", alt: "Morning yoga class standing on the mats in the bamboo shala", category: "Yoga" },
  { name: "653x490-4-2", alt: "Guests in Balinese dress dancing in the rice fields", category: "Community" },
  { name: "653x490-11-2", alt: "A guest smiling in a balancing pose in the jungle", category: "Yoga" },
  { name: "1000102727", alt: "A Tai Chi class in the big open hall", category: "Wellness" },
  { name: "653x490-6-2", alt: "A guest in a white kebaya placing a Balinese Hindu offering", category: "Village Life" },
  { name: "653x490-10-2", alt: "Two guests in a low lunge with arms raised in the shala", category: "Yoga" },
  { name: "653x490-9-1", alt: "Guests sharing a meal at the dining table", category: "Food" },
  { name: "204487952", alt: "Twin room with mosquito nets and fresh towels", category: "Accommodation" },
  { name: "653x490-5-2", alt: "Guests in rice-farmer hats in the paddy fields", category: "Community" },
  { name: "204482532", alt: "Guests in a seated side stretch with the yoga teacher", category: "Yoga" },
  { name: "653x490-18", alt: "Guests planting rice in a flooded paddy", category: "Village Life" },
  { name: "653x490-20", alt: "Guests swimming at the foot of a waterfall", category: "Nature" },
  { name: "180199116-1", alt: "A guest serving herself from the Balinese buffet", category: "Food" },
  { name: "653x490-8-2", alt: "Guests in prayer pose during beach yoga", category: "Yoga" },
  { name: "653x490-7-2", alt: "A teacher giving a lesson at the whiteboard", category: "Community" },
  { name: "180045293", alt: "A guest enjoying a massage in the garden", category: "Wellness" },
  { name: "653x490-3", alt: "A guest relaxing in a woven bird’s-nest seat", category: "Village Life" },
  { name: "204482523", alt: "Two guests in downward dog on the shala mats", category: "Yoga" },
  { name: "204480342", alt: "Private room with wardrobe, TV and air conditioning", category: "Accommodation" },
  { name: "653x490-19", alt: "Guests cooking with a local host", category: "Food" },
  { name: "653x490-8-1", alt: "Rice terraces near Sesandan village", category: "Nature" },
  { name: "653x490-2-2", alt: "A teacher assisting a guest with a backbend", category: "Yoga" },
  { name: "653x490-17", alt: "Guests learning Balinese gamelan music", category: "Community" },
  { name: "653x490", alt: "A guest holding dragon fruit in the pool", category: "Wellness" },
  { name: "653x490-16", alt: "Guests working the rice fields with a farmer", category: "Village Life" },
  { name: "653x490-5-1", alt: "Two guests in seated meditation on the yoga deck", category: "Yoga" },
  { name: "653x490-15", alt: "The open-air dining area under a thatched roof", category: "Food" },
  { name: "204488021", alt: "Balinese batik pillows on a guest bed", category: "Accommodation" },
  { name: "653x490-13", alt: "A quiet road through the rice fields", category: "Nature" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <div className="section-head gallery-page__head">
            <h1 id="gallery-title">Moments from <span className="accent">Balitrees</span></h1>
            <p>Yoga, village life, rooms, food and the rice terraces of Sesandan, Tabanan.</p>
          </div>
          <GalleryGrid photos={PHOTOS} categories={CATEGORIES} />
        </div>
      </section>
    </>
  );
}
