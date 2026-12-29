import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { NearbyHotels } from "@/components/NearbyHotels";
import { RentalSection } from "@/components/RentalSection";
import { ResortMap } from "@/components/ResortMap";
import { CourseSection } from "@/components/resort/CourseSection";
import { DriveSection } from "@/components/resort/DriveSection";
import { FaqSection } from "@/components/resort/FaqSection";
import { ForecastSection } from "@/components/resort/ForecastSection";
import { GroupSection } from "@/components/resort/GroupSection";
import { HighlightsSection } from "@/components/resort/HighlightsSection";
import { HistorySection } from "@/components/resort/HistorySection";
import { LiftHoursSection } from "@/components/resort/LiftHoursSection";
import { LiveCamSection } from "@/components/resort/LiveCamSection";
import { NightSection } from "@/components/resort/NightSection";
import { OpenNearbySection } from "@/components/resort/OpenNearbySection";
import { ParkingSection } from "@/components/resort/ParkingSection";
import { ParkSection } from "@/components/resort/ParkSection";
import { ResortHero } from "@/components/resort/ResortHero";
import { ResortSidebar } from "@/components/resort/ResortSidebar";
import { SchoolSection } from "@/components/resort/SchoolSection";
import { SeasonEndSection } from "@/components/resort/SeasonEndSection";
import { SeasonSection } from "@/components/resort/SeasonSection";
import { SectionNav } from "@/components/resort/SectionNav";
import { ShuttleSection } from "@/components/resort/ShuttleSection";
import { SpecsSection } from "@/components/resort/SpecsSection";
import { TicketAffiliateSection } from "@/components/resort/TicketAffiliateSection";
import { TrainSection } from "@/components/resort/TrainSection";
import { GelandeSnowSection, SnowNearResort } from "@/components/SnowReport";
import { TicketSection } from "@/components/TicketSection";
import { highlightsFor } from "@/data/resort-highlights";
import { stayGuideFor } from "@/data/stay-guides";
import { getSnowReport } from "@/lib/amedas";
import { driveEstimates } from "@/lib/drive";
import { getForecast } from "@/lib/forecast";
import { liftHoursFor } from "@/lib/lift-hours";
import { liveCamsFor } from "@/lib/livecams";
import { nightRowFor } from "@/lib/night-status";
import { openCoursesAsOf, openCoursesFor } from "@/lib/open-courses";
import { outlookFor } from "@/lib/opening-outlook";
import { parkingFor } from "@/lib/parking";
import { parkFor } from "@/lib/parks";
import { getRental } from "@/lib/rentals";
import {
  courseStatusFor,
  courseStatusSource,
  coursesFor,
} from "@/lib/resort-courses";
import { resortFaqs } from "@/lib/resort-faq";
import { resortSpecs } from "@/lib/resort-specs";
import { getResort, resorts } from "@/lib/resorts";
import { schoolLessonsFor } from "@/lib/schools";
import { seasonEndFor } from "@/lib/season-end";
import {
  jsonLdString,
  resortDescription,
  resortJsonLd,
  resortTitle,
} from "@/lib/seo";
import { shuttlesFor } from "@/lib/shuttles";
import { adsenseClient, todayInTokyo } from "@/lib/site";
import { ticketAffiliateFor } from "@/lib/ticket-affiliates";
import { getTickets } from "@/lib/tickets";
import { trainRoutesFor } from "@/lib/trains";
import { resortUpdatedAt } from "@/lib/updated";

type Props = { params: Promise<{ id: string }> };

// お得情報の締め切りを過ぎたら消えるよう、1日1回作り直す
// 積雪（アメダス）と天気予報を1時間ごとに取り直す
export const revalidate = 3600;

