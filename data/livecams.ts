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
  {
    resortId: "kandatsu",
    url: "https://www.kandatsu.com/live-skislope/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "ishiuchi",
    url: "https://ishiuchi.or.jp/winter/livecamera/",
    label: "ゲレンデ内6か所のライブカメラ",
    note: "山頂・北丸山・ハツカ石・銀座ゲレンデなど",
    checkedAt: CHECKED,
  },
  {
    resortId: "yuzawa-kogen",
    url: "https://www.yuzawakogen.com/live_camera/",
    label: "ライブカメラ（レストラン前・ロープウェイ山頂）",
    checkedAt: CHECKED,
  },
  {
    resortId: "karuizawa-prince",
    url: "https://www.princehotels.co.jp/ski/karuizawa/winter/",
    label: "スキーセンター前のライブカメラ",
    note: "トップページの中ほどにあります",
    checkedAt: CHECKED,
  },
  {
    resortId: "nozawa",
    url: "https://nozawaski.com/winter/course/livecam_map/",
    label: "ライブカメラ設置場所マップ",
    note: "毛無山山頂から長坂ゲレンデ・駐車場まで",
    checkedAt: CHECKED,
  },
  {
    resortId: "hunter",
    url: "https://www.hunter.co.jp/winter/livecamera/",
    label: "ライブカメラ（山頂・山麓・キッズパーク）",
    checkedAt: CHECKED,
  },
  {
    resortId: "tambara",
    url: "https://www.tambara.co.jp/winter/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "kawaba",
    url: "https://www.kawaba.co.jp/live-camera/",
    label: "ライブカメラ（ゲレンデ・パーク・道路状況）",
    checkedAt: CHECKED,
  },
  {
    resortId: "marunuma",
    url: "https://www.marunuma.jp/winter/live/",
    label: "ライブ映像（バイオレットコース・ロープウェイ山頂）",
    checkedAt: CHECKED,
  },
  {
    resortId: "happo",
    url: "https://www.happo-one.jp/gelande/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "goryu",
    url: "https://www.hakubagoryu.jp/live-camera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "tsugaike",
    url: "https://www.tsugaike.gr.jp/livecamera",
    label: "白馬栂池ライブカメラ一覧",
    checkedAt: CHECKED,
  },
  {
    resortId: "manza",
    url: "https://www.princehotels.co.jp/ski/manza/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "muikamachi-hakkaisan",
    url: "https://www.princehotels.co.jp/ski/hakkaisan/winter/access/live_camera/",
    label: "YouTubeライブカメラ（山頂・山麓）",
    checkedAt: CHECKED,
  },
  {
    resortId: "suginohara",
    url: "https://www.princehotels.co.jp/ski/myoko/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "sugadaira",
    url: "https://www.youtube.com/watch?v=Pb4ITxXazSU",
    label: "ライブカメラ（YouTube）",
    note: "公式サイトのトップから案内されている配信",
    checkedAt: CHECKED,
  },
  {
    resortId: "iwatake",
    url: "https://iwatake.panomax.com/",
    label: "360°ライブカメラ（Panomax）",
    note: "公式サイトのトップから案内されている配信",
    checkedAt: CHECKED,
  },
];
