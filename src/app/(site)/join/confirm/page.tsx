import { CommunityLayout } from "@/components/site/CommunityLayout";
import { EmailConfirmation } from "@/components/site/CommunityForms";
import { getSiteEdition } from "@/lib/site-edition";
import styles from "@/components/site/Community.module.css";
export const metadata = {
  title: "确认入社申请",
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};
export default async function JoinConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const isGeometric = getSiteEdition() === "geometric";
  return (
    <CommunityLayout
      title="确认你的入社申请"
      intro={
        isGeometric
          ? "确认邮箱后即可完成申请提交，并收到一份申请副本。"
          : "确认邮箱后，申请表会送达社团，你也将收到一份副本。"
      }
      eyebrow={isGeometric ? "入社申请" : "DARWIN / JOIN US"}
    >
      <div className={styles.confirmation}>
        <EmailConfirmation
          kind="join"
          token={typeof token === "string" ? token : ""}
        />
      </div>
    </CommunityLayout>
  );
}
