import { legLabel } from "@/components/resort/TrainSection";
import { driveFrom, formatMinutes } from "@/lib/drive";
import { liveCamsFor } from "@/lib/livecams";
import type { Resort } from "@/lib/resorts";
import { lessonPrice, schoolLessonsFor } from "@/lib/schools";
import { hasPublicShuttle } from "@/lib/shuttles";
import { formatTrainMinutes, trainRoutesFor } from "@/lib/trains";

/**
 * エリア・駅のページの一覧で、スキー場ごとに出す短い情報
 * （東京駅から車・電車の目安、シャトル、スクール、ライブカメラ）。データがない項目は出さない
 */
export function ResortFacts({
  resort: r,
  showDrive = true,
}: {
  resort: Resort;
  showDrive?: boolean;
}) {
  const drive = showDrive ? driveFrom(r, "tokyo") : undefined;
  const routes = trainRoutesFor(r.id);
  const withTotal = routes
    .filter((x) => x.total !== undefined)
    .sort((a, b) => (a.total ?? 0) - (b.total ?? 0))[0];
  const train = withTotal ?? routes[0];
  const school = schoolLessonsFor(r.id)[0];
  const items: string[] = [];
  if (drive)
    items.push(`東京駅から車で約${formatMinutes(drive.minutes)}（目安）`);
  if (train) {
    items.push(
      train.total !== undefined
        ? `電車で最速 約${formatTrainMinutes(train.total)}（${train.station.name}から${legLabel(train)}）`
        : `電車：${train.station.name}から${legLabel(train)}`,
    );
  } else if (hasPublicShuttle(r.id)) {
    items.push("シャトルバスあり");
  }
  if (school) items.push(`スクール ${lessonPrice(school)}〜`);
  if (liveCamsFor(r.id).length > 0) items.push("ライブカメラあり");
  if (items.length === 0) return null;
  return (
    <span className="flex flex-col gap-0.5 text-xs text-sub">
      {items.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </span>
  );
}
