import Link from "next/link";
import Img from "./Img";
import Icon from "./Icon";
import { WHATSAPP_URL } from "@/lib/site";

/** Closing call-to-action that runs edge to edge and meets the footer. */
export default function ConnectBand() {
  return (
    <section className="connect" aria-labelledby="connect-title">
      <div className="connect__copy reveal">
        <h2 id="connect-title">Ready to reconnect with <span className="accent">body and soul?</span></h2>
        <p>Message us on WhatsApp. We usually reply the same day.</p>
        <div className="btn-row">
          <a className="btn" href={WHATSAPP_URL} rel="noopener"><Icon name="whatsapp" />WhatsApp us <Icon name="arrow" /></a>
          <Link className="btn btn--outline" href="/retreats/#enquiry">Book Now <Icon name="arrow" /></Link>
        </div>
      </div>
      <div className="connect__photo">
        <Img name="img-20220817-wa0020" alt="A guest meditating in the open shala among the palm trees" />
      </div>
    </section>
  );
}
