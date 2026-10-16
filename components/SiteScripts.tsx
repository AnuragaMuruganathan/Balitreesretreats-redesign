"use client";

/* Site interactions ported from the old assets/js/main.js:
   scroll reveal, video modal, gallery lightbox and enquiry forms.
   Page content stays server-rendered; this hooks into its data-* attributes. */

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { EMAIL, WHATSAPP_URL } from "@/lib/site";

const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

type Photo = { src: string; alt: string };

/** Open/close state with the fade the CSS expects: unhide, then add .is-open; remove it, then hide. */
function useModal(onClosed?: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [hidden, setHidden] = useState(true);
  const [open, setOpen] = useState(false);

  const show = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement;
    setHidden(false);
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    document.body.style.overflow = "";
    lastFocus.current?.focus();
    window.setTimeout(() => {
      setHidden(true);
      onClosed?.();
    }, 260);
  }, [onClosed]);

  useEffect(() => {
    if (hidden || !ref.current) return;
    void ref.current.offsetWidth; // apply display before the fade
    setOpen(true);
  }, [hidden]);

  // Focus once .is-open is rendered (the modal is invisible until then).
  useEffect(() => {
    if (open) ref.current?.querySelector<HTMLElement>(".modal__close")?.focus();
  }, [open]);

  return { ref, hidden, open, show, close };
}

