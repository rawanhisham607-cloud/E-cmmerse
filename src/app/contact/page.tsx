import Link from "next/link";
import { Headset, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Banner } from "@/components/shared";
import { ContactForm } from "@/components/forms";
import { getPageMetadata } from "@/lib/page-metadata";
export function generateMetadata() {
  return getPageMetadata(["contact"]);
}
export default function ContactPage() {
  return (
    <>
      <Banner
        title="Contact Us"
        subtitle="We’d love to hear from you. Get in touch with our team."
        icon={Headset}
        crumbs={[["Contact Us"]]}
      />
      <div className="container page-content contact-grid">
        <div>
          {[
            [Phone, "Phone", "+1 (800) 123-4567", "Mon-Fri from 8am to 6pm"],
            [
              Mail,
              "Email",
              "support@freshcart.com",
              "We’ll respond within 24 hours",
            ],
            [MapPin, "Office", "123 Commerce Street", "Visit our team"],
            [
              Clock,
              "Business Hours",
              "Monday – Friday: 8am – 6pm",
              "Saturday: 9am – 4pm · Sunday: Closed",
            ],
          ].map(([I, n, v, s]) => {
            const Icon = I as typeof Phone;
            return (
              <div
                className="panel benefit"
                key={String(n)}
                style={{ marginBottom: 12 }}
              >
                <span>
                  <Icon />
                </span>
                <div>
                  <strong>{String(n)}</strong>
                  <div>{String(v)}</div>
                  <small>{String(s)}</small>
                </div>
              </div>
            );
          })}
        </div>
        <div>
          <ContactForm />
          <div className="panel" style={{ marginTop: 12 }}>
            <b>Looking for quick answers?</b>
            <br />
            <Link className="text-link" href="/help-center">
              Visit Help Center →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
