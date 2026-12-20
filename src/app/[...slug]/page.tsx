import { notFound } from "next/navigation";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Banner, Empty } from "@/components/shared";
import { AuthForm } from "@/components/forms";
import { getPageMetadata, staticPages, titles } from "@/lib/page-metadata";
type Props = { params: Promise<{ slug: string[] }> };
export async function generateMetadata({ params }: Props) {
  return getPageMetadata((await params).slug);
}
export default async function Route({ params }: Props) {
  const [section] = (await params).slug;
  if (["signin", "signup", "forgot-password"].includes(section))
    return (
      <AuthForm mode={section as "signin" | "signup" | "forgot-password"} />
    );
  if (["checkout", "orders", "account"].includes(section))
    return (
      <div className="container page-content">
        <Empty
          title={titles[section]}
          description="Sign in to access your account."
          href="/signin"
          label="Sign In"
        />
      </div>
    );
  if (staticPages[section]) {
    const [title, paragraphs] = staticPages[section];
    return (
      <>
        <Banner
          title={title}
          subtitle="FreshCart information"
          icon={ShieldCheck}
          crumbs={[[title]]}
        />
        <div className="container page-content">
          <article className="panel">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Link className="text-link" href="/contact">
              Contact Us →
            </Link>
          </article>
        </div>
      </>
    );
  }
  notFound();
}
