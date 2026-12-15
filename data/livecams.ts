// スキー場のライブカメラ。各スキー場の公式サイト（または公式の案内する配信ページ）で確かめたものだけ入れる。
// - 情報サイト・まとめサイトが独自に置いているカメラは入れない
// - 公式ページ1つに複数のカメラが並んでいるときは、そのページを1件として入れる（note にカメラの場所を書く）

export type LiveCam = {
  resortId: string;
  url: string;
  /** リンクの見出し（例：「ゲレンデ内5か所のライブカメラ」） */
  label: string;
  note?: string;
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

const CHECKED = "2026-12-15";

export const LIVE_CAMS: LiveCam[] = [
  {
    resortId: "oze-iwakura",
    url: "https://www.oze-iwakura.co.jp/ski/slopeguide/live/",
    label: "ゲレンデ内5か所のライブカメラ",
    note: "雪の様子や混雑をリアルタイムで見られます",
    checkedAt: CHECKED,
  },
  {
    resortId: "norn",
    url: "https://norn.co.jp/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "parada",
    url: "https://saku-parada.jp/ski/livecam/",
    label: "ライブカメラ（北パラダゲレンデ・駐車場など）",
    checkedAt: CHECKED,
  },
  {
    resortId: "sunmeadows",
    url: "https://www.sunmeadows.co.jp/livecamera/",
    label: "ゲレンデのライブカメラ",
    note: "12/15時点で公式に「メンテナンス中」と出ています",
    checkedAt: CHECKED,
  },
  {
    resortId: "edelweiss",
    url: "https://edelsnow.com/live_camera.php",
    label: "ゲレンデのライブカメラ（3分ごとに更新）",
    checkedAt: CHECKED,
  },
  {
    resortId: "fujimi-panorama",
    url: "https://www.fujimipanorama.com/snow/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "minakami-kogen",
    url: "https://www.minakami-ski.jp/information/",
    label: "ライブカメラ・天気・リフト・道路状況",
    checkedAt: CHECKED,
  },
  {
    resortId: "gala",
    url: "https://gala.co.jp/livecam/",
    label: "ライブカメラ（中央エリア2か所・北エリア）",
    checkedAt: CHECKED,
  },
  {
    resortId: "naeba",
    url: "https://www.princehotels.co.jp/ski/naeba/livecamera/",
    label: "ライブカメラ（ホテル前・大斜面・筍平など）",
    checkedAt: CHECKED,
  },
  {
    resortId: "kagura",
    url: "https://www.princehotels.co.jp/ski/naeba/livecamera/",
    label: "ライブカメラ（苗場・かぐらのページ）",
    checkedAt: CHECKED,
  },
  {
    resortId: "kusatsu",
    url: "https://www.932-onsen.com/common/live/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-okushiga",
    url: "https://shigakogen-ski.or.jp/livecam/okushiga.html",
    label: "積雪状況ライブカメラ（志賀高原索道協会）",
    checkedAt: CHECKED,
  },
];