export function generateStaticParams() {
  return resorts.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const r = getResort(id);
  if (!r) return {};
  const tickets = getTickets(r.id);
  const today = todayInTokyo();
  const title = resortTitle(r, tickets, today);
  const description = resortDescription(r, tickets, today);
  const path = `/resorts/${r.id}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "article", url: path, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ResortPage({ params }: Props) {
  const { id } = await params;
  const r = getResort(id);
  if (!r) notFound();
  const tickets = getTickets(r.id);
  const [snow, forecast] = await Promise.all([
    getSnowReport(),
    // 長く休業しているスキー場には出さない
    r.longClosed ? null : getForecast(r),
  ]);
  const drive = driveEstimates(r);
  const openCourses = openCoursesFor(r, todayInTokyo());

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: 自前のデータをエスケープして埋め込む構造化データ
        dangerouslySetInnerHTML={{
          __html: jsonLdString(resortJsonLd(r, tickets)),
        }}
      />
      <ResortHero
        resort={r}
        description={resortDescription(r, tickets, todayInTokyo())}
        updatedAt={resortUpdatedAt(r)}
      />

      <SectionNav />
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-8 px-4 pb-16 pt-8 sm:px-6 sm:pb-[88px] sm:pt-10">
        <div
          className="resort-main reveal flex min-w-0 flex-[999_1_560px] flex-col gap-8"
          style={{ animationDelay: "0.15s" }}
        >
          <SeasonSection
            resort={r}
            tickets={tickets}
            hours={liftHoursFor(r.id)}
            courses={openCourses}
          />
          <LiftHoursSection hours={liftHoursFor(r.id)} />
          <OpenNearbySection resort={r} />
          <HistorySection resortId={r.id} />
          <AdSlot place="resortMid" client={adsenseClient()} />
          <LiveCamSection cams={liveCamsFor(r.id)} resortName={r.name} />
          <ForecastSection forecast={forecast} today={todayInTokyo()} />
          <GelandeSnowSection snow={r.snow} />
          <SnowNearResort report={snow} areaKey={r.areaKey} />
          <SpecsSection resort={r} specs={resortSpecs(r)} drive={drive} />
          <HighlightsSection
            highlights={highlightsFor(r.id)}
            resortName={r.name}
          />
          <SeasonEndSection
            season={seasonEndFor(r.id)}
            startPostponed={outlookFor(r) !== undefined}
            openedOn={
              r.status === "open" || r.status === "paused"
                ? r.openingDate
                : undefined
            }
          />
          <CourseSection
            data={coursesFor(r.id)}
            status={courseStatusFor(r.id, todayInTokyo())}
            openToday={r.status === "open"}
            statusSource={openCourses?.source ?? courseStatusSource(r.id)}
            openCount={
              openCourses &&
              `${openCoursesAsOf(openCourses)}では、全${openCourses.total}本のうち${openCourses.open}本`
            }
          />
          <ParkSection park={parkFor(r.id)} today={todayInTokyo()} />
          {!r.longClosed && (
            <NightSection row={nightRowFor(r, todayInTokyo())} />
          )}
          {!r.longClosed && (
            <TicketSection
              tickets={tickets}
              officialUrl={r.url}
              resortName={r.name}
            />
          )}
          {!r.longClosed && (
            <TicketAffiliateSection
              affiliate={ticketAffiliateFor(r.id)}
              resortName={r.name}
            />
          )}
          <RentalSection rental={getRental(r.id)} />
          <SchoolSection lessons={schoolLessonsFor(r.id)} />
          <ResortMap resort={r} />
          <TrainSection routes={trainRoutesFor(r.id)} resortName={r.name} />
          <ShuttleSection shuttles={shuttlesFor(r.id)} />
          <DriveSection resort={r} estimates={drive} />
          <ParkingSection parking={parkingFor(r.id)} />
          <GroupSection resort={r} />
          {stayGuideFor(r.id) && (
            <Link
              href={`/resorts/${r.id}/stay`}
              className="tlink self-start text-sm font-semibold"
            >
              {r.name}の宿泊ガイド（{stayGuideFor(r.id)?.titleTail}）を見る
            </Link>
          )}
          <NearbyHotels resort={r} />
          <AdSlot place="resortBottom" client={adsenseClient()} />
          <FaqSection
            faqs={resortFaqs(r, tickets, todayInTokyo())}
            resortName={r.name}
          />
        </div>
        <ResortSidebar resort={r} />
      </div>
    </>
  );
}
