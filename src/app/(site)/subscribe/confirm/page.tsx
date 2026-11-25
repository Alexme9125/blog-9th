import { CommunityLayout } from "@/components/site/CommunityLayout";
import { EmailConfirmation } from "@/components/site/CommunityForms";
import { getSiteEdition } from "@/lib/site-edition";
import styles from "@/components/site/Community.module.css";
export const metadata = {
  title: "确认订阅",
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};
export default async function ConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const isGeometric = getSiteEdition() === "geometric";
  return (
    <CommunityLayout
      title="确认邮件订阅"
      intro={
        isGeometric
          ? "点击确认完成邮箱验证，开始接收文章推送。"
          : "再确认一步，让好奇心保持联络。"
      }
      eyebrow={isGeometric ? "邮件订阅" : "DARWIN / LETTERS"}
    >
      <div className={styles.confirmation}>
        <EmailConfirmation
          kind="subscribe"
          token={typeof token === "string" ? token : ""}
        />
      </div>
    </CommunityLayout>
  );
}
