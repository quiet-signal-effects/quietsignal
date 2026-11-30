(() => {
  // dist/catalog.mjs
  var catalog = [
    ["0\u7CFB\u65B0\u5E79\u7DDA", "\u56FD\u9244\u30FBJR\uFF0F0\u7CFB", "bullet", "#fbf9df", "#3f75b9", true],
    ["100\u7CFB\u65B0\u5E79\u7DDA", "\u56FD\u9244\u30FBJR\uFF0F100\u7CFB", "bullet", "#ecf3ea", "#3965a2", true],
    ["200\u7CFB\u65B0\u5E79\u7DDA", "\u56FD\u9244\u30FBJR\u6771\u65E5\u672C\uFF0F200\u7CFB", "bullet", "#f2f0dc", "#31896b", true],
    ["300\u7CFB\u65B0\u5E79\u7DDA", "JR\u6771\u6D77\u30FBJR\u897F\u65E5\u672C\uFF0F300\u7CFB", "bullet", "#e2eef0", "#2b66a1", true],
    ["N700S\u65B0\u5E79\u7DDA", "JR\u6771\u6D77\u30FBJR\u897F\u65E5\u672C\uFF0FN700S", "bullet", "#f7f6ef", "#294d9a"],
    ["\u3064\u3070\u3081", "JR\u4E5D\u5DDE\uFF0F800\u7CFB", "bullet", "#fff8ed", "#b9283a"],
    ["\u306F\u3084\u3076\u3055", "JR\u6771\u65E5\u672C\uFF0FE5\u7CFB", "bullet", "#42bba4", "#df5090"],
    ["\u3053\u307E\u3061", "JR\u6771\u65E5\u672C\uFF0FE6\u7CFB", "bullet", "#d44447", "#d5d5d5"],
    ["\u304B\u304C\u3084\u304D", "JR\u6771\u65E5\u672C\uFF0FE7\u7CFB", "bullet", "#deebe8", "#a77745"],
    ["\u3042\u305A\u3055", "JR\u6771\u65E5\u672C\uFF0FE353\u7CFB", "express", "#eae8ec", "#7658a0"],
    ["\u6210\u7530\u30A8\u30AF\u30B9\u30D7\u30EC\u30B9", "JR\u6771\u65E5\u672C\uFF0FE259\u7CFB", "express", "#f1eeee", "#da3e42"],
    ["\u30B9\u30DA\u30FC\u30B7\u30A2 X", "\u6771\u6B66\u9244\u9053\uFF0FN100\u7CFB", "express", "#eeeae4", "#bab3a2"],
    ["\u3072\u306E\u3068\u308A", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F80000\u7CFB", "express", "#b52642", "#e76162"],
    ["\u3057\u307E\u304B\u305C", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F50000\u7CFB", "express", "#3097bd", "#f5e5a4"],
    ["\u3057\u304A\u304B\u305C\u30FB\u3044\u3057\u3065\u3061", "JR\u56DB\u56FD\uFF0F8600\u7CFB", "express", "#d9e3dc", "#f97649"],
    ["\u767D\u3044\u30BD\u30CB\u30C3\u30AF", "JR\u4E5D\u5DDE\uFF0F885\u7CFB", "express", "#f7f3e4", "#326ec1"],
    ["733\u7CFB\uFF08\u672D\u5E4C\u570F\uFF09", "JR\u5317\u6D77\u9053\uFF0F733\u7CFB", "electric", "#e0e5e4", "#85a743"],
    ["E721\u7CFB\uFF08\u4ED9\u53F0\u570F\uFF09", "JR\u6771\u65E5\u672C\uFF0FE721\u7CFB", "electric", "#e5e9df", "#45834e"],
    ["E129\u7CFB\uFF08\u65B0\u6F5F\u5730\u533A\uFF09", "JR\u6771\u65E5\u672C\uFF0FE129\u7CFB", "electric", "#e1e8e3", "#df9764"],
    ["\u5C71\u624B\u7DDA", "JR\u6771\u65E5\u672C\uFF0FE235\u7CFB", "electric", "#e2e7da", "#9ed043"],
    ["\u4E2D\u592E\u7DDA\u5FEB\u901F", "JR\u6771\u65E5\u672C\uFF0FE233\u7CFB", "electric", "#e5e7e0", "#f17f37"],
    ["\u6614\u306E\u4E2D\u592E\u7DDA", "\u56FD\u9244\u30FBJR\u6771\u65E5\u672C\uFF0F101\u7CFB", "electric", "#f68a49", "#ce6829", true],
    ["315\u7CFB", "JR\u6771\u6D77\uFF0F315\u7CFB", "electric", "#d8dce2", "#e47735"],
    ["\u65B0\u5FEB\u901F", "JR\u897F\u65E5\u672C\uFF0F225\u7CFB", "electric", "#d6d9da", "#8d7665"],
    ["\u5927\u962A\u74B0\u72B6\u7DDA", "JR\u897F\u65E5\u672C\uFF0F323\u7CFB", "electric", "#dfe0dc", "#e26345"],
    ["Red Wing", "JR\u897F\u65E5\u672C\uFF0F227\u7CFB", "electric", "#e5e8e8", "#cf3c4f"],
    ["\u30DE\u30EA\u30F3\u30E9\u30A4\u30CA\u30FC", "JR\u56DB\u56FD\uFF0F5000\u7CFB", "electric", "#e2e9e8", "#2487b5"],
    ["813\u7CFB", "JR\u4E5D\u5DDE\uFF0F813\u7CFB", "electric", "#dedede", "#bb3a40"],
    ["\u3086\u3044\u30EC\u30FC\u30EB", "\u6C96\u7E04\u90FD\u5E02\u30E2\u30CE\u30EC\u30FC\u30EB\uFF0F3000\u5F62", "mono", "#f1eee5", "#ae4240"],
    ["DECMO", "JR\u5317\u6D77\u9053\uFF0FH100\u5F62", "diesel", "#dee5e2", "#8eb56a"],
    ["\u5317\u6597", "JR\u5317\u6D77\u9053\uFF0F\u30AD\u30CF261\u7CFB", "diesel", "#f0eee5", "#715389"],
    ["\u30AD\u30CF40\u5F62\uFF08\u6731\u8272\uFF09", "\u56FD\u9244\u30FBJR\u5404\u793E\u306A\u3069\uFF0F\u30AD\u30CF40\u5F62", "diesel", "#ee7849", "#cc5533"],
    ["\u30AD\u30CF58\u7CFB\uFF08\u56FD\u9244\u6025\u884C\u8272\uFF09", "\u56FD\u9244\u30FBJR\u5404\u793E\u306A\u3069\uFF0F\u30AD\u30CF58\u7CFB", "diesel", "#ecd6a1", "#af4f49", true],
    ["\u6614\u306E\u306F\u307E\u304B\u305C", "\u56FD\u9244\u30FBJR\u897F\u65E5\u672C\u306A\u3069\uFF0F\u30AD\u30CF181\u7CFB", "diesel", "#ecd6a3", "#9f4946", true],
    ["\u30AD\u30CF110\u7CFB", "JR\u6771\u65E5\u672C\uFF0F\u30AD\u30CF110\u7CFB", "diesel", "#ede8da", "#42856a"],
    ["\u30AD\u30CF85\u7CFB\uFF08\u3072\u3060\u30FB\u5357\u7D00\uFF09", "JR\u6771\u6D77\u6642\u4EE3\u306E\u30AD\u30CF85\u7CFB", "diesel", "#dddfe3", "#e88845", true],
    ["\u30AD\u30CF25\u5F62", "JR\u6771\u6D77\uFF0F\u30AD\u30CF25\u5F62", "diesel", "#e3e6e6", "#e58c58"],
    ["\u30B9\u30FC\u30D1\u30FC\u304A\u304D", "JR\u897F\u65E5\u672C\uFF0F\u30AD\u30CF187\u7CFB", "diesel", "#dbe6e5", "#386b9e"],
    ["\u5357\u98A8", "JR\u56DB\u56FD\uFF0F2700\u7CFB", "diesel", "#e9dcdc", "#a24543"],
    ["\u3086\u3075\u3044\u3093\u306E\u68EE", "JR\u4E5D\u5DDE\uFF0F\u30AD\u30CF71\u7CFB", "diesel", "#387966", "#caaa55"],
    ["\u30DD\u30E9\u30EA\u30B9", "\u672D\u5E4C\u5E02\u96FB\uFF0FA1200\u5F62", "tram", "#f0eee9", "#6e8c86"],
    ["\u3089\u3063\u304F\u308B\u53F7", "\u51FD\u9928\u5E02\u96FB\uFF0F9600\u5F62", "tram", "#f5ead9", "#bc524d"],
    ["\u30E9\u30A4\u30C8\u30E9\u30A4\u30F3", "\u5B87\u90FD\u5BAE\u30E9\u30A4\u30C8\u30EC\u30FC\u30EB\uFF0FHU300\u5F62", "tram", "#eac24c", "#273839"],
    ["\u90FD\u96FB\u8352\u5DDD\u7DDA", "\u6771\u4EAC\u90FD\u4EA4\u901A\u5C40\uFF0F7700\u5F62", "tram", "#a0b176", "#315f49"],
    ["\u30B5\u30F3\u30C8\u30E9\u30E0", "\u5BCC\u5C71\u5730\u65B9\u9244\u9053\uFF0FT100\u5F62", "tram", "#eee8d8", "#478768"],
    ["FUKURAM", "\u798F\u4E95\u9244\u9053\uFF0FF1000\u5F62", "tram", "#bfdfe8", "#427595"],
    ["\u5E83\u96FB650\u5F62", "\u5E83\u5CF6\u96FB\u9244\uFF0F650\u5F62", "tram", "#f5dca1", "#53925e"],
    ["\u30B0\u30EA\u30FC\u30F3\u30E0\u30FC\u30D0\u30FC\u30DE\u30C3\u30AF\u30B9", "\u5E83\u5CF6\u96FB\u9244\uFF0F5100\u5F62", "tram", "#ecf0d7", "#6baf62"],
    ["\u9577\u5D0E\u306E\u4F4E\u5E8A\u96FB\u8ECA", "\u9577\u5D0E\u96FB\u6C17\u8ECC\u9053\uFF0F3000\u5F62", "tram", "#e5e7e0", "#478789"],
    ["\u718A\u672C\u5E02\u96FB0800\u5F62", "\u718A\u672C\u5E02\u4EA4\u901A\u5C40\uFF0F0800\u5F62", "tram", "#e4e5dd", "#b64e48"],
    ["\u8D85\u96FB\u5C0E\u30EA\u30CB\u30A2", "JR\u6771\u6D77\uFF0FL0\u7CFB", "maglev", "#eff0ee", "#3977c2"],
    ["\u30DF\u30E5\u30FC\u30B9\u30AB\u30A4", "\u540D\u53E4\u5C4B\u9244\u9053\uFF0F2000\u7CFB", "express", "#eeeef0", "#4d7cb9"],
    ["\u4F0A\u52E2\u5FD7\u6469\u30E9\u30A4\u30CA\u30FC\uFF08\u9EC4\uFF09", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F23000\u7CFB", "express", "#f5c949", "#ededdb"],
    ["\u5927\u4E95\u5DDD\u9435\u9053 C11 190", "\u5927\u4E95\u5DDD\u9435\u9053\uFF0FC11\u5F62190\u53F7\u6A5F", "steam", "#384745", "#b35f4b"],
    ["ECO-POWER \u6843\u592A\u90CE", "JR\u8CA8\u7269\uFF0FEF210\u5F62\u96FB\u6C17\u6A5F\u95A2\u8ECA", "locomotive", "#426c9f", "#dce7eb"],
    ["ECO-POWER \u91D1\u592A\u90CE", "JR\u8CA8\u7269\uFF0FEH500\u5F62\u96FB\u6C17\u6A5F\u95A2\u8ECA", "locomotive", "#b74743", "#7c8281"],
    ["\u521D\u4EE3\u30A2\u30FC\u30D0\u30F3\u30E9\u30A4\u30CA\u30FC", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F21000\u7CFB", "express", "#f4efde", "#e58f41"],
    ["\u30C9\u30AF\u30BF\u30FC\u30A4\u30A8\u30ED\u30FC", "JR\u6771\u6D77\u30FBJR\u897F\u65E5\u672C\uFF0F923\u5F62", "bullet", "#f5d652", "#3f68ab"],
    ["\u30C8\u30D3\u30FC\u53F7", "\u5927\u4E95\u5DDD\u9435\u9053\uFF0F\u30A4\u30D9\u30F3\u30C8\u8ECA\u4E21", "event", "#a17b56", "#4b423b"],
    ["\u30B9\u30AB\u30A4\u30E9\u30A4\u30CA\u30FC", "\u4EAC\u6210\u96FB\u9244\uFF0F3\u4EE3\u76EEAE\u5F62", "express", "#eef0ef", "#385886"],
    ["\u6614\u306E\u300C\u3053\u3046\u3084\u300D", "\u5357\u6D77\u96FB\u6C17\u9244\u9053\uFF0F20000\u7CFB\u30C7\u30E9\u30C3\u30AF\u30B9\u30BA\u30FC\u30E0\u30AB\u30FC", "express", "#eadcc9", "#a94048", true],
    ["\u65B0\u30D3\u30B9\u30BF\u30AB\u30FC", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F10100\u7CFB", "express", "#e69a56", "#354c65", true],
    ["\u30E9\u30D4\u30FC\u30C8", "\u5357\u6D77\u96FB\u6C17\u9244\u9053\uFF0F50000\u7CFB", "express", "#3d619c", "#2b456d"],
    ["\u8FD1\u9244\u306E\u666E\u901A\u96FB\u8ECA\uFF08\u8D64\uFF09", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F8A\u7CFB", "electric", "#f0e9e2", "#a7424f"],
    ["\u8FD1\u9244\u306E\u666E\u901A\u96FB\u8ECA\uFF08\u9752\uFF09", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F1A\u7CFB", "electric", "#e9eded", "#5389a3"],
    ["\u30ED\u30DE\u30F3\u30B9\u30AB\u30FC GSE", "\u5C0F\u7530\u6025\u96FB\u9244\uFF0F70000\u5F62", "express", "#e96747", "#a9433f"],
    ["Laview\uFF08\u30E9\u30D3\u30E5\u30FC\uFF09", "\u897F\u6B66\u9244\u9053\uFF0F001\u7CFB", "express", "#d5dddf", "#91a5a7"],
    ["\u6C5F\u30CE\u96FB305\u7DE8\u6210", "\u6C5F\u30CE\u5CF6\u96FB\u9244\uFF0F300\u5F62", "electric", "#e7d6a1", "#3e795a"],
    ["\u5FCD\u8005\u5217\u8ECA\uFF08\u9752\uFF09", "\u4F0A\u8CC0\u9244\u9053\uFF0F200\u7CFB", "electric", "#4d8aaa", "#3d527d"],
    ["\u5317\u52E2\u7DDA\u306E\u9EC4\u8272\u3044\u96FB\u8ECA", "\u4E09\u5C90\u9244\u9053\uFF0F270\u7CFB", "electric", "#f0c855", "#b35f42"],
    ["\u65E5\u672C\u6D77\u3072\u3059\u3044\u30E9\u30A4\u30F3", "\u3048\u3061\u3054\u30C8\u30AD\u3081\u304D\u9244\u9053\uFF0FET122\u5F62", "diesel", "#e8e8df", "#61a678"],
    ["\u3072\u3048\u3044", "\u53E1\u5C71\u96FB\u9244\uFF0F700\u7CFB", "electric", "#3f7656", "#cda965"],
    ["\u962A\u6025\u4EAC\u90FD\u7DDA\u7279\u6025", "\u962A\u6025\u96FB\u9244\uFF0F2300\u7CFB", "electric", "#7d414f", "#d1c1a7"],
    ["\u3070\u305F\u3067\u30937000\u7CFB", "\u4E00\u7551\u96FB\u8ECA\uFF0F7000\u7CFB", "electric", "#ebede4", "#e18b47"],
    ["\u30D1\u30F3\u30C0\u304F\u308D\u3057\u304A", "JR\u897F\u65E5\u672C\uFF0F287\u7CFB", "express", "#f0ede2", "#383d3b"],
    ["\u3042\u305D\u307C\u30FC\u3044\uFF01", "JR\u4E5D\u5DDE\uFF0F\u30AD\u30CF183\u7CFB1000\u756A\u53F0", "diesel", "#ede9d9", "#393e3c"],
    ["\u30BD\u30CB\u30C3\u30AF\uFF08\u9752\uFF09", "JR\u4E5D\u5DDE\uFF0F883\u7CFB", "express", "#3a68ad", "#293f62"],
    ["\u3072\u305F\u3061", "JR\u6771\u65E5\u672C\uFF0FE657\u7CFB", "express", "#eee8df", "#a74656"],
    ["\u30B5\u30F3\u30C0\u30FC\u30D0\u30FC\u30C9", "JR\u897F\u65E5\u672C\uFF0F683\u7CFB", "express", "#eeeeea", "#465464"],
    ["SL\u3084\u307E\u3050\u3061\u53F7", "JR\u897F\u65E5\u672C\uFF0FD51\u5F62200\u53F7\u6A5F", "steam", "#333d39", "#9b7846"],
    ["\u5927\u4E95\u5DDD\u9435\u9053 C11 312", "\u5927\u4E95\u5DDD\u9435\u9053\uFF0FC11\u5F62312\u53F7\u6A5F", "steam", "#45534d", "#a8a080", true]
  ];

  // dist/game.mjs
  var profiles = {
    bullet: ["\u65B0\u5E79\u7DDA", 3.4, 53],
    express: ["\u96FB\u8ECA", 4.8, 38],
    electric: ["\u96FB\u8ECA", 6, 27],
    mono: ["\u30E2\u30CE\u30EC\u30FC\u30EB", 6.9, 20],
    diesel: ["\u6C17\u52D5\u8ECA", 4.2, 29],
    tram: ["\u8DEF\u9762\u96FB\u8ECA", 7.6, 18],
    maglev: ["\u30EA\u30CB\u30A2", 2.8, 62],
    steam: ["SL", 2.9, 22],
    locomotive: ["\u96FB\u6C17\u6A5F\u95A2\u8ECA", 4.4, 30],
    event: ["\u30A4\u30D9\u30F3\u30C8\u8ECA\u4E21", 4, 17]
  };
  var starters = {
    1: ["zero", 3.1, 58, "\u4E38\u3044\u9F3B\u304C\u30C8\u30EC\u30FC\u30C9\u30DE\u30FC\u30AF\u306E\u521D\u4EE3\u65B0\u5E79\u7DDA\u3002"],
    13: ["hinotori", 4.7, 42, "\u6DF1\u7D05\u306E\u30DC\u30C7\u30A3\u304C\u76EE\u5370\u306E\u8FD1\u9244\u7279\u6025\u3002"],
    20: ["e235", 6.6, 24, "\u9EC4\u7DD1\u306E\u9854\u3067\u3001\u6771\u4EAC\u306E\u8857\u3092\u3050\u308B\u308A\u3002"],
    32: ["kiha40", 3.8, 26, "\u6731\u8272\u306E\u30DC\u30C7\u30A3\u3067\u3001\u306E\u3069\u304B\u306A\u30ED\u30FC\u30AB\u30EB\u7DDA\u3078\u3002"],
    47: ["hiro650", 8.2, 18, "\u30AF\u30EA\u30FC\u30E0\u3068\u7DD1\u306E\u3001\u5E83\u5CF6\u3092\u8D70\u308B\u8DEF\u9762\u96FB\u8ECA\u3002"]
  };
  var locomotiveIds = { 55: "ef210", 56: "eh500" };
  var catalogId = (number) => starters[number]?.[0] ?? locomotiveIds[number] ?? "train-" + number;
  var trains = catalog.flatMap((entry, index) => {
    if (!entry) return [];
    const [name, company, profile, body, stripe, retired] = entry;
    const number = index + 1;
    const [type, acceleration, speed] = profiles[profile];
    const [id, a, v, info] = starters[number] ?? [
      catalogId(number),
      acceleration + (number % 7 - 3) * 0.16,
      speed + (number % 9 - 4) * 0.75,
      company
    ];
    return [{ id, number, name, company, profile, body, stripe, type, status: number === 59 ? "\u30A4\u30D9\u30F3\u30C8" : retired ? "\u5F15\u9000" : "\u73FE\u5F79", a, v, info, starter: Boolean(starters[number]) }];
  });
  var byId = new Map(trains.map((train) => [train.id, train]));
  var everydaySlots = Object.freeze(Array.from({ length: 81 }, (_, index) => catalogId(index + 1)));
  var reassignedSlots = { 13: 2, 20: 3, 32: 4, 47: 5 };
  var byNumber = new Map(trains.map((train) => [train.number, train.id]));
  var officialSlots = /* @__PURE__ */ new Map();
  for (let slot = 6; slot <= 81; slot++) {
    const id = byNumber.get(reassignedSlots[slot] ?? slot);
    if (id) officialSlots.set(String(slot).padStart(2, "0"), id);
  }
  var expansionCode = /^QR-TETSUDO:V1:(0[6-9]|[1-7][0-9]|8[01])$/u;
  function codeFor(train) {
    const entry = [...officialSlots].find(([, id]) => id === train.id);
    return entry ? "QR-TETSUDO:V1:" + entry[0] : null;
  }
  function resolvePayload(payload) {
    const reserved = expansionCode.exec(payload);
    if (reserved && reserved[0] === payload) return byId.get(officialSlots.get(reserved[1])) ?? null;
    let hash = 2166136261;
    for (const byte of new TextEncoder().encode(payload)) hash = Math.imul(hash ^ byte, 16777619);
    return byId.get(everydaySlots[(hash >>> 0) % everydaySlots.length]);
  }
  function distanceAt(train, time) {
    const ramp = train.v / train.a;
    return time <= ramp ? train.a * time ** 2 / 2 : train.v * (time - ramp / 2);
  }
  function finishTime(train, distance) {
    const rampDistance = train.v ** 2 / (2 * train.a);
    return distance <= rampDistance ? Math.sqrt(2 * distance / train.a) : distance / train.v + train.v / (2 * train.a);
  }

  // dist/art.mjs
  var shapes = {
    e235: { body: "#e2e7da", stripe: "#9ed043", face: "#abd748", nose: 0 },
    kiha40: { body: "#ee7849", stripe: "#cc5533", face: "#ef8654", nose: 0 },
    hinotori: { body: "#b52642", stripe: "#e76162", face: "#d13a4d", nose: 24 },
    zero: { body: "#fbf9df", stripe: "#3f75b9", face: "#fbf9df", nose: 36 },
    hiro650: { body: "#f5dca1", stripe: "#53925e", face: "#f1d3a2", nose: 0 },
    "train-62": { body: "#e69a56", stripe: "#354c65", face: "#e69a56", nose: 0 }
  };
  function round(ctx, x, y, w, h, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }
  function oval(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  function drawTrain(ctx, id, x, y, scale) {
    const train = byId.get(id);
    const profile = train.profile;
    const noseByProfile = { bullet: 36, express: 21, maglev: 40 };
    const { body, stripe, face, nose } = shapes[id] ?? {
      body: train.body,
      stripe: train.stripe,
      face: train.body,
      nose: noseByProfile[profile] ?? 0
    };
    const ink = "#233f43";
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    oval(ctx, 113, 86, 104, 7, "#27474938");
    if (profile === "steam") {
      round(ctx, 16, 52, 191, 22, 5, ink);
      for (const wheel of [49, 96, 133, 178]) {
        oval(ctx, wheel, 73, 13, 13, ink);
        oval(ctx, wheel, 73, 8, 8, stripe);
        oval(ctx, wheel, 73, 3, 3, "#c4b4a1");
      }
      round(ctx, 27, 13, 57, 49, 7, ink);
      round(ctx, 31, 17, 49, 41, 5, body);
      round(ctx, 19, 9, 68, 9, 4, ink);
      round(ctx, 44, 23, 26, 18, 4, "#a5c7c0");
      round(ctx, 77, 30, 120, 31, 12, ink);
      round(ctx, 79, 34, 113, 23, 9, body);
      round(ctx, 166, 14, 14, 23, 3, ink);
      round(ctx, 160, 13, 27, 7, 3, ink);
      round(ctx, 22, 59, 180, 6, 3, stripe);
      oval(ctx, 195, 34, 5, 5, "#ffeba3");
      ctx.restore();
      return;
    }
    if (profile === "mono") round(ctx, 28, 74, 162, 7, 3, "#686752");
    for (const wheel of profile === "maglev" || profile === "mono" ? [] : [39, 72, 148, 177]) {
      oval(ctx, wheel, 75, 12, 12, ink);
      oval(ctx, wheel, 75, 5, 5, "#758781");
    }
    round(ctx, 13, 9, 191, 67, 17, ink);
    round(ctx, 17, 13, 183, 59, 13, body);
    if (nose) {
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.moveTo(165, 9);
      ctx.lineTo(186, 9);
      ctx.quadraticCurveTo(202, 9, 207, 32);
      ctx.quadraticCurveTo(216, 41, 201 + nose / 2, 59);
      ctx.quadraticCurveTo(208 + nose, 76, 189, 76);
      ctx.lineTo(147, 76);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = face;
      ctx.beginPath();
      ctx.moveTo(165, 13);
      ctx.lineTo(185, 13);
      ctx.quadraticCurveTo(200, 13, 204, 35);
      ctx.quadraticCurveTo(209, 41, 198 + nose / 2, 61);
      ctx.quadraticCurveTo(203 + nose, 72, 189, 72);
      ctx.lineTo(147, 72);
      ctx.closePath();
      ctx.fill();
    } else {
      round(ctx, 149, 13, 51, 59, 14, face);
    }
    round(ctx, 17, 53, nose ? 188 : 183, 11, 3, stripe);
    if (id === "hiro650") round(ctx, 17, 58, 183, 14, 5, stripe);
    const sideWindows = profile === "locomotive" ? [26, 119] : [26, 57, 88, 119];
    for (const window2 of sideWindows) {
      round(ctx, window2, 25, 24, 22, 4, ink);
      round(ctx, window2 + 3, 28, 18, 6, 2, "#98c7bf");
    }
    round(ctx, 154, 20, nose ? 47 : 41, 25, 7, ink);
    round(ctx, 157, 23, nose ? 39 : 35, 7, 3, "#9ac8c1");
    if (id === "e235") round(ctx, 166, 16, 20, 5, 2, "#345854");
    if (profile === "locomotive") {
      for (let x2 = 60; x2 < 108; x2 += 7) round(ctx, x2, 26, 3, 13, 1, ink);
      if (id === "eh500") round(ctx, 103, 13, 4, 59, 1, ink);
    }
    if (profile === "tram" || profile === "locomotive") {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(85, 10);
      ctx.lineTo(97, 0);
      ctx.lineTo(111, 10);
      ctx.stroke();
    }
    const lampX = nose ? 208 : 186;
    oval(ctx, lampX - 13, 56, 4, 4, "#ffedaf");
    oval(ctx, lampX + 1, 56, 4, 4, "#ffedaf");
    ctx.restore();
  }
  function trainArt(id, resolution = 2.06) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(233 * resolution);
    canvas.height = Math.round(92 * resolution);
    canvas.setAttribute("aria-hidden", "true");
    drawTrain(canvas.getContext("2d"), id, 2 * resolution, 2 * resolution, resolution);
    return canvas;
  }

  // dist/minigames.mjs
  var games = {
    cargo: {
      title: "\u8377\u7269\u904B\u3073",
      instructions: "\u9EC4\u8272\u3044\u99C5\u306E\u67A0\u306B\u8ECA\u4E21\u304C\u5165\u3063\u305F\u3089\u300C\u3068\u3081\u308B\u300D\uFF01 3\u3064\u306E\u99C5\u306B\u8377\u7269\u3092\u5C4A\u3051\u3088\u3046\u3002",
      progress: "\u5C4A\u3051\u305F\u8377\u7269"
    },
    balance: {
      title: "\u7DB1\u6E21\u308A",
      instructions: "\u8ECA\u4E21\u304C\u50BE\u3044\u305F\u3089\u3001\u53CD\u5BFE\u5074\u306E\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u7DB1\u306E\u771F\u3093\u4E2D\u306B\u623B\u305D\u3046\u3002",
      progress: "\u30B4\u30FC\u30EB\u307E\u3067"
    }
  };
  var cargoStops = 3;
  var cargoZone = [0.65, 0.91];
  var crossingTime = 10;
  function isMinigame(value) {
    return Object.hasOwn(games, value);
  }
  function createMinigames(getTrains, trainArt2) {
    const el = (id) => document.getElementById("mini-" + id);
    const select = el("train");
    const stage = el("stage");
    const sprite = el("sprite");
    const status = el("status");
    const progress = el("progress");
    const main = el("main");
    const steer = el("steer");
    let mode, chosenId, animation;
    let active = false;
    let stopped = 0, delivered = 0, position = 0, tilt = 0, elapsed = 0, last = 0;
    function stop() {
      cancelAnimationFrame(animation);
      active = false;
      select.disabled = false;
      steer.hidden = true;
    }
    function place() {
      sprite.style.setProperty("--position", String(position));
      sprite.style.setProperty("--tilt", String(tilt));
    }
    function reset() {
      stop();
      stopped = delivered = position = tilt = elapsed = 0;
      place();
      progress.max = mode === "cargo" ? cargoStops : 1;
      progress.value = 0;
      main.hidden = !select.value;
      el("find").hidden = Boolean(select.value);
      for (const name of ["picker", "stage", "progress-label"]) el(name).hidden = !select.value;
      status.textContent = select.value ? "\u30B9\u30BF\u30FC\u30C8\u3092\u62BC\u3057\u3066\u51FA\u767A\uFF01" : "QR\u3067\u8ECA\u4E21\u30921\u4E21\u898B\u3064\u3051\u308B\u3068\u904A\u3079\u307E\u3059\u3002";
      main.textContent = "\u30B9\u30BF\u30FC\u30C8";
    }
    function syncTrains(force = false) {
      const available = getTrains();
      if (!force && available.length === select.options.length && available.every((t, i) => t.id === select.options[i].value)) return;
      select.replaceChildren(...available.map((train) => new Option(train.name, train.id)));
      if (available.some((train) => train.id === chosenId)) select.value = chosenId;
      selectTrain();
    }
    function show(game) {
      mode = game;
      const settings = games[mode];
      el("title").textContent = settings.title;
      el("instructions").textContent = settings.instructions;
      el("progress-caption").textContent = settings.progress;
      stage.dataset.game = mode;
      syncTrains(true);
    }
    function selectTrain() {
      chosenId = select.value;
      sprite.replaceChildren(...chosenId ? [trainArt2(chosenId)] : []);
      reset();
    }
    select.onchange = selectTrain;
    function finishCargoStop(hit) {
      stop();
      stopped++;
      if (hit) delivered++;
      progress.value = delivered;
      if (stopped === cargoStops) {
        status.textContent = delivered === cargoStops ? "\u5927\u6210\u529F\uFF01 \u8377\u7269\u30923\u3064\u5C4A\u3051\u305F\u3088\uFF01" : "\u904B\u3079\u305F\u8377\u7269\u306F " + delivered + " / 3 \u500B\uFF01";
        main.textContent = "\u3082\u3046\u4E00\u5EA6";
        return;
      }
      status.textContent = hit ? "\u8377\u7269\u3092\u5C4A\u3051\u305F\u3088\uFF01" : "\u99C5\u3067\u6B62\u307E\u308C\u306A\u304B\u3063\u305F\u3088\u3002\u6B21\u306E\u99C5\u3078\uFF01";
      main.textContent = "\u6B21\u306E\u99C5\u3078";
    }
    function finishBalance(success) {
      stop();
      main.hidden = false;
      main.textContent = "\u3082\u3046\u4E00\u5EA6";
      status.textContent = success ? "\u30B4\u30FC\u30EB\uFF01 \u7DB1\u3092\u6E21\u308A\u304D\u3063\u305F\u3088\uFF01" : "\u7DB1\u304B\u3089\u5916\u308C\u305F\u3088\u3002\u3082\u3046\u4E00\u5EA6\u30C1\u30E3\u30EC\u30F3\u30B8\uFF01";
    }
    function tick(now) {
      if (!active) return;
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      elapsed += dt;
      if (mode === "cargo") {
        position = Math.min(1, elapsed / (2.65 - stopped * 0.23));
        place();
        if (position >= 1) {
          finishCargoStop(false);
          return;
        }
      } else {
        const wind = Math.cos(elapsed * 0.78) * 0.74 + Math.sin(elapsed * 1.57) * 0.13;
        tilt = Math.max(-1, Math.min(1, tilt + wind * dt));
        position = Math.min(1, elapsed / crossingTime);
        progress.value = position;
        place();
        if (Math.abs(tilt) >= 1 || position >= 1) {
          finishBalance(Math.abs(tilt) < 1);
          return;
        }
      }
      animation = requestAnimationFrame(tick);
    }
    main.onclick = () => {
      if (!select.value) return;
      if (active && mode === "cargo") {
        finishCargoStop(position >= cargoZone[0] && position <= cargoZone[1]);
        return;
      }
      if (mode === "balance" || stopped === cargoStops) reset();
      elapsed = position = tilt = 0;
      place();
      active = true;
      select.disabled = true;
      if (mode === "cargo") {
        status.textContent = stopped + 1 + "\u3064\u76EE\u306E\u99C5\u3078\u51FA\u767A\uFF01";
        main.textContent = "\u3068\u3081\u308B";
      } else {
        status.textContent = "\u30D0\u30E9\u30F3\u30B9\u3092\u3068\u3063\u3066\u6E21\u308D\u3046\uFF01";
        main.hidden = true;
        steer.hidden = false;
      }
      last = performance.now();
      animation = requestAnimationFrame(tick);
    };
    function steerBy(direction) {
      if (!active || mode !== "balance") return;
      tilt += direction * 0.24;
      place();
      if (Math.abs(tilt) >= 1) finishBalance(false);
    }
    el("left").onclick = () => steerBy(-1);
    el("right").onclick = () => steerBy(1);
    document.addEventListener("keydown", (event) => {
      if (!active || mode !== "balance" || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat) steerBy(event.key === "ArrowLeft" ? -1 : 1);
    });
    return { show, stop, syncTrains };
  }

  // dist/portraits.mjs
  var originals = {
    e235: [35, 108, 470, 390],
    kiha40: [523, 104, 480, 394],
    hinotori: [1021, 110, 494, 388],
    zero: [159, 570, 577, 390],
    hiro650: [810, 519, 512, 444]
  };
  var sheets = [
    [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14],
    [15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27],
    [28, 29, 30, 31, 33, 34, 35, 36, 37, 38, 39, 40],
    [41, 42, 43, 44, 45, 46, 48, 49, 50, 51, 52, 53],
    [54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65],
    [66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77],
    [78, 79, 80, 81]
  ];
  var portraits = /* @__PURE__ */ new Map();
  for (const [sheet, numbers] of sheets.entries()) {
    for (const [index, number] of numbers.entries()) {
      const row = Math.floor(index / 4);
      const left = index % 4 * 384;
      const top = Math.round(row * 1024 / 3);
      const bottom = numbers.length === 4 ? 380 : Math.round((row + 1) * 1024 / 3);
      portraits.set(number, {
        file: "catalog-" + (sheet + 1) + ".webp",
        crop: [left, top, 384, bottom - top]
      });
    }
  }
  portraits.set(14, { file: "shimakaze.webp", crop: [73, 88, 1400, 862], scale: 0.91 });
  portraits.set(62, { file: "vista-car.webp", crop: [70, 35, 1390, 945], scale: 0.91 });
  var frameRatio = 384 / 341;
  function collectionArt(train, lazy = false) {
    const original = originals[train.id];
    const portrait = original ? { file: "starter-trains.png", crop: original, scale: 0.88 } : portraits.get(train.number);
    return renderPortrait(portrait, lazy);
  }
  function kodamaCoverArt() {
    return renderPortrait({ file: "kodama-green.webp", crop: [172, 104, 1188, 803], scale: 0.89 }, false);
  }
  function renderPortrait({ file, crop, scale = 1 }, lazy) {
    const [left, top, width, height] = crop;
    const frame2 = document.createElement("div");
    frame2.className = "train-portrait";
    frame2.style.setProperty("--portrait-ratio", frameRatio);
    frame2.setAttribute("aria-hidden", "true");
    const viewport = document.createElement("div");
    const cropRatio = width / height;
    viewport.className = "portrait-crop";
    viewport.style.aspectRatio = cropRatio;
    viewport.style.width = 100 * scale * Math.min(1, cropRatio / frameRatio) + "%";
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    if (lazy) img.loading = "lazy";
    img.src = "./images/" + file;
    img.style.width = 1536 / width * 100 + "%";
    img.style.height = 1024 / height * 100 + "%";
    img.style.left = -left / width * 100 + "%";
    img.style.top = -top / height * 100 + "%";
    viewport.append(img);
    frame2.append(viewport);
    return frame2;
  }

  // dist/app.mjs
  var $ = (id) => document.getElementById(id);
  var make = (tag, value) => {
    const node = document.createElement(tag);
    if (value !== void 0) node.textContent = value;
    return node;
  };
  var icons = {
    key: '<circle cx="8" cy="9" r="4"/><path d="m11 12 9 9m-5-5 2-2m1 5 2-2"/>',
    train: '<rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 11h14M8 21l2-3m6 3-2-3M9 14h.01M15 14h.01"/>',
    scan: '<path d="M8 3H3v5m13-5h5v5m0 8v5h-5M8 21H3v-5m3-4h12"/>',
    camera: '<path d="M8 6l2-3h4l2 3h4a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"/><circle cx="12" cy="13" r="4"/>',
    book: '<path d="M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2zm0 0v15"/>',
    flag: '<path d="M5 22V3m0 1c4-4 9 4 15 0v12c-6 4-11-4-15 0"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-5 4 4 3-3 5 5"/>',
    keyboard: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M9 15h6"/>'
  };
  function renderIcon(node, name) {
    node.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + icons[name] + "</svg>";
  }
  for (const node of document.querySelectorAll("[data-icon]")) renderIcon(node, node.dataset.icon);
  var heroLineup = [
    ["train-8", "train-7", "train-5", "train-80", "eh500"],
    ["train-14", "train-11", "zero", "train-58", "train-66"],
    ["train-63", "train-75", "e235", "train-73", "train-44"]
  ];
  for (const ids of heroLineup) {
    const row = make("div");
    row.className = "hero-train-row";
    for (const id of ids) {
      const tile = make("div");
      tile.className = "hero-train";
      tile.append(id === "zero" ? kodamaCoverArt() : collectionArt(byId.get(id)));
      row.append(tile);
    }
    $("hero-trains").append(row);
  }
  var saveKey = "qr-tetsudo.collection.v1";
  var unlocked = /* @__PURE__ */ new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey) || "[]");
    if (Array.isArray(saved)) {
      for (const id of saved) if (byId.has(id)) unlocked.add(id);
    }
  } catch {
  }
  var lineup = /* @__PURE__ */ new Set();
  var previewAll = false;
  var screen;
  function showCount() {
    $("count").textContent = unlocked.size + " / " + trains.length;
    $("progress").textContent = trains.length + "\u8ECA\u4E21\u306E\u3046\u3061 " + unlocked.size + "\u8ECA\u4E21\u3092\u767A\u898B";
  }
  function route() {
    const target = location.hash.slice(1);
    const next = ["collection", "race"].includes(target) || isMinigame(target) ? target : "scan";
    const isMini = isMinigame(next);
    const page = isMini ? "minigame" : next;
    if (screen !== next && screen === "scan") {
      stopCamera();
      imageRequest++;
    }
    if (screen !== next && screen === "race") stopRace();
    if (screen !== next && isMinigame(screen)) minigames.stop();
    if (screen !== next && screen === "collection") $("reset-status").textContent = "";
    screen = next;
    for (const section of document.querySelectorAll(".screen")) section.hidden = section.id !== page;
    for (const action of document.querySelectorAll("[data-action]")) action.hidden = action.dataset.action !== page;
    $("play-menu").hidden = !isMini && next !== "race";
    for (const link of document.querySelectorAll("[data-game]")) {
      if (link.dataset.game === next) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    const tab = isMini ? "race" : next;
    for (const link of document.querySelectorAll("[data-tab]")) {
      if (link.dataset.tab === tab) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    showCount();
    if (screen === "collection") renderCollection();
    if (screen === "race") renderRace();
    if (isMini) minigames.show(next);
    window.scrollTo(0, 0);
  }
  function scanMessage(value) {
    $("scan-status").textContent = value;
    $("scan-status").hidden = !value;
  }
  function discover(payload) {
    if (payload.length === 0) {
      scanMessage("QR\u306E\u5185\u5BB9\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
      return;
    }
    stopCamera();
    const train = resolvePayload(payload);
    if (!train) {
      scanMessage("\u3053\u306E\u8ECA\u4E21\u306E\u5C02\u7528QR\u306F\u73FE\u5728\u4F7F\u3048\u307E\u305B\u3093\u3002");
      return;
    }
    scanMessage("");
    const known = unlocked.has(train.id);
    unlocked.add(train.id);
    try {
      const current = JSON.parse(localStorage.getItem(saveKey) || "[]");
      if (Array.isArray(current)) {
        for (const id of current) if (byId.has(id)) unlocked.add(id);
      }
      localStorage.setItem(saveKey, JSON.stringify([...unlocked]));
    } catch {
      scanMessage("\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u30FC\u3067\u306F\u56F3\u9451\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002");
    }
    showCount();
    $("reveal-badge").textContent = known ? "\u767A\u898B\u6E08\u307F" : "\u65B0\u3057\u3044\u8ECA\u4E21\u3092\u767A\u898B\uFF01";
    $("reveal-name").textContent = train.name;
    $("reveal-form").textContent = train.company;
    $("reveal-description").textContent = train.starter ? train.info : "";
    $("reveal-description").hidden = !train.starter;
    $("reveal-art").replaceChildren(collectionArt(train));
    if (!$("discovery").open) $("discovery").showModal();
  }
  $("again").onclick = () => $("discovery").close();
  $("open-book").onclick = () => {
    $("discovery").close();
    location.hash = "collection";
  };
  $("manual-toggle").onclick = () => {
    $("manual").hidden = !$("manual").hidden;
    $("manual-toggle").setAttribute("aria-expanded", String(!$("manual").hidden));
    if (!$("manual").hidden) $("payload").focus();
  };
  $("manual").onsubmit = (event) => {
    event.preventDefault();
    imageRequest++;
    discover($("payload").value);
  };
  var catalogNumber = (train) => String(train.number).padStart(2, "0");
  for (const train of trains.filter((train2) => !train2.starter)) {
    const option = make("option", catalogNumber(train) + "\u3000" + train.name);
    option.value = train.id;
    $("code-choice").append(option);
  }
  function renderCode() {
    const train = byId.get($("code-choice").value);
    const code = window.qrcode(0, "M");
    code.addData(codeFor(train), "Alphanumeric");
    code.make();
    const canvas = $("official-code");
    const ctx = canvas.getContext("2d");
    const count = code.getModuleCount();
    const size = Math.floor(canvas.width / (count + 8));
    const padding = Math.floor((canvas.width - size * count) / 2);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#000";
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (code.isDark(row, col)) ctx.fillRect(padding + col * size, padding + row * size, size, size);
      }
    }
    canvas.setAttribute("aria-label", train.name + "\u306EQR\u30B3\u30FC\u30C9");
  }
  $("official-codes").ontoggle = () => {
    if ($("official-codes").open) renderCode();
  };
  $("code-choice").onchange = renderCode;
  $("use-code").onclick = () => {
    imageRequest++;
    discover(codeFor(byId.get($("code-choice").value)));
  };
  var buffer = make("canvas");
  var context = buffer.getContext("2d", { willReadFrequently: true });
  function decode(source, width, height, maxSize) {
    const scale = Math.min(1, maxSize / Math.max(width, height));
    buffer.width = Math.max(1, Math.round(width * scale));
    buffer.height = Math.max(1, Math.round(height * scale));
    context.drawImage(source, 0, 0, buffer.width, buffer.height);
    const pixels = context.getImageData(0, 0, buffer.width, buffer.height);
    return window.jsQR(pixels.data, pixels.width, pixels.height);
  }
  var cameraRequest = 0;
  var imageRequest = 0;
  var stream;
  var frame = 0;
  function stopCamera() {
    cameraRequest++;
    delete $("camera").dataset.pending;
    cancelAnimationFrame(frame);
    stream?.getTracks().forEach((track) => track.stop());
    stream = null;
    $("video").srcObject = null;
    $("viewfinder").hidden = true;
    $("scan").classList.remove("camera-active");
    $("scan-heading").textContent = "QR\u3092\u8AAD\u307F\u53D6\u308B";
    renderCameraButton("\u30AB\u30E1\u30E9\u3092\u8D77\u52D5");
  }
  function renderCameraButton(label) {
    const icon = make("span");
    renderIcon(icon, "camera");
    $("camera").replaceChildren(icon, document.createTextNode(label));
  }
  $("camera").onclick = async () => {
    if (stream || $("camera").dataset.pending) {
      stopCamera();
      delete $("camera").dataset.pending;
      scanMessage("");
      return;
    }
    imageRequest++;
    scanMessage("");
    if (!navigator.mediaDevices?.getUserMedia) {
      scanMessage("\u30AB\u30E1\u30E9\u3092\u4F7F\u3046\u306B\u306FHTTPS\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002QR\u753B\u50CF\u3084\u6587\u5B57\u3067\u3082\u8A66\u305B\u307E\u3059\u3002");
      return;
    }
    const request = ++cameraRequest;
    $("camera").dataset.pending = "true";
    renderCameraButton("\u30AD\u30E3\u30F3\u30BB\u30EB");
    try {
      let scan = function(time) {
        if (request !== cameraRequest) return;
        const video = $("video");
        if (video.readyState >= 2 && time - last >= 120) {
          last = time;
          try {
            const qr = decode(video, video.videoWidth, video.videoHeight, 900);
            if (qr) {
              discover(qr.data);
              return;
            }
          } catch {
            stopCamera();
            scanMessage("\u30AB\u30E1\u30E9\u6620\u50CF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u753B\u50CF\u3067\u3082\u8A66\u305B\u307E\u3059\u3002");
            return;
          }
        }
        frame = requestAnimationFrame(scan);
      };
      const acquired = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 } }, audio: false });
      if (request !== cameraRequest) {
        acquired.getTracks().forEach((track) => track.stop());
        return;
      }
      stream = acquired;
      $("video").srcObject = stream;
      $("viewfinder").hidden = false;
      $("scan").classList.add("camera-active");
      $("scan-heading").textContent = "\u67A0\u306BQR\u3092\u5408\u308F\u305B\u3088\u3046";
      window.scrollTo(0, 0);
      await $("video").play();
      if (request !== cameraRequest) return;
      renderCameraButton("\u30AB\u30E1\u30E9\u3092\u505C\u6B62");
      let last = -150;
      frame = requestAnimationFrame(scan);
    } catch {
      if (request === cameraRequest) {
        stopCamera();
        scanMessage("\u30AB\u30E1\u30E9\u3092\u4F7F\u3048\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u30D6\u30E9\u30A6\u30B6\u30FC\u306E\u8A31\u53EF\u3092\u78BA\u8A8D\u3059\u308B\u304B\u3001QR\u753B\u50CF\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002");
      }
    } finally {
      if (request === cameraRequest) delete $("camera").dataset.pending;
    }
  };
  $("file").onchange = async (event) => {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    stopCamera();
    const request = ++imageRequest;
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      if (request !== imageRequest) return;
      const qr = decode(img, img.naturalWidth, img.naturalHeight, 1450);
      if (qr) discover(qr.data);
      else scanMessage("QR\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u30B3\u30FC\u30C9\u5168\u4F53\u304C\u306F\u3063\u304D\u308A\u5199\u3063\u305F\u753B\u50CF\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002");
    } catch {
      if (request === imageRequest) scanMessage("\u753B\u50CF\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u5225\u306E\u753B\u50CF\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002");
    } finally {
      URL.revokeObjectURL(url);
    }
  };
  window.addEventListener("pagehide", stopCamera);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopCamera();
  });
  function renderCollection() {
    $("cards").replaceChildren();
    const filter = $("collection-filter").value;
    const preview = filter === "all" && previewAll;
    $("secret-controls").hidden = filter !== "all";
    $("preview-status").hidden = !preview;
    $("secret-toggle").setAttribute("aria-pressed", String(preview));
    const visible = trains.filter((train) => filter === "all" || (filter === "found" ? unlocked : lineup).has(train.id));
    $("no-cards").hidden = visible.length !== 0;
    $("no-cards").textContent = filter === "picked" ? "\u9078\u629E\u4E2D\u306E\u8ECA\u4E21\u306F\u3042\u308A\u307E\u305B\u3093\u3002" : "\u30B9\u30AD\u30E3\u30F3\u753B\u9762\u3067\u8ECA\u4E21\u3092\u767A\u898B\u3057\u3088\u3046\u3002";
    for (const train of visible) {
      const found = unlocked.has(train.id);
      const picked = lineup.has(train.id);
      const showDetails = found || preview;
      const card = make("button");
      card.type = "button";
      card.dataset.id = train.id;
      card.className = showDetails ? "card" : "card unidentified";
      card.disabled = !found;
      if (found) card.setAttribute("aria-pressed", String(picked));
      const art = make("div");
      art.className = "card-art";
      art.append(showDetails ? collectionArt(train, true) : trainArt(train.id, 1));
      const number = make("span", catalogNumber(train));
      number.className = "catalog-number";
      if (train.starter) {
        const star = make("span", " \u2605");
        star.setAttribute("aria-label", "\u521D\u671F\u8ECA\u4E21");
        number.append(star);
      }
      art.append(number);
      if (picked) {
        const check = make("span", "\u2713");
        check.className = "selected";
        check.setAttribute("aria-hidden", "true");
        art.append(check);
      }
      const copy = make("div");
      copy.className = "card-copy";
      const detail = showDetails ? train.type + " \u30FB " + train.status : train.type;
      copy.append(make("b", showDetails ? train.name : "\u672A\u767A\u898B"), make("small", detail));
      if (showDetails) {
        copy.append(make("small", train.company));
        if (!found) copy.append(make("small", "\u672A\u767A\u898B"));
        const stats = make("div");
        stats.className = "meters";
        for (const [label, value, max] of [["\u52A0\u901F", train.a, 9], ["\u6700\u9AD8\u901F", train.v, 65]]) {
          const row = make("span", label);
          const meter = make("meter");
          meter.max = max;
          meter.value = value;
          meter.setAttribute("aria-label", label);
          row.append(meter);
          stats.append(row);
        }
        copy.append(stats);
      }
      if (found) {
        card.onclick = () => {
          if (lineup.has(train.id)) lineup.delete(train.id);
          else if (lineup.size < 4) lineup.add(train.id);
          else {
            $("selection").textContent = "\u51FA\u8D70\u3067\u304D\u308B\u306E\u306F4\u8ECA\u4E21\u307E\u3067\u3067\u3059\u3002";
            return;
          }
          renderCollection();
          const newCard = $("cards").querySelector('[data-id="' + train.id + '"]') ?? $("collection-filter");
          newCard.focus({ preventScroll: true });
        };
      }
      card.append(art, copy);
      $("cards").append(card);
    }
    $("selection").textContent = lineup.size ? lineup.size + "\u8ECA\u4E21\u3092\u9078\u629E\u4E2D\uFF082\u301C4\u8ECA\u4E21\uFF09" : "\u767A\u898B\u3057\u305F\u8ECA\u4E21\u304B\u30892\u301C4\u8ECA\u4E21\u3092\u9078\u307C\u3046\u3002";
    $("to-race").disabled = lineup.size < 2;
    $("reset-records").disabled = unlocked.size === 0;
  }
  $("collection-filter").onchange = renderCollection;
  $("secret-toggle").onclick = () => {
    previewAll = !previewAll;
    renderCollection();
    if (previewAll) {
      $("collection-filter").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  };
  $("to-race").onclick = () => {
    location.hash = "race";
  };
  $("reset-records").onclick = () => {
    $("reset-status").textContent = "";
    $("reset-error").hidden = true;
    $("reset-dialog").showModal();
  };
  $("reset-cancel").onclick = () => $("reset-dialog").close();
  $("reset-confirm").onclick = () => {
    try {
      localStorage.removeItem(saveKey);
    } catch {
      $("reset-error").textContent = "\u8A18\u9332\u3092\u6D88\u305B\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u30D6\u30E9\u30A6\u30B6\u30FC\u306E\u4FDD\u5B58\u8A2D\u5B9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
      $("reset-error").hidden = false;
      return;
    }
    unlocked.clear();
    lineup.clear();
    showCount();
    renderCollection();
    $("reset-dialog").close();
    $("reset-status").textContent = "\u767A\u898B\u8A18\u9332\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F\u3002";
  };
  window.addEventListener("storage", (event) => {
    if (event.storageArea !== localStorage || event.key !== saveKey && event.key !== null) return;
    try {
      const saved = JSON.parse(localStorage.getItem(saveKey) || "[]");
      unlocked.clear();
      if (Array.isArray(saved)) {
        for (const id of saved) if (byId.has(id)) unlocked.add(id);
      }
    } catch {
      return;
    }
    let lineupChanged = false;
    for (const id of lineup) {
      if (!unlocked.has(id)) {
        lineup.delete(id);
        lineupChanged = true;
      }
    }
    showCount();
    if (screen === "collection") renderCollection();
    if (screen === "race" && lineupChanged) renderRace();
    if (isMinigame(screen)) minigames.syncTrains();
  });
  var raceFrame = 0;
  var lanes = [];
  function stopRace() {
    cancelAnimationFrame(raceFrame);
    $("courses").disabled = false;
    $("start").disabled = lineup.size < 2;
    $("start").hidden = lineup.size < 2;
    $("edit-lineup").hidden = lineup.size >= 2;
  }
  function renderRace() {
    stopRace();
    $("lanes").replaceChildren();
    $("results").hidden = true;
    $("start-label").textContent = "\u30B9\u30BF\u30FC\u30C8";
    $("race-status").textContent = lineup.size < 2 ? "\u56F3\u9451\u30672\u301C4\u8ECA\u4E21\u3092\u9078\u3076\u3068\u51FA\u8D70\u3067\u304D\u307E\u3059\u3002" : "\u30B9\u30BF\u30FC\u30C8\u3092\u62BC\u3057\u3066\u51FA\u767A\uFF01";
    lanes = [...lineup].map((id) => {
      const train = byId.get(id);
      const lane = make("div");
      lane.className = "lane";
      const track = make("div");
      track.className = "track";
      track.append(trainArt(id));
      const label = make("strong", train.name);
      lane.style.setProperty("--lane-color", train.stripe);
      lane.append(track, label);
      $("lanes").append(lane);
      return { train, track };
    });
  }
  $("courses").onchange = renderRace;
  $("start").onclick = () => {
    if (lanes.length < 2) return;
    const distance = Number(document.querySelector("[name=course]:checked").value);
    const order = lanes.map(({ train }) => ({ train, time: finishTime(train, distance) })).sort((a, b) => a.time - b.time);
    const duration = order.at(-1).time;
    $("start").disabled = true;
    $("start-label").textContent = "\u30EC\u30FC\u30B9\u4E2D";
    $("courses").disabled = true;
    $("results").hidden = true;
    $("race-status").textContent = "\u3088\u30FC\u3044\u2026 3";
    $("race-status").scrollIntoView({ block: "nearest" });
    for (const { track } of lanes) track.style.setProperty("--progress", 0);
    const start = performance.now();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const playback = Math.max(1, duration / 9);
    function tick(now) {
      const elapsed = (now - start) / 1e3;
      if (elapsed < 3) {
        const message = "\u3088\u30FC\u3044\u2026 " + Math.ceil(3 - elapsed);
        if ($("race-status").textContent !== message) $("race-status").textContent = message;
      } else {
        const time = (elapsed - 3) * playback;
        for (const { train, track } of lanes) {
          if (!reduced || time >= duration) track.style.setProperty("--progress", Math.min(1, distanceAt(train, time) / distance));
        }
        if (time >= duration) {
          $("race-status").textContent = "\u30B4\u30FC\u30EB\uFF01";
          $("results").replaceChildren(...order.map(({ train, time: time2 }, index) => {
            const row = make("li");
            row.append(make("strong", index + 1 + "\u4F4D\u3000" + train.name), make("span", time2.toFixed(2) + " \u79D2"));
            return row;
          }));
          $("results").hidden = false;
          $("start-label").textContent = "\u3082\u3046\u4E00\u5EA6\u8D70\u308B";
          stopRace();
          $("results").scrollIntoView({ block: "nearest" });
          return;
        }
        const message = elapsed < 4 ? "\u30C9\u30F3\uFF01" : "\u30EC\u30FC\u30B9\u4E2D";
        if ($("race-status").textContent !== message) $("race-status").textContent = message;
      }
      raceFrame = requestAnimationFrame(tick);
    }
    raceFrame = requestAnimationFrame(tick);
  };
  var minigames = createMinigames(() => trains.filter((train) => unlocked.has(train.id)), trainArt);
  window.addEventListener("hashchange", route);
  route();
})();