function trapFocus(modal: HTMLElement, e: KeyboardEvent) {
  if (e.key !== "Tab") return;
  const f = Array.from(modal.querySelectorAll<HTMLElement>("button, iframe, a[href]")).filter(
    (el) => el.offsetParent !== null && !(el as HTMLButtonElement).disabled,
  );
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

export default function SiteScripts() {
  const pathname = usePathname();

  const [video, setVideo] = useState<{ id: string; title: string } | null>(null);
  const clearVideo = useCallback(() => setVideo(null), []);
  const videoModal = useModal(clearVideo);

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [index, setIndex] = useState(0);
  const lightbox = useModal();
  const step = useCallback((d: number) => setIndex((i) => (i + d + photos.length) % (photos.length || 1)), [photos.length]);
  const touchX = useRef<number | null>(null);

  /* ---------- Scroll reveal (re-run for each page) ---------- */
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal:not(.is-visible)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  /* ---------- Video + lightbox triggers (delegated) ---------- */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      const vid = target.closest<HTMLElement>("[data-video]");
      if (vid) {
        setVideo({ id: vid.dataset.video!, title: vid.getAttribute("aria-label") || "Balitrees video" });
        videoModal.show();
        return;
      }
      const item = target.closest<HTMLElement>("[data-lightbox]");
      if (item) {
        const items = Array.from(document.querySelectorAll<HTMLElement>("[data-lightbox]"));
        setPhotos(items.map((it) => ({ src: it.dataset.lightbox!, alt: it.querySelector("img")?.alt || "" })));
        setIndex(items.indexOf(item));
        lightbox.show();
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [videoModal.show, lightbox.show]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---------- Modal keyboard handling ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (videoModal.open && videoModal.ref.current) {
        if (e.key === "Escape") videoModal.close();
        trapFocus(videoModal.ref.current, e);
      }
      if (lightbox.open && lightbox.ref.current) {
        if (e.key === "Escape") lightbox.close();
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
        trapFocus(lightbox.ref.current, e);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [videoModal, lightbox, step]);

  /* ---------- Floating WhatsApp: hidden on the first screen and near forms/footer ---------- */
  useEffect(() => {
    const btn = document.querySelector<HTMLElement>(".float-wa");
    if (!btn) return;
    const covering = new Set<Element>();
    const update = () => btn.classList.toggle("is-hidden", window.scrollY < 400 || covering.size > 0);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? covering.add(en.target) : covering.delete(en.target)));
      update();
    });
    document.querySelectorAll("form[data-enquiry], .site-footer").forEach((el) => io.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => { io.disconnect(); window.removeEventListener("scroll", update); };
  }, [pathname]);

  /* ---------- Error messages are announced with their field ---------- */
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("form[data-enquiry] .field").forEach((field, i) => {
      const input = field.querySelector("input:not([type=radio]):not([type=checkbox]), select, textarea");
      const err = field.querySelector<HTMLElement>(".field__error");
      if (!input || !err) return;
      err.id ||= `field-error-${i}`;
      input.setAttribute("aria-describedby", err.id);
    });
    // Date fields marked data-min-today can't be set in the past.
    const now = new Date();
    const iso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    document.querySelectorAll<HTMLInputElement>("input[type=date][data-min-today]").forEach((d) => { d.min = iso; });
  }, [pathname]);

  /* ---------- Forms ----------
     Static hosting has no server, so a form posts to `data-endpoint` or
     NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree URL) when one is set.
     Without one, the visitor picks WhatsApp or email to send the
     pre-filled message, so nothing is silently lost. */
  useEffect(() => {
    type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    const isField = (el: EventTarget | null): el is Field =>
      el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement;
    const inEnquiry = (el: Element) => !!el.closest("form[data-enquiry]");

    const setError = (field: Field, msg: string) => {
      const err = field.closest(".field")?.querySelector(".field__error");
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg;
    };
    const validate = (f: Field) => {
      if (f.validity.valueMissing) { setError(f, "Please fill in this field."); return false; }
      if (f.validity.typeMismatch && f.type === "email") { setError(f, "Please enter a valid email, like name@example.com."); return false; }
      if (f.validity.rangeUnderflow && f.type === "date") { setError(f, "Please choose a date from today onwards."); return false; }
      if (f.validity.rangeUnderflow || f.validity.rangeOverflow) {
        const n = f as HTMLInputElement;
        setError(f, `Please enter a number from ${n.min || 1} to ${n.max}.`);
        return false;
      }
      const weekday = f.dataset.weekday;
      if (weekday && f.value && new Date(`${f.value}T12:00:00`).getDay() !== Number(weekday)) {
        setError(f, "Programs start on Sundays. Please pick a Sunday.");
        return false;
      }
      setError(f, "");
      return true;
    };

    const onFocusOut = (e: FocusEvent) => {
      const f = e.target;
      if (isField(f) && inEnquiry(f) && (f.required || f.value)) validate(f);
    };
    const onInput = (e: Event) => {
      const f = e.target;
      if (isField(f) && inEnquiry(f) && f.getAttribute("aria-invalid") === "true") validate(f);
    };
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement;
      if (!form.matches("form[data-enquiry]")) return;
      e.preventDefault();
      const status = form.querySelector(".form__status");

      let firstBad: Field | null = null;
      form.querySelectorAll<Field>("[required], [data-weekday], [min], [max]").forEach((f) => {
        if (!validate(f) && !firstBad) firstBad = f;
      });
      if (firstBad) {
        (firstBad as Field).focus();
        if (status) { status.textContent = "Please check the highlighted fields."; status.classList.add("is-error"); }
        return;
      }

      const data = new FormData(form);
      const subject = form.dataset.subject || "Website enquiry";
      const lines: string[] = [];
      data.forEach((v, k) => { if (String(v).trim()) lines.push(`${k}: ${v}`); });

      const endpoint = form.dataset.endpoint || process.env.NEXT_PUBLIC_FORM_ENDPOINT;
      if (endpoint) {
        if (status) { status.classList.remove("is-error"); status.textContent = "Sending…"; }
        fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then((r) => {
            if (!r.ok) throw new Error();
            form.reset();
            if (status) status.textContent = "Thank you — your message has been sent. We'll reply soon.";
          })
          .catch(() => {
            if (status) { status.classList.add("is-error"); status.textContent = `Sorry, that didn't send. Please email ${EMAIL} or WhatsApp us.`; }
          });
        return;
      }

      const text = `${subject}\n\n${lines.join("\n")}`;
      if (status) {
        status.classList.remove("is-error");
        const wa = Object.assign(document.createElement("a"), {
          className: "btn", href: `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, target: "_blank", rel: "noopener",
          textContent: "Send on WhatsApp",
        });
        const mail = Object.assign(document.createElement("a"), {
          className: "btn btn--ghost",
          href: `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`,
          textContent: "Send by Email",
        });
        const row = Object.assign(document.createElement("span"), { className: "btn-row form__send" });
        row.append(wa, mail);
        status.replaceChildren("Your message is ready. Choose how to send it:", row);
        wa.focus();
      }
    };

    document.addEventListener("focusout", onFocusOut);
    document.addEventListener("input", onInput);
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("input", onInput);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);

  const photo = photos[index];

  // Preload the neighbours so arrow keys and swipes show the next photo at once.
  useEffect(() => {
    if (!lightbox.open || photos.length < 2) return;
    [index - 1, index + 1].forEach((i) => { new Image().src = photos[(i + photos.length) % photos.length].src; });
  }, [lightbox.open, index, photos]);

  return (
    <>
      <div
        ref={videoModal.ref}
        className={`modal${videoModal.open ? " is-open" : ""}`}
        id="video-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Video player"
        hidden={videoModal.hidden}
        onClick={(e) => { if (e.target === e.currentTarget) videoModal.close(); }}
      >
        <button className="modal__close" type="button" aria-label="Close video" onClick={videoModal.close}>
          <svg aria-hidden="true"><use href="#i-close" /></svg>
        </button>
        <div className="modal__frame">
          {video && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
        </div>
      </div>

      <div
        ref={lightbox.ref}
        className={`modal${lightbox.open ? " is-open" : ""}`}
        id="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
        hidden={lightbox.hidden}
        onClick={(e) => { if (e.target === e.currentTarget) lightbox.close(); }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <button className="modal__close" type="button" aria-label="Close photo viewer" onClick={lightbox.close}>
          <svg aria-hidden="true"><use href="#i-close" /></svg>
        </button>
        <button className="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous photo" onClick={() => step(-1)}>
          <svg aria-hidden="true"><use href="#i-left" /></svg>
        </button>
        <figure className="lightbox__figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lightbox__img" src={photo?.src || BLANK} alt={photo?.alt || ""} />
          {photo?.alt && <figcaption className="lightbox__caption" aria-hidden="true">{photo.alt}</figcaption>}
        </figure>
        <button className="lightbox__nav lightbox__nav--next" type="button" aria-label="Next photo" onClick={() => step(1)}>
          <svg aria-hidden="true"><use href="#i-right" /></svg>
        </button>
        <p className="lightbox__count" aria-live="polite">{photos.length ? `${index + 1} / ${photos.length}` : ""}</p>
      </div>
    </>
  );
}
