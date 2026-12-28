// オープン日・営業状況の変更の記録（公式サイトで確かめて直したときに足す）。
// スキー場ページの「更新の記録」と、/updates（今日変わったこと）に出す。新しいものを上に足す。

export type HistoryEntry = {
  /** 公式で確かめてデータを直した日（YYYY-MM-DD） */
  date: string;
  resortId: string;
  /** 何が変わったか（例：「オープン日を12/19から12/24に変更（延期）」） */
  text: string;
};

export const HISTORY: HistoryEntry[] = [
  // 2026-12-28（夜の確認）
  {
    date: "2026-12-28",
    resortId: "x-jam",
    text: "12/28（月）の営業開始を公式で確認（延期・日程未定から。第1ペアリフトのみ）",
  },
  {
    date: "2026-12-28",
    resortId: "yomase",
    text: "12/28（月）の営業開始を公式で確認（延期・日程未定から。第1・第5ペアリフトのみ）",
  },
  {
    date: "2026-12-28",
    resortId: "karuizawa-snowpark",
    text: "12/28（月）の営業を公式で確認（第3ペアリフトとエッグコース）",
  },
  {
    date: "2026-12-28",
    resortId: "naspa",
    text: "オープン日が決定：12/29（火）10:00プレオープン（第4リフトとFコースのみ）",
  },
  {
    date: "2026-12-28",
    resortId: "chateau-shiozawa",
    text: "一部オープンの予定日を変更：12/29（火）（12/28から。積雪で変わる場合あり）",
  },
  {
    date: "2026-12-28",
    resortId: "nango",
    text: "オープンの目標日が決定：12/30（水）（延期・日程未定から）",
  },
  // 2026-12-28（朝の確認）
  {
    date: "2026-12-28",
    resortId: "iwappara",
    text: "12/28（月）の営業開始を公式で確認（中腹エリアの6コース、リフト3本）",
  },
  {
    date: "2026-12-28",
    resortId: "yuzawa-kogen",
    text: "12/28（月）のスキー営業開始を公式で確認（コスモス・パノラマの2コース）",
  },
  {
    date: "2026-12-28",
    resortId: "maiko",
    text: "12/28（月）の営業開始を公式で確認（センタークワッドリフトとパラダイスコースのみ）",
  },
  {
    date: "2026-12-28",
    resortId: "muika",
    text: "12/28（月）の営業開始を公式で確認（第1クワッドと第2ペア）",
  },
  {
    date: "2026-12-28",
    resortId: "chateraise-nobeyama",
    text: "12/28（月）の営業開始を公式で確認（バレーリフトとバレー1コースのみ）",
  },
  {
    date: "2026-12-28",
    resortId: "shiga-okushiga",
    text: "12/28（月）の営業開始を公式で確認（ゴンドラとリフト2本）",
  },
  {
    date: "2026-12-28",
    resortId: "shiga-maruike",
    text: "12/27（日）オープン（延期・日程未定から。第1トリプルリフトとCコースのみ）",
  },
  {
    date: "2026-12-28",
    resortId: "shiga-hoppo-bunadaira",
    text: "12/27（日）オープン（延期・日程未定から。ブナ平ゴンドラとブナ平ゲレンデ）",
  },
  {
    date: "2026-12-28",
    resortId: "yuzawa-park",
    text: "オープン日が決定：12/28（月）（大源太第7シングルリフトのみ）",
  },
  {
    date: "2026-12-28",
    resortId: "karuizawa-snowpark",
    text: "第3ペアリフトの営業開始日が決定：12/28（月）（エッグコースのみ）",
  },
  // 2026-12-27（14時すぎの確認）
  {
    date: "2026-12-27",
    resortId: "togari",
    text: "12/27（日）の営業開始を公式で確認（リフト4本すべて運行中）",
  },
  {
    date: "2026-12-27",
    resortId: "tateshina-tokyu",
    text: "12/27（日）13:00にオープン（アゼリアコースとスノーエスカレーターのみ。リフトは運休）",
  },
  {
    date: "2026-12-27",
    resortId: "yuzawa-nakazato",
    text: "12/27（日）の営業開始を公式で確認",
  },
  {
    date: "2026-12-27",
    resortId: "akakura-onsen",
    text: "12/27（日）の営業を公式で確認（延期・日程未定から。リフト5本・5コース）",
  },
  {
    date: "2026-12-27",
    resortId: "mt-t",
    text: "12/27（日）オープン（延期・日程未定から。ロープウェイと天神平ペアリフトを運行）",
  },
  {
    date: "2026-12-27",
    resortId: "fujiwara",
    text: "12/27（日）オープン（延期・日程未定から。第一・第二リフトを運行）",
  },
  {
    date: "2026-12-27",
    resortId: "kurohime",
    text: "12/27（日）に営業を再開（第2リフトを除く全リフトを運行）",
  },
  {
    date: "2026-12-27",
    resortId: "maiko",
    text: "オープン日が決定：12/28（月）（舞子エリアのセンタークワッドリフトのみ）",
  },
  {
    date: "2026-12-27",
    resortId: "yuzawa-kogen",
    text: "スキー営業の開始日が決定：12/28（月）（コスモス・パノラマの2コース）",
  },
  {
    date: "2026-12-27",
    resortId: "iwappara",
    text: "オープン日が決定：12/28（月）（中腹エリア）",
  },
  {
    date: "2026-12-27",
    resortId: "muika",
    text: "オープン日が決定：12/28（月）（第1クワッド・第2ペア、4コースの予定）",
  },
  {
    date: "2026-12-27",
    resortId: "chateau-shiozawa",
    text: "オープン日が決定：12/28（月）（一部オープンの予定。積雪で変わる場合あり）",
  },
  {
    date: "2026-12-27",
    resortId: "shiga-okushiga",
    text: "オープン日が決定：12/28（月）（第3・第4ゲレンデ。下山はゴンドラ）",
  },
  {
    date: "2026-12-27",
    resortId: "naspa",
    text: "ゲレンデのオープンは引き続き見合わせ、新しい日は未定（キッズガーデンのみ12/28から）",
  },
  {
    date: "2026-12-27",
    resortId: "listel",
    text: "オープンの目標日を12/28から12/29（火）に変更（雪不足で準備中）",
  },
  {
    date: "2026-12-27",
    resortId: "daikura",
    text: "12/30（水）のオープンを目指すと発表（雪の状況で変わる場合あり）",
  },
  // 2026-12-27（9時すぎの確認）
  {
    date: "2026-12-27",
    resortId: "kandatsu",
    text: "12/27（日）のオープンを公式で確認（A・Cリフト、5コース）",
  },
  {
    date: "2026-12-27",
    resortId: "gala",
    text: "12/27（日）のゲレンデオープンを公式で確認（メロディの一部・エンターテイメント・ジジ）",
  },
  {
    date: "2026-12-27",
    resortId: "ishiuchi",
    text: "12/27（日）オープン（延期・日程未定から。リフト・ゴンドラ5本、6コースの予定）",
  },
  {
    date: "2026-12-27",
    resortId: "joetsu-kokusai",
    text: "12/27（日）のオープンを公式で確認（リフト6本・4コース）",
  },
  {
    date: "2026-12-27",
    resortId: "muikamachi-hakkaisan",
    text: "12/27（日）の営業開始を公式で確認（リフト2本・2コース）",
  },
  {
    date: "2026-12-27",
    resortId: "suginohara",
    text: "12/27（日）の営業開始を公式で確認（杉ノ原ゴンドラを運行）",
  },
  {
    date: "2026-12-27",
    resortId: "charmant-hiuchi",
    text: "12/27（日）のオープンを公式で確認（第2・第3ペアリフト。第1クワッドは運休）",
  },
  {
    date: "2026-12-27",
    resortId: "iwatake",
    text: "12/27（日）のゲレンデオープンを公式で確認（ゴンドラとノース・イースト・サウスのリフト）",
  },
  {
    date: "2026-12-27",
    resortId: "romance",
    text: "12/27（日）のオープンを公式で確認",
  },
  {
    date: "2026-12-27",
    resortId: "kamui-misaka",
    text: "12/27（日）に営業再開（第1ペアリフト・レインボーコースのみ）",
  },
  {
    date: "2026-12-27",
    resortId: "togari",
    text: "12/27（日）10:00から営業開始と発表（12/28目標から前倒し）",
  },
  {
    date: "2026-12-27",
    resortId: "tateshina-tokyu",
    text: "12/27（日）の午後にオープン予定と発表（アゼリアコースのみ。リフトは運休）",
  },
  // 2026-12-27（8時すぎの確認）
  {
    date: "2026-12-27",
    resortId: "parada",
    text: "オープン日が決定：12/27（日）10:00から（北パラダの第1リフト・ラルゴコース。初滑り特別料金2,500円）",
  },
  // 2026-12-27（8時前の確認）
  {
    date: "2026-12-27",
    resortId: "madarao",
    text: "12/27（日）から滑走エリアを拡大（第1リフト・第2クワッドの2基、10コース。ナイターは中止）",
  },
  // 2026-12-26（23時すぎの確認）
  {
    date: "2026-12-26",
    resortId: "oguna-hotaka",
    text: "12/28（月）を目指していたオープンを見送り（積雪不足。新しい日は未定）",
  },
  // 2026-12-26（15時すぎの確認）
  {
    date: "2026-12-26",
    resortId: "akakura-kanko",
    text: "12/26（土）12:00にオープン（妙高高原スカイケーブルとホテル第5リフトを運行）",
  },
  {
    date: "2026-12-26",
    resortId: "myoko-runrun",
    text: "12/26（土）のオープンを公式で確認（ペアリフト1本・初心者コース）",
  },
  {
    date: "2026-12-26",
    resortId: "madarao",
    text: "12/26（土）オープン（延期・日程未定から。第1リフトを運行、4コース。ナイターは中止）",
  },
  {
    date: "2026-12-26",
    resortId: "fujiten",
    text: "12/26（土）11:00の再オープンを公式で確認（スラロームコース）",
  },
  {
    date: "2026-12-26",
    resortId: "tangram",
    text: "12/26（土）10:00から営業再開（第3リフト・ハートランドのみ）",
  },
  {
    date: "2026-12-26",
    resortId: "kandatsu",
    text: "オープン日が決定：12/27（日）（A・Cリフト）",
  },
  {
    date: "2026-12-26",
    resortId: "gala",
    text: "オープン日が決定：12/27（日）",
  },
  {
    date: "2026-12-26",
    resortId: "yuzawa-nakazato",
    text: "オープン日が決定：12/27（日）11:00から（第3リフトとスノーエスカレーター）",
  },
  {
    date: "2026-12-26",
    resortId: "muikamachi-hakkaisan",
    text: "オープン日が決定：12/27（日）（ロープウェーと第3高速リフト）",
  },
  {
    date: "2026-12-26",
    resortId: "iwatake",
    text: "スキー営業の開始日が決定：12/27（日）（イースト・ノース）",
  },
  {
    date: "2026-12-26",
    resortId: "romance",
    text: "オープン日が決定：12/27（日）（延期・日程未定から）",
  },
  {
    date: "2026-12-26",
    resortId: "joetsu-kokusai",
    text: "オープン予定日を発表：12/27（日）。一部滑走の予定で、雪の状況により変わる場合あり",
  },
  {
    date: "2026-12-26",
    resortId: "naspa",
    text: "12/27（日）正午の状況を見て、オープンを判断すると発表",
  },
  {
    date: "2026-12-26",
    resortId: "chateau-shiozawa",
    text: "12/26・27はクローズ。年末の営業に向けて準備中と発表",
  },
  // 2026-12-26（朝の確認）
  {
    date: "2026-12-26",
    resortId: "oze-iwakura",
    text: "12/26（土）のオープンを公式で確認（ファミリーコースのみ）",
  },
  {
    date: "2026-12-26",
    resortId: "katashina",
    text: "12/26（土）のオープンを公式で確認（あやめコース・第1リフトのみ）",
  },
  {
    date: "2026-12-26",
    resortId: "fujimi-panorama",
    text: "12/26（土）のオープンを公式で確認（ゴンドラを運行、山頂エリアのみ）",
  },
  {
    date: "2026-12-26",
    resortId: "cortina",
    text: "12/26（土）オープン（延期から）",
  },
  {
    date: "2026-12-26",
    resortId: "norikura-hakuba",
    text: "12/26（土）オープン（延期・日程未定から。アルプス第1ペアリフトを運行）",
  },
  {
    date: "2026-12-26",
    resortId: "minowa",
    text: "12/26（土）オープン（延期・日程未定から。Bリフトを運行）",
  },
  {
    date: "2026-12-26",
    resortId: "minenohara",
    text: "12/26（土）のオープンを公式で確認（リフト1基・1コース）",
  },
  {
    date: "2026-12-26",
    resortId: "shirakaba-kokusai",
    text: "12/26（土）のオープンを公式で確認（クワッドリフト、メインコースの下部のみ）",
  },
  {
    date: "2026-12-26",
    resortId: "blanche",
    text: "12/26（土）のオープンを公式で確認（クワッドリフト1本）",
  },
  {
    date: "2026-12-26",
    resortId: "ikenotaira",
    text: "12/26（土）の営業開始を公式で確認",
  },
  {
    date: "2026-12-26",
    resortId: "chateraise-koumi",
    text: "12/23（水）にオープンしていたことを公式で確認（Eコースのみ）",
  },
  {
    date: "2026-12-26",
    resortId: "nozawa",
    text: "12/26（土）から滑走営業を再開（やまびこDコースのみ。下山はゴンドラ）",
  },
  {
    date: "2026-12-26",
    resortId: "sanosaka",
    text: "12/26（土）から営業再開（パラダイス・パラダイスダウンヒル）",
  },
  {
    date: "2026-12-26",
    resortId: "fujiten",
    text: "12/26（土）11:00から再オープンすると発表（スラロームコース）",
  },
  {
    date: "2026-12-26",
    resortId: "kurohime",
    text: "12/26（土）は第3ペアリフトとファミリーパークのみ営業。圧雪なしで、滑走には向かないと案内",
  },
  {
    date: "2026-12-26",
    resortId: "chateraise-nobeyama",
    text: "オープン予定日が決定：12/28（月）。はじめはバレー1コースのみ",
  },
  {
    date: "2026-12-26",
    resortId: "charmant-hiuchi",
    text: "オープン予定日が決定：12/27（日）。状況により変わる場合あり",
  },
  {
    date: "2026-12-26",
    resortId: "kandatsu",
    text: "12/26（土）までクローズ。27日のオープン可否は26日15時ごろに判断",
  },
  {
    date: "2026-12-26",
    resortId: "yuzawa-nakazato",
    text: "12/27（日）か12/28（月）のオープンを目指すと発表",
  },
  {
    date: "2026-12-26",
    resortId: "muikamachi-hakkaisan",
    text: "12/27（日）の営業開始を目指して準備中と発表",
  },
  {
    date: "2026-12-25",
    resortId: "gala",
    text: "オープン延期（12/26まで観光営業・27日の可否は26日14時に発表）",
  },
  // 2026-12-25（夕方の確認）
  {
    date: "2026-12-25",
    resortId: "nihonmatsu-shiozawa",
    text: "12/26（土）予定のオープンを延期（積雪不足。新しい日は未定）",
  },
  {
    date: "2026-12-25",
    resortId: "royal-hill",
    text: "12/25（金）にプレオープン（アルペンコース・第1クワッドリフト）",
  },
  {
    date: "2026-12-25",
    resortId: "edelweiss",
    text: "12/25（金）から営業（プロムナードコース・第1クワッドリフト）",
  },
  {
    date: "2026-12-25",
    resortId: "okutone",
    text: "12/25（金）予定のプレオープンを延期（積雪不足。新しい日は未定）",
  },
  // 2026-12-25（昼の確認）
  {
    date: "2026-12-25",
    resortId: "akakura-onsen",
    text: "12/25（金）予定のプレオープンを延期（積雪不足。新しい日は未定）",
  },
  {
    date: "2026-12-25",
    resortId: "ikenotaira",
    text: "12/26（土）にプレオープン予定と発表（延期・日程未定から）",
  },
  // 2026-12-25（朝の確認）
  {
    date: "2026-12-25",
    resortId: "sanosaka",
    text: "12/25（金）は天候の悪化が見込まれるため終日クローズ。26日の営業は25日中に案内",
  },
  {
    date: "2026-12-25",
    resortId: "oze-iwakura",
    text: "オープン日が決定：12/26（土）。はじめはファミリーコースのみ",
  },
  {
    date: "2026-12-25",
    resortId: "houdaigi",
    text: "オープン：12/25（金）から営業開始",
  },
  {
    date: "2026-12-25",
    resortId: "suginohara",
    text: "今季のリフト券・レンタルの料金に更新（1日券9,000円）",
  },
  {
    date: "2026-12-25",
    resortId: "katashina",
    text: "今季のリフト券の料金に更新（平日4,200円・土日祝5,400円）",
  },
  // 2026-12-24（夕方の確認）
  {
    date: "2026-12-24",
    resortId: "kashimayari",
    text: "オープン：12/24（木）から営業開始（第2ペア・第6クワッドが運行）",
  },
  {
    date: "2026-12-24",
    resortId: "fujiten",
    text: "12/25（金）はクローズ（コースの状態が悪化）。26日は当日朝に発表、27日に営業再開の予定",
  },
  {
    date: "2026-12-24",
    resortId: "kurohime",
    text: "12/25（金）は営業休止（融雪で積雪不足）。26日以降は積雪を見て判断",
  },
  {
    date: "2026-12-24",
    resortId: "suginohara",
    text: "オープン予定日を12/26（土）から12/27（日）に変更（再延期）",
  },
  {
    date: "2026-12-24",
    resortId: "parada",
    text: "オープンを再延期：12/27（日）午後か12/28（月）の予定（12/26の目標から）",
  },
  {
    date: "2026-12-24",
    resortId: "maiko",
    text: "12/28（月）の営業開始を目指すと発表（延期・日程未定から）",
  },
  {
    date: "2026-12-24",
    resortId: "togari",
    text: "12/28（月）のオープンを目指すと発表（延期・日程未定から）。可否は12/27（日）に判断",
  },
  // 2026-12-24
  {
    date: "2026-12-24",
    resortId: "nikko-yumoto",
    text: "12/25（金）予定のオープンを延期（積雪不足。25日は式典のみでリフトは運休。新しい日は未定）",
  },
  {
    date: "2026-12-24",
    resortId: "norn",
    text: "オープン：12/24（木）から営業開始（Eコース・第2リフト）",
  },
  {
    date: "2026-12-24",
    resortId: "adatara",
    text: "オープン：12/24（木）から営業開始（一部のコースのみ）",
  },
  {
    date: "2026-12-24",
    resortId: "fujiten",
    text: "オープン：12/24（木）から営業開始（スラロームコース）",
  },
  {
    date: "2026-12-24",
    resortId: "sunmeadows",
    text: "オープン：12/24（木）から営業開始（G2コース）",
  },
  {
    date: "2026-12-24",
    resortId: "oze-tokura",
    text: "オープン：12/24（木）から営業開始（第2ペアAリフト沿いのみ・リフト無料）",
  },
  {
    date: "2026-12-24",
    resortId: "kurohime",
    text: "オープン：12/24（木）から営業開始（第3リフトとファミリーパークのみ。公式は「滑走には適さない」と案内）",
  },
  {
    date: "2026-12-24",
    resortId: "kagura",
    text: "営業再開：12/23（水）からかぐらエリアの営業再開を公式で確認",
  },
  {
    date: "2026-12-24",
    resortId: "okutadami",
    text: "営業再開：12/22（火）から営業再開（丸山ゲレンデのみ）を公式で確認",
  },
  {
    date: "2026-12-24",
    resortId: "yachiho",
    text: "営業再開：12/20（日）からの再オープンを公式で確認",
  },
  {
    date: "2026-12-24",
    resortId: "tangram",
    text: "滑走営業を休止：12/24（木）〜26（土）。27日（日）の再開を目指し、26日夕方に発表予定",
  },
  {
    date: "2026-12-24",
    resortId: "kamui-misaka",
    text: "臨時休業：12/24（木）〜26（土）。27日（日）の再開を目指している",
  },
  {
    date: "2026-12-24",
    resortId: "karuizawa-snowpark",
    text: "リフト・コースの営業開始が未定に（12/26開始の予定から）。12/24からキッズパークとちびっこゲレンデのみ営業",
  },
  {
    date: "2026-12-24",
    resortId: "royal-hill",
    text: "12/25（金）にプレオープン予定と発表（延期・日程未定から）",
  },
  {
    date: "2026-12-24",
    resortId: "okutone",
    text: "12/25（金）にプレオープン予定と発表（延期・日程未定から）",
  },
  {
    date: "2026-12-24",
    resortId: "tateshina-tokyu",
    text: "12/25（金）予定のオープンを再延期。12/27（日）に開けるかを12/26（土）に判断",
  },
  {
    date: "2026-12-24",
    resortId: "joetsu-kokusai",
    text: "延期の見込みを更新：12/26（土）までオープンを見合わせ（12/25までから）。27日以降は後日発表",
  },
  {
    date: "2026-12-24",
    resortId: "tadami",
    text: "オープン延期：雪不足でゲレンデ閉鎖中（新しい日は未定）",
  },
  // 2026-12-23（夕方の確認）
  {
    date: "2026-12-23",
    resortId: "norn",
    text: "オープン日が決定：12/24（木）にオープン（延期・日程未定から）",
  },
  {
    date: "2026-12-23",
    resortId: "kashimayari",
    text: "オープン日が決定：12/24（木）から営業開始（一部エリア限定。延期・日程未定から）",
  },
  {
    date: "2026-12-23",
    resortId: "adatara",
    text: "オープン日が決定：12/24（木）にオープン（延期・日程未定から）",
  },
  {
    date: "2026-12-23",
    resortId: "fujiten",
    text: "オープン日が決定：12/24（木）にオープン（「12月下旬」から）",
  },
  {
    date: "2026-12-23",
    resortId: "akakura-onsen",
    text: "12/25（金）にプレオープン予定と発表（延期・日程未定から）",
  },
  {
    date: "2026-12-23",
    resortId: "oguna-hotaka",
    text: "12/25（金）予定のオープンを延期（積雪不足。新しい日は未定）",
  },
  {
    date: "2026-12-23",
    resortId: "hakkaisan-sanroku",
    text: "12/25（金）予定のオープンを延期（積雪不足。新しい日は未定）",
  },
  {
    date: "2026-12-23",
    resortId: "minakami-kogen",
    text: "延期の見込みを更新：12/26（土）までゲレンデはクローズ、キッズパークのみ12/25（金）から営業予定",
  },
  {
    date: "2026-12-23",
    resortId: "joetsu-kokusai",
    text: "延期の見込みを更新：12/25（金）までオープンを見合わせ（12/24までから）。26日以降は後日発表",
  },
  // 2026-12-23
  {
    date: "2026-12-23",
    resortId: "kurumayama",
    text: "12/23（水）にオープン（ファミリーコース）",
  },
  {
    date: "2026-12-23",
    resortId: "palcall",
    text: "12/23（水）にオープン（滑走可能コースは D2・D3・D4）",
  },
  {
    date: "2026-12-23",
    resortId: "jigatake",
    text: "12/23（水）にオープン（一部滑走可）",
  },
  {
    date: "2026-12-23",
    resortId: "sanosaka",
    text: "12/23（水）に限定オープン（パラダイス〜パラダイスダウンヒル）",
  },
  // 2026-12-22（夜の確認）
  {
    date: "2026-12-22",
    resortId: "edelweiss",
    text: "12/25（金）から営業と発表（プロムナードコース・第1クワッドリフト）",
  },
  {
    date: "2026-12-22",
    resortId: "kurumayama",
    text: "オープン日が決定：12/23（水）（オープン時はファミリーコース）",
  },
  {
    date: "2026-12-22",
    resortId: "palcall",
    text: "オープン日が決定：12/23（水）から営業開始",
  },
  {
    date: "2026-12-22",
    resortId: "sanosaka",
    text: "12/23（水）から限定オープン（滑れるのはパラダイス〜パラダイスダウンヒルだけ）",
  },
  {
    date: "2026-12-22",
    resortId: "houdaigi",
    text: "オープン日が決定：12/25（金）",
  },
  {
    date: "2026-12-22",
    resortId: "fujimi-panorama",
    text: "オープン日が決定：12/26（土）",
  },
  {
    date: "2026-12-22",
    resortId: "akakura-kanko",
    text: "12/26（土）オープン予定と発表",
  },
  {
    date: "2026-12-22",
    resortId: "x-jam",
    text: "12/26予定のオープンを再延期（日程未定）",
  },
  {
    date: "2026-12-22",
    resortId: "yomase",
    text: "12/26予定のオープンを再延期（日程未定）",
  },
  {
    date: "2026-12-22",
    resortId: "listel",
    text: "12/25のオープンを延期（12/28に向けて準備中）",
  },
  {
    date: "2026-12-22",
    resortId: "joetsu-kokusai",
    text: "オープン延期の見込みを更新（12/24まで見合わせ・25日以降は降雪を見て案内）",
  },
  {
    date: "2026-12-22",
    resortId: "karuizawa-snowpark",
    text: "12/24はキッズパークとちびっこゲレンデだけ営業、リフトとエッグコースは12/26からの予定",
  },
  // 2026-12-22
  {
    date: "2026-12-22",
    resortId: "kusatsu",
    text: "12/22（火）に一部オープン（滑れるのは天狗山のファミリーゲレンデだけ）",
  },
  {
    date: "2026-12-22",
    resortId: "shirakaba-kokusai",
    text: "オープン予定日を12/26（土）に設定（メインコース1本から。正式な決定は12/24ごろ）",
  },
  {
    date: "2026-12-22",
    resortId: "cortina",
    text: "オープン延期の見込みを更新（休場を12/25まで延長）",
  },
  {
    date: "2026-12-22",
    resortId: "kawaba",
    text: "一時休業から営業再開（滑れるのは桜川コース。桜川エクスプレスを運行）",
  },
  {
    date: "2026-12-22",
    resortId: "tangram",
    text: "12/22（火）に一部オープン",
  },
  {
    date: "2026-12-22",
    resortId: "togakushi",
    text: "12/22（火）にオープン（初日は越水第二ペアリフトのみ）",
  },
  {
    date: "2026-12-22",
    resortId: "naeba",
    text: "12/22（火）にオープン（滑れるのは「J1 筍平ゲレンデ」の1コースだけ）",
  },
  // 2026-12-21（夜の臨時確認）
  {
    date: "2026-12-21",
    resortId: "muika",
    text: "12/24（木）予定のオープンを延期（積雪不足。新しい日は未定）",
  },
  // 2026-12-21（夕方の臨時確認）
  {
    date: "2026-12-21",
    resortId: "iizuna",
    text: "12/24（木）予定のオープンを延期（新しい日は未定・準備が整い次第発表）",
  },
  {
    date: "2026-12-21",
    resortId: "okutadami",
    text: "一時休業から、12/22（火）に営業再開と発表（当面は山頂丸山ゲレンデのみ）",
  },
  {
    date: "2026-12-21",
    resortId: "nozawa",
    text: "滑走営業の再開の見込みを更新：12/28（月）のオープン（やまびこDコース）を目指す。12/27までは観光ゴンドラのみ",
  },
  // 2026-12-21（午後の確認）
  {
    date: "2026-12-21",
    resortId: "togakushi",
    text: "オープン日が決定：12/22（火）から営業開始（初日は越水第二ペアリフトのみ）",
  },
  {
    date: "2026-12-21",
    resortId: "tangram",
    text: "12/22（火）から一部オープンと発表",
  },
  {
    date: "2026-12-21",
    resortId: "jigatake",
    text: "オープン日が決定：12/23（水）から営業開始（初日は第1ペアリフト・エコーゲレンデの一部）",
  },
  {
    date: "2026-12-21",
    resortId: "kagura",
    text: "12/23（水）から、かぐらエリアの営業を再開と発表（田代エリアは12/26以降の予定）",
  },
  {
    date: "2026-12-21",
    resortId: "katashina",
    text: "オープン日を12/24から12/26（土）に変更（延期）",
  },
  {
    date: "2026-12-21",
    resortId: "naspa",
    text: "12/24のオープンを延期（新しい日は未定）",
  },
  {
    date: "2026-12-21",
    resortId: "joetsu-kokusai",
    text: "オープン延期の見込みを更新（12/22まで見合わせ → 12/23まで見合わせ・24日以降は降雪を見て案内）",
  },
  // 2026-12-21
  {
    date: "2026-12-21",
    resortId: "muika",
    text: "オープン日を「確認中」から 12/24（予定）に変更",
  },
  // 2026-12-20（夕方の臨時確認）
  {
    date: "2026-12-20",
    resortId: "minakami-kogen",
    text: "オープン延期の見込みを更新（12/22までクローズ → 12/25までクローズ・26日以降は後日発表）",
  },
  {
    date: "2026-12-20",
    resortId: "joetsu-kokusai",
    text: "オープン延期の見込みを更新（12/21まで見合わせ → 12/22まで見合わせ・23日以降は降雪を見て案内）",
  },
  {
    date: "2026-12-20",
    resortId: "tangram",
    text: "オープン延期の見込みを更新（12/21まで見合わせ・22日以降は21日午前に発表）",
  },
  {
    date: "2026-12-20",
    resortId: "parada",
    text: "「オープン延期（日程未定）」から「12/26のオープンを目標」に変更（正式な日は後日発表）",
  },
  {
    date: "2026-12-20",
    resortId: "nozawa",
    text: "一時休業の案内を更新（12/22まで観光ゴンドラのみ・22日にあらためて案内）",
  },
  // 2026-12-20（未明の確認）
  {
    date: "2026-12-20",
    resortId: "x-jam",
    text: "オープン予定日を12/23から12/26に変更（積雪がないため延期）",
  },
  {
    date: "2026-12-20",
    resortId: "yomase",
    text: "オープン予定日を12/23から12/26に変更（積雪がないため延期）",
  },
  {
    date: "2026-12-20",
    resortId: "chateau-shiozawa",
    text: "12/26予定から「オープン延期（日程未定）」に変更（積雪不足）",
  },
  {
    date: "2026-12-20",
    resortId: "joetsu-kokusai",
    text: "オープン延期の見込みを更新（12/21まで見合わせ・22日以降は降雪を見て案内）",
  },
  {
    date: "2026-12-20",
    resortId: "ikenotaira",
    text: "「最短12/20を目指す」から「オープン延期（日程未定）」に変更（積雪不足）",
  },
  {
    date: "2026-12-20",
    resortId: "muika",
    text: "12/24予定から「確認中」に変更（公式は「営業開始日は決まり次第お知らせ」）",
  },
  // 2026-12-19（夕方の確認）
  {
    date: "2026-12-19",
    resortId: "manza",
    text: "12/19にオープン（コース1/14・リフト1/4）",
  },
  {
    date: "2026-12-19",
    resortId: "kamui-misaka",
    text: "12/19にオープン（第1ペアリフト・レインボーコース）",
  },
  {
    date: "2026-12-19",
    resortId: "kusatsu",
    text: "「確認中」から「オープン延期（日程未定）」に変更（12/18予定のゲレンデオープンは積雪不足で延期）",
  },
  {
    date: "2026-12-19",
    resortId: "sanosaka",
    text: "「確認中」から「オープン延期（日程未定）」に変更（12/18予定の営業開始は積雪状況により延期）",
  },
  {
    date: "2026-12-19",
    resortId: "edelweiss",
    text: "オープン日（12/19）を「確認中」に変更（公式のゲレンデ情報が調整中）",
  },
  {
    date: "2026-12-19",
    resortId: "yuzawa-park",
    text: "オープン日（12/19）を「確認中」に変更（当日の営業案内が出ていない）",
  },
  {
    date: "2026-12-19",
    resortId: "tadami",
    text: "オープン日（12/19）を「確認中」に変更（公式は「12/19オープン予定」のまま）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-higashitateyama",
    text: "12/19のオープンは見送り。12/19から観光ゴンドラのみ営業（滑走はできない）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-sunvalley",
    text: "オープン日（12/19）を「オープン延期（日程未定）」に変更（積雪が少なく、リフトは運休）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-maruike",
    text: "オープン日（12/19）を「オープン延期（日程未定）」に変更（積雪が少なく、リフトは運休）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-hasuike",
    text: "オープン日（12/19）を「オープン延期（日程未定）」に変更（積雪が少なく、リフトは運休）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-giant",
    text: "オープン日（12/19）を「オープン延期（日程未定）」に変更（積雪が少なく、リフトは運休）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-hoppo-bunadaira",
    text: "オープン日（12/19）を「オープン延期（日程未定）」に変更（積雪が少なく、リフトは運休）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-nishitateyama",
    text: "オープン日（12/19）を「オープン延期（日程未定）」に変更（積雪が少なく、リフトは運休）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-terakoya",
    text: "オープン日（12/19）を「オープン延期（日程未定）」に変更（積雪が少なく、リフトは運休）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-tanne",
    text: "オープン日（12/19）を「オープン延期（日程未定）」に変更（積雪が少なく、リフトは運休）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-ichinose-diamond",
    text: "オープン日（12/19）を「オープン延期（日程未定）」に変更（積雪が少なく、リフトは運休）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-ichinose-yamanokami",
    text: "オープン日（12/19）を「オープン延期（日程未定）」に変更（積雪が少なく、リフトは運休）",
  },
  {
    date: "2026-12-19",
    resortId: "shiga-ichinose-family",
    text: "12/18の12時から営業を再開（第2ペアリフトA線）",
  },
  {
    date: "2026-12-19",
    resortId: "happo",
    text: "12/19に営業を再開",
  },
  {
    date: "2026-12-19",
    resortId: "kawaba",
    text: "一時休業を12/21まで延長。12/22から営業再開の予定",
  },
  {
    date: "2026-12-19",
    resortId: "ryuo",
    text: "12/20の10時から営業再開と発表（Aコース・Crystalコース）",
  },
  {
    date: "2026-12-19",
    resortId: "yachiho",
    text: "12/20に再オープンと決定（第4リフト・第4コース）",
  },
  {
    date: "2026-12-19",
    resortId: "kagura",
    text: "12/19・20も営業見合わせ。田代エリアのオープンも延期",
  },
  // 2026-12-18
  {
    date: "2026-12-18",
    resortId: "echo-valley",
    text: "休業中に変更（2020-21シーズンから休業が続いている）",
  },
  {
    date: "2026-12-18",
    resortId: "kusatsu",
    text: "オープン日（12/18）を「確認中」に変更",
  },
  {
    date: "2026-12-18",
    resortId: "sanosaka",
    text: "オープン日（12/18）を「確認中」に変更（12/18はコース・リフトとも運行なし）",
  },
  {
    date: "2026-12-18",
    resortId: "iwatake",
    text: "12/18から観光営業のみ。スキーの営業開始は未定",
  },
  { date: "2026-12-18", resortId: "kawaba", text: "一時休業を12/20まで延長" },
  // 2026-12-17
  { date: "2026-12-17", resortId: "hunter", text: "12/18から営業を再開" },
  { date: "2026-12-17", resortId: "happo", text: "12/19から営業を再開" },
  {
    date: "2026-12-17",
    resortId: "yunomaru",
    text: "12/19 9時から第5リフトで営業を再開",
  },
  {
    date: "2026-12-17",
    resortId: "sunmeadows",
    text: "オープン日を12/19から12/24に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "oze-tokura",
    text: "オープン日を12/21から12/24に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "blanche",
    text: "オープン日を12/19から12/26に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "suginohara",
    text: "オープン日を12/19から12/26に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "listel",
    text: "オープン日を12/19から12/25に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "karuizawa-snowpark",
    text: "オープン日を12/19から12/24に変更（延期）",
  },
  {
    date: "2026-12-17",
    resortId: "tateshina-tokyu",
    text: "オープン日を12/18から12/25に変更（延期。可否は12/23に判断）",
  },
  {
    date: "2026-12-17",
    resortId: "fujiten",
    text: "オープンの目安を「12月中旬」から「12月下旬」に変更",
  },
  {
    date: "2026-12-17",
    resortId: "iizuna",
    text: "オープン日を「12月下旬」に変更（公式は12月下旬OPEN予定の記載のみ）",
  },
  {
    date: "2026-12-17",
    resortId: "minakami-kogen",
    text: "オープンを延期（12/22までクローズ・23日以降は後日発表）",
  },
  {
    date: "2026-12-17",
    resortId: "chateraise-nobeyama",
    text: "オープンを延期（12/25ごろ〜年末の見込み）",
  },
  {
    date: "2026-12-17",
    resortId: "chateraise-koumi",
    text: "オープンを延期（12/23前後を予定・12/21ごろ発表）",
  },
  {
    date: "2026-12-17",
    resortId: "inawashiro",
    text: "オープンを延期（12/30までの営業開始を目指して準備中）",
  },
  ...[
    "gala",
    "maiko",
    "fujimi-panorama",
    "kurumayama",
    "mt-t",
    "yuzawa-nakazato",
    "akakura-kanko",
    "charmant-hiuchi",
    "kashimayari",
    "togakushi",
    "minenohara",
    "parada",
    "takahata",
    "daikura",
    "nango",
    "hinoemata",
    "numajiri",
    "naeba",
    "muikamachi-hakkaisan",
    "iwappara",
    "fujiwara",
    "togari",
  ].map((resortId) => ({
    date: "2026-12-17",
    resortId,
    text: "オープンを延期（日程未定）",
  })),
];
