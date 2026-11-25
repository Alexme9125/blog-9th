import { getMembers, getSiteSettings } from "@/lib/content/public";
import { getSiteEdition } from "@/lib/site-edition";
import { MemberList } from "@/components/site/MemberList";
import { MarginGeometry } from "@/components/site/MarginGeometry";
import { MembersHallArt } from "@/components/site/MembersHallArt";
import { GeometricMarginArt } from "@/components/geometric/GeometricMarginArt";
import { GeometricPageHeader } from "@/components/geometric/GeometricPageHeader";
import { GeometricMembersArt } from "@/components/geometric/GeometricMembersArt";
import geoPages from "@/components/geometric/GeometricPages.module.css";
import hall from "@/components/site/MembersHall.module.css";
import styles from "@/components/site/Site.module.css";
export const metadata = { title: "主要成员" };
export default async function MembersPage() {
  const [members, settings] = await Promise.all([
    getMembers(),
    getSiteSettings(),
  ]);
  if (getSiteEdition() === "geometric") {
    const description =
      settings.membersIntro.trim() === "因为不同的好奇心，我们走到一起。"
        ? "Darwin 动漫社成员介绍。"
        : settings.membersIntro;
    return (
      <main id="main" className={geoPages.page}>
        <GeometricMarginArt />
        <div className={`container ${geoPages.inner}`}>
          <GeometricPageHeader
            eyebrow="成员名录"
            title="主要成员"
            description={description}
            art={<GeometricMembersArt />}
          />
          {members.length ? (
            <MemberList members={members} variant="hall" />
          ) : (
            <div className="empty-state">
              <h3>暂无成员信息</h3>
              <p>成员介绍正在整理中。</p>
            </div>
          )}
          {members.some((m) => m.role.includes("示例")) && (
            <p className={geoPages.demoNotice}>
              当前成员资料为开发示例，非真实社团成员。
            </p>
          )}
        </div>
      </main>
    );
  }
  return (
    <main id="main" className={hall.page}>
      <MarginGeometry variant="journal" />
      <div className={"container " + styles.pageContent}>
        <header className={`${styles.pageHeader} ${hall.header}`}>
          <div className={hall.headerText}>
            <span className="eyebrow">DARWIN / HALL OF FAME</span>
            <h1>不同的好奇心，相同的热爱。</h1>
            <p>{settings.membersIntro}</p>
          </div>
          <MembersHallArt />
        </header>
        {members.length ? (
          <MemberList members={members} variant="hall" />
        ) : (
          <div className={`empty-state ${hall.empty}`}>
            <h3>期待在这里认识彼此。</h3>
            <p>成员介绍正在整理中。</p>
          </div>
        )}
        {members.some((m) => m.role.includes("示例")) && (
          <p className={styles.demoNotice}>
            当前成员资料为开发示例，非真实社团成员。
          </p>
        )}
      </div>
    </main>
  );
}
