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
    ["\u3057\u304A\u304B\u305C\u30FB\u3044\u3057\u3065\u3061\uFF088600\u7CFB\uFF09", "JR\u56DB\u56FD\uFF0F8600\u7CFB", "express", "#d9e3dc", "#f97649"],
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
    ["\u30DD\u30E9\u30EA\u30B9", "\u672D\u5E4C\u5E02\u96FB\uFF0FA1200\u5F62", "tram", "#f0eee9", "#303236"],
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
    ["\u3042\u3092\u306B\u3088\u3057", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F19200\u7CFB", "express", "#59355e", "#c9a257"],
    ["\u30B9\u30AB\u30A4\u30E9\u30A4\u30CA\u30FC", "\u4EAC\u6210\u96FB\u9244\uFF0F3\u4EE3\u76EEAE\u5F62", "express", "#eef0ef", "#385886"],
    ["\u5357\u6D77 \u6614\u306E\u300C\u3053\u3046\u3084\u300D", "\u5357\u6D77\u96FB\u6C17\u9244\u9053\uFF0F20000\u7CFB\u30C7\u30E9\u30C3\u30AF\u30B9\u30BA\u30FC\u30E0\u30AB\u30FC", "express", "#eadcc9", "#a94048", true],
    ["\u65B0\u30D3\u30B9\u30BF\u30AB\u30FC", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F10100\u7CFB", "express", "#e69a56", "#354c65", true],
    ["\u5357\u6D77 \u30E9\u30D4\u30FC\u30C8", "\u5357\u6D77\u96FB\u6C17\u9244\u9053\uFF0F50000\u7CFB", "express", "#3d619c", "#2b456d"],
    ["\u8FD1\u9244\u306E\u666E\u901A\u96FB\u8ECA\uFF08\u8D64\uFF09", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F8A\u7CFB", "electric", "#f0e9e2", "#a7424f"],
    ["\u8FD1\u9244\u306E\u666E\u901A\u96FB\u8ECA\uFF08\u9752\uFF09", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F1A\u7CFB", "electric", "#e9eded", "#5389a3"],
    ["\u30ED\u30DE\u30F3\u30B9\u30AB\u30FC GSE", "\u5C0F\u7530\u6025\u96FB\u9244\uFF0F70000\u5F62", "express", "#e96747", "#a9433f"],
    ["Laview\uFF08\u30E9\u30D3\u30E5\u30FC\uFF09", "\u897F\u6B66\u9244\u9053\uFF0F001\u7CFB", "express", "#d5dddf", "#91a5a7"],
    ["\u6C5F\u30CE\u96FB305\u7DE8\u6210", "\u6C5F\u30CE\u5CF6\u96FB\u9244\uFF0F300\u5F62", "electric", "#e7d6a1", "#3e795a"],
    ["\u5FCD\u8005\u5217\u8ECA\uFF08\u9752\uFF09", "\u4F0A\u8CC0\u9244\u9053\uFF0F200\u7CFB", "electric", "#4d8aaa", "#3d527d"],
    ["\u4E09\u5C90\u9244\u9053\u5317\u52E2\u7DDA\uFF08\u9EC4\u8272\u3044\u96FB\u8ECA\uFF09", "\u4E09\u5C90\u9244\u9053\uFF0F270\u7CFB", "electric", "#f0c855", "#b35f42"],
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
    ["\u5927\u4E95\u5DDD\u9435\u9053 C11 312", "\u5927\u4E95\u5DDD\u9435\u9053\uFF0FC11\u5F62312\u53F7\u6A5F", "steam", "#45534d", "#a8a080", true],
    ["\u6614\u306E\u30C9\u30AF\u30BF\u30FC\u30A4\u30A8\u30ED\u30FC", "\u56FD\u9244\u30FBJR\uFF0F922\u5F62", "bullet", "#f5d752", "#38659b", true],
    ["\u6216\u308B\u5217\u8ECA", "JR\u4E5D\u5DDE\uFF0F\u30AD\u30CF47\u5F62", "diesel", "#dcb14c", "#483223"],
    ["\u65B0\u578B\u7279\u6025\u3084\u304F\u3082", "JR\u897F\u65E5\u672C\uFF0F273\u7CFB", "express", "#945f4b", "#e1cba2"],
    ["\u962A\u795E\u96FB\u9244", "\u962A\u795E\u96FB\u6C17\u9244\u9053\uFF0F8000\u7CFB", "electric", "#f1e1be", "#da7439"],
    ["\u307F\u305A\u307B\u30FB\u3055\u304F\u3089", "JR\u897F\u65E5\u672C\u30FBJR\u4E5D\u5DDE\uFF0FN700\u7CFB", "bullet", "#e8eee7", "#425672"],
    ["\u4EAC\u6025", "\u4EAC\u6D5C\u6025\u884C\u96FB\u9244\uFF0F2100\u5F62", "express", "#c23b37", "#f2e9d0"],
    ["\u4EAC\u6D5C\u6771\u5317\u7DDA", "JR\u6771\u65E5\u672C\uFF0FE233\u7CFB1000\u756A\u53F0", "electric", "#dce1de", "#4ba7cc"],
    ["\u6771\u6025\u6771\u6A2A\u7DDA", "\u6771\u6025\u96FB\u9244\uFF0F5050\u7CFB4000\u756A\u53F0", "electric", "#e4e4dd", "#c94a6b"],
    ["\u30EC\u30C3\u30C9\u30B5\u30F3\u30C0\u30FC\uFF08\u9280\uFF09", "JR\u8CA8\u7269\uFF0FEF510\u5F62500\u756A\u53F0", "locomotive", "#bfc4c9", "#3b5883"],
    ["DD51\u5F62", "\u56FD\u9244\u30FBJR\u5404\u793E\uFF0FDD51\u5F62", "dieselLocomotive", "#d86040", "#ede1c7"],
    ["\u8D64\u3044\u540D\u9244\u96FB\u8ECA", "\u540D\u53E4\u5C4B\u9244\u9053\uFF0F6000\u7CFB", "electric", "#c63d37", "#bd3632"],
    ["\u30E6\u30FC\u30ED\u30B9\u30BF\u30FC", "Eurostar\uFF0Fe320", "highSpeed", "#ccd1d5", "#243b64"],
    ["TGV", "\u30D5\u30E9\u30F3\u30B9\u56FD\u9244\uFF0FTGV Sud-Est", "highSpeed", "#e67736", "#474249", true],
    ["\u4EAC\u962A\u96FB\u9244", "\u4EAC\u962A\u96FB\u6C17\u9244\u9053\uFF0F8000\u7CFB", "express", "#a73340", "#e0a847"],
    ["\u4EAC\u738B", "\u4EAC\u738B\u96FB\u9244\uFF0F8000\u7CFB", "electric", "#dedbd3", "#b63581"],
    ["\u6771\u6B66\u96FB\u9244", "\u6771\u6B66\u9244\u9053\uFF0F50000\u7CFB", "electric", "#dedfd7", "#db7937"],
    ["\u6307\u5BBF\u306E\u305F\u307E\u3066\u7BB1", "JR\u4E5D\u5DDE\uFF0F\u30AD\u30CF47\u5F62", "diesel", "#eee8d9", "#303133"],
    ["\u5FD7\u56FD\u571F\u4F50 \u6642\u4EE3\u306E\u591C\u660E\u3051\u306E\u3082\u306E\u304C\u305F\u308A", "JR\u56DB\u56FD\uFF0F\u30AD\u30ED185\u5F62", "diesel", "#633e35", "#c59959"],
    ["A\u5217\u8ECA\u3067\u884C\u3053\u3046", "JR\u4E5D\u5DDE\uFF0F\u30AD\u30CF185\u7CFB", "diesel", "#333439", "#c5a453"],
    ["SAKU\u7F8ESAKU\u697D\uFF08\u3055\u304F\u3073\u3055\u304F\u3089\uFF09", "JR\u897F\u65E5\u672C\uFF0F\u30AD\u30CF40\u5F62", "diesel", "#f1b9c9", "#d987a4"],
    ["\u9752\u306E\u4EA4\u97FF\u66F2\uFF08\u30B7\u30F3\u30D5\u30A9\u30CB\u30FC\uFF09", "\u8FD1\u757F\u65E5\u672C\u9244\u9053\uFF0F16200\u7CFB", "express", "#273955", "#bfa161"],
    ["\u5E38\u78D0\u7DDA\u5FEB\u901F\uFF08\u7DD1\u306E\u5E2F\uFF09", "JR\u6771\u65E5\u672C\uFF0FE231\u7CFB0\u756A\u53F0", "electric", "#dce2de", "#34876d"],
    ["\u5E38\u78D0\u7DDA\u666E\u901A\uFF08\u9752\u306E\u5E2F\uFF09", "JR\u6771\u65E5\u672C\uFF0FE531\u7CFB", "electric", "#dce2e3", "#2456a4"],
    ["1\u53F7\u6A5F\u95A2\u8ECA", "\u5B98\u8A2D\u9244\u9053\uFF0F150\u5F62\uFF08\u65E71\u53F7\uFF09", "steam", "#353630", "#ac713e", true],
    ["\u9060\u5DDE\u9244\u9053\u306E\u8D64\u96FB", "\u9060\u5DDE\u9244\u9053\uFF0F2000\u5F62", "electric", "#c6333c", "#ede4d5"],
    ["\u30A2\u30EB\u30D4\u30B3\u4EA4\u901A\u30FB\u4E0A\u9AD8\u5730\u7DDA", "\u30A2\u30EB\u30D4\u30B3\u4EA4\u901A\uFF08\u65E7\u30FB\u677E\u672C\u96FB\u6C17\u9244\u9053\uFF09\uFF0F20100\u5F62", "electric", "#e9ece6", "#56a87d"],
    ["\u677E\u96FB\uFF08\u677E\u962A\u96FB\u6C17\u9244\u9053\uFF09", "\u677E\u962A\u7DDA\uFF0F\u30E2\u30CB201\u5F62\uFF08\u8EFD\u4FBF\u9244\u9053\u30FB\u8ECC\u9593762 mm\uFF09", "electric", "#eee0ba", "#315b47", true],
    ["\u30C9\u30AF\u30BF\u30FCS", "JR\u6771\u6D77\uFF0FN700S\uFF08\u691C\u6E2C\u6A5F\u80FD\u642D\u8F09\uFF09", "bullet", "#f5f4ed", "#2b4d90"],
    ["Max\u3068\u304D", "JR\u6771\u65E5\u672C\uFF0FE4\u7CFB\uFF08\u4E0A\u8D8A\u65B0\u5E79\u7DDA\uFF09", "bullet", "#eeeae3", "#253c76", true],
    ["\u540D\u9244\u30D1\u30CE\u30E9\u30DE\u30AB\u30FC", "\u540D\u53E4\u5C4B\u9244\u9053\uFF0F7000\u7CFB", "express", "#c72f43", "#c32b3e", true],
    ["\u6771\u6B66\u30EA\u30D0\u30C6\u30A3", "\u6771\u6B66\u9244\u9053\uFF0F500\u7CFB", "express", "#eee9df", "#427b7f"],
    ["\u3086\u308A\u304B\u3082\u3081", "\u3086\u308A\u304B\u3082\u3081\uFF0F7500\u7CFB", "electric", "#d8e0e2", "#4778a6"],
    ["\u306A\u306A\u3064\u661F in \u4E5D\u5DDE", "JR\u4E5D\u5DDE\uFF0FDF200\u5F627000\u756A\u53F0\u30FB77\u7CFB", "dieselLocomotive", "#5b2930", "#c9a263"],
    ["\u30AB\u30B7\u30AA\u30DA\u30A2", "JR\u6771\u65E5\u672C\uFF0FE26\u7CFB", "sleeper", "#d9e0e5", "#597796", true],
    ["\u30D6\u30EB\u30FC\u30C8\u30EC\u30A4\u30F3", "\u56FD\u9244\u30FBJR\uFF0FEF65\u5F62\u30FB24\u7CFB", "sleeper", "#2e4878", "#e9dab4", true],
    ["\u9759\u5CA1\u9244\u9053", "\u9759\u5CA1\u9244\u9053\uFF0FA3000\u5F62", "electric", "#dce0de", "#ca3e42"],
    ["\u4F0A\u8C46\u30AF\u30EC\u30A4\u30EB", "JR\u6771\u65E5\u672C\uFF0F651\u7CFB", "express", "#f3ecde", "#c9829a", true],
    ["\u56DB\u56FD\u307E\u3093\u306A\u304B\u5343\u5E74\u3082\u306E\u304C\u305F\u308A", "JR\u56DB\u56FD\uFF0F\u30AD\u30ED185\u7CFB", "diesel", "#24483b", "#c4a06e"],
    ["\u3057\u307E\u3093\u30C8\u30ED\u30C3\u30B3", "JR\u56DB\u56FD\uFF0F\u30AD\u30CF54\u5F62\u30FB\u30C8\u30E945000\u5F62", "diesel", "#e4ac3b", "#a84d39"]
  ];

  // dist/game.mjs
  var profiles = {
    bullet: ["\u65B0\u5E79\u7DDA", 3.4, 53],
    highSpeed: ["\u9AD8\u901F\u9244\u9053", 3.4, 53],
    express: ["\u96FB\u8ECA", 4.8, 38],
    electric: ["\u96FB\u8ECA", 6, 27],
    mono: ["\u30E2\u30CE\u30EC\u30FC\u30EB", 6.9, 20],
    sleeper: ["\u5BDD\u53F0\u5217\u8ECA", 3.4, 32],
    diesel: ["\u6C17\u52D5\u8ECA", 4.2, 29],
    tram: ["\u8DEF\u9762\u96FB\u8ECA", 7.6, 18],
    maglev: ["\u30EA\u30CB\u30A2", 2.8, 62],
    steam: ["SL", 2.9, 22],
    locomotive: ["\u96FB\u6C17\u6A5F\u95A2\u8ECA", 4.4, 30],
    dieselLocomotive: ["\u30C7\u30A3\u30FC\u30BC\u30EB\u6A5F\u95A2\u8ECA", 3.9, 27]
  };
  var starters = {
    1: ["zero", 3.1, 58, "\u4E38\u3044\u9F3B\u304C\u30C8\u30EC\u30FC\u30C9\u30DE\u30FC\u30AF\u306E\u521D\u4EE3\u65B0\u5E79\u7DDA\u3002"],
    13: ["hinotori", 4.7, 42, "\u6DF1\u7D05\u306E\u30DC\u30C7\u30A3\u304C\u76EE\u5370\u306E\u8FD1\u9244\u7279\u6025\u3002"],
    20: ["e235", 6.6, 24, "\u9EC4\u7DD1\u306E\u9854\u3067\u3001\u6771\u4EAC\u306E\u8857\u3092\u3050\u308B\u308A\u3002"],
    32: ["kiha40", 3.8, 26, "\u6731\u8272\u306E\u30DC\u30C7\u30A3\u3067\u3001\u306E\u3069\u304B\u306A\u30ED\u30FC\u30AB\u30EB\u7DDA\u3078\u3002"],
    47: ["hiro650", 8.2, 18, "\u30AF\u30EA\u30FC\u30E0\u3068\u7DD1\u306E\u3001\u5E83\u5CF6\u3092\u8D70\u308B\u8DEF\u9762\u96FB\u8ECA\u3002"]
  };
  var replacementIds = { 55: "ef210", 56: "eh500", 59: "aoniyoshi" };
  var catalogId = (number) => starters[number]?.[0] ?? replacementIds[number] ?? "train-" + number;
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
    return [{ id, number, name, company, profile, body, stripe, type, status: retired ? "\u5F15\u9000" : "\u73FE\u5F79", a, v, info, starter: Boolean(starters[number]) }];
  });
  var byId = new Map(trains.map((train) => [train.id, train]));
  var starterSlots = { 1: 1, 2: 13, 3: 20, 4: 32, 5: 47 };
  var reassignedSlots = { ...starterSlots, 13: 2, 20: 3, 32: 4, 47: 5 };
  var byNumber = new Map(trains.map((train) => [train.number, train.id]));
  var officialSlots = /* @__PURE__ */ new Map();
  for (let slot = 1; slot <= catalog.length; slot++) {
    const id = byNumber.get(reassignedSlots[slot] ?? slot);
    if (id) officialSlots.set(String(slot).padStart(2, "0"), id);
  }
  var dedicatedPrefix = "QR-TETSUDO:V1:";
  function codeFor(train) {
    const entry = [...officialSlots].find(([, id]) => id === train.id);
    return entry ? dedicatedPrefix + entry[0] : null;
  }
  function resolvePayload(payload) {
    if (payload.startsWith(dedicatedPrefix)) {
      const id = officialSlots.get(payload.slice(dedicatedPrefix.length));
      if (id) return byId.get(id);
    }
    let hash = 2166136261;
    for (const byte of new TextEncoder().encode(payload)) hash = Math.imul(hash ^ byte, 16777619);
    return trains[(hash >>> 0) % trains.length];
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
    const noseByProfile = { bullet: 36, highSpeed: 36, express: 21, maglev: 40 };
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
  function drawCoupledCar(ctx, train, x, rear) {
    const ink = "#233f43";
    ctx.save();
    ctx.translate(x, 0);
    for (const wheel of [24, 116]) {
      oval(ctx, wheel, 75, 10, 10, ink);
      oval(ctx, wheel, 75, 4, 4, "#758781");
    }
    round(ctx, 5, 10, 140, 64, rear ? 14 : 8, ink);
    round(ctx, 9, 14, 132, 56, rear ? 11 : 6, train.body);
    round(ctx, 9, 53, 132, 10, 2, train.stripe);
    for (const window2 of [15, 39, 63, 87, 111]) {
      round(ctx, window2, 25, 18, 21, 3, ink);
      round(ctx, window2 + 3, 28, 12, 5, 1, "#98c7bf");
    }
    if (rear) oval(ctx, 15, 59, 3, 3, "#ec755d");
    round(ctx, 141, 47, 19, 16, 2, ink);
    ctx.restore();
  }
  function trainConsistArt(id, portrait) {
    const train = byId.get(id);
    const canvas = document.createElement("canvas");
    canvas.className = "consist";
    canvas.width = 1090;
    canvas.height = 184;
    canvas.setAttribute("aria-hidden", "true");
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    drawCoupledCar(ctx, train, 0, true);
    drawCoupledCar(ctx, train, 160, false);
    if (portrait) {
      const scale = Math.min(221 / portrait.width, 80 / portrait.height);
      const width2 = portrait.width * scale;
      const height2 = portrait.height * scale;
      ctx.translate(320 + width2, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(portrait, 0, 86 - height2, width2, height2);
    } else {
      drawTrain(ctx, id, 305, 0, 1);
    }
    return canvas;
  }

  // dist/race-course.mjs
  var profiles2 = {
    town: {
      distance: 800,
      points: [[490, 342], [565, 342], [610, 342], [648, 287], [627, 211], [568, 194], [554, 116], [490, 93], [432, 138], [321, 217], [221, 307], [128, 333], [65, 279], [88, 209], [151, 196], [167, 131], [230, 137], [321, 217], [344, 302], [374, 342]]
    },
    mountain: {
      distance: 700,
      points: [[158, 314], [227, 311], [322, 269], [251, 233], [119, 222], [90, 183], [187, 164], [238, 106], [332, 147], [392, 75], [476, 57], [552, 102], [598, 181], [548, 243], [610, 317], [557, 365], [488, 326], [417, 376], [338, 338], [259, 388], [177, 382], [115, 371]]
    }
  };
  var width = 720;
  var height = 440;
  var laneColors = ["#ad392f", "#204f9b", "#17613b", "#78418a"];
  function specialty(train) {
    if (["locomotive", "dieselLocomotive"].includes(train.profile)) return "\u5742\u9053\u304C\u5F97\u610F";
    if (["bullet", "highSpeed", "express", "maglev"].includes(train.profile)) return "\u76F4\u7DDA\u304C\u5F97\u610F";
    if (["electric", "tram", "mono"].includes(train.profile)) return "\u30AB\u30FC\u30D6\u304C\u5F97\u610F";
    return "\u30D0\u30E9\u30F3\u30B9\u578B";
  }
  function performanceFor(train, segment) {
    const type = specialty(train);
    if (segment === "straight" || segment === "bridge") {
      return type === "\u76F4\u7DDA\u304C\u5F97\u610F" ? [train.a * 1.13, train.v * 1.16] : [train.a, train.v];
    }
    if (segment === "sweeper") return [train.a * 0.95, train.v * 0.93];
    if (segment === "curve") {
      if (type === "\u30AB\u30FC\u30D6\u304C\u5F97\u610F") return [train.a * 1.12, Math.max(26, train.v * 1.14)];
      if (type === "\u5742\u9053\u304C\u5F97\u610F") return [train.a * 0.88, Math.min(23, train.v)];
      return [train.a * 0.79, Math.min(train.v, 19)];
    }
    if (type === "\u5742\u9053\u304C\u5F97\u610F") return [train.a * 1.7, train.v * 1.36];
    return [train.a * 0.47, Math.min(train.v * 0.73, 17)];
  }
  var step = 0.025;
  function simulateRace(train, course) {
    const { sections, distance } = profiles2[course];
    const samples = [0];
    let position = 0, speed = 0, segment = 0;
    while (position < distance) {
      if (position >= sections[segment][0] * distance && segment < sections.length - 1) segment++;
      const [acceleration, limit] = performanceFor(train, sections[segment][1]);
      const nextSpeed = speed > limit ? Math.max(limit, speed - 13 * step) : Math.min(limit, speed + acceleration * step);
      position += (speed + nextSpeed) * step / 2;
      speed = nextSpeed;
      samples.push(position / distance);
    }
    const i = samples.length - 1;
    const time = step * (i - 1 + (1 - samples[i - 1]) / (samples[i] - samples[i - 1]));
    return { time, positionAt(seconds) {
      if (seconds >= time) return 1;
      const index = Math.max(0, seconds / step);
      const left = Math.floor(index);
      return samples[left] + (samples[left + 1] - samples[left]) * (index - left);
    } };
  }
  function spline(points) {
    const out = [];
    const read = (i) => points[(i + points.length) % points.length];
    const interpolate = (a, b, c, d, t) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
    for (let i = 0; i < points.length; i++) {
      const [a, b, c, d] = [read(i - 1), read(i), read(i + 1), read(i + 2)];
      for (let sample = 0; sample < 24; sample++) {
        const t = sample / 24;
        out.push([interpolate(a[0], b[0], c[0], d[0], t), b[1] === c[1] ? b[1] : interpolate(a[1], b[1], c[1], d[1], t)]);
      }
    }
    out.push(out[0]);
    let length = 0;
    const lengths = out.map(([x, y], i) => {
      if (i) length += Math.hypot(x - out[i - 1][0], y - out[i - 1][1]);
      return length;
    });
    return { out, lengths, length };
  }
  var paths = Object.fromEntries(Object.entries(profiles2).map(([key, { points }]) => [key, spline(points)]));
  var fractionOf = (course, index) => paths[course].lengths[index * 24] / paths[course].length;
  var overpass = fractionOf("town", 9);
  var underpass = fractionOf("town", 17);
  profiles2.town.sections = [
    [fractionOf("town", 2), "straight"],
    [fractionOf("town", 8), "curve"],
    [fractionOf("town", 10), "bridge"],
    [fractionOf("town", 12), "sweeper"],
    [fractionOf("town", 19), "curve"],
    [1, "straight"]
  ];
  var tunnelFrom = fractionOf("mountain", 11) - 0.015;
  var tunnelTo = fractionOf("mountain", 12) + 0.012;
  profiles2.mountain.sections = [
    [fractionOf("mountain", 4), "curve"],
    [fractionOf("mountain", 7), "grade"],
    [fractionOf("mountain", 9), "curve"],
    [tunnelFrom, "grade"],
    [tunnelTo, "tunnel"],
    [fractionOf("mountain", 15), "curve"],
    [1, "curve"]
  ];
  var crossingRoadX = 193;
  var townRiver = [508, 571];
  function coursePoint(course, fraction, offset = 0) {
    const { out, lengths, length } = paths[course];
    const distance = (fraction % 1 + 1) % 1 * length;
    let low = 0, high = out.length - 1;
    while (high - low > 1) {
      const middle = low + high >> 1;
      if (lengths[middle] > distance) high = middle;
      else low = middle;
    }
    const ratio = (distance - lengths[low]) / (lengths[high] - lengths[low]);
    const dx = out[high][0] - out[low][0], dy = out[high][1] - out[low][1];
    const angle = Math.atan2(dy, dx);
    return {
      x: out[low][0] + dx * ratio - Math.sin(angle) * offset,
      y: out[low][1] + dy * ratio + Math.cos(angle) * offset,
      angle
    };
  }
  function polygon(ctx, color, points) {
    ctx.fillStyle = color;
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fill();
  }
  function road(ctx, x, y, w, h) {
    ctx.fillStyle = "#b9aaa0";
    ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    ctx.fillStyle = "#686f70";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#e8daa4";
    if (h > w) for (let at = y + 3; at < y + h; at += 18) ctx.fillRect(x + w / 2 - 1, at, 2, 8);
    else for (let at = x + 3; at < x + w; at += 18) ctx.fillRect(at, y + h / 2 - 1, 8, 2);
  }
  function car(ctx, x, y, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = "#293634";
    ctx.fillRect(-8, -5, 16, 10);
    ctx.fillStyle = color;
    ctx.fillRect(-7, -4, 14, 8);
    ctx.fillStyle = "#b4ccd0";
    ctx.fillRect(-3, -3, 6, 6);
    ctx.fillStyle = "#fff3ac";
    ctx.fillRect(6, -3, 2, 2);
    ctx.fillRect(6, 1, 2, 2);
    ctx.restore();
  }
  function highrise(ctx, x, y, w, h, color) {
    polygon(ctx, "#586b6a", [[x + w, y], [x + w + 8, y - 7], [x + w + 8, y + h - 7], [x + w, y + h]]);
    polygon(ctx, "#cbd2bc", [[x, y], [x + 8, y - 7], [x + w + 8, y - 7], [x + w, y]]);
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#c9e5df";
    for (let a = x + 5; a < x + w - 5; a += 10) for (let b = y + 6; b < y + h - 7; b += 10) ctx.fillRect(a, b, 5, 5);
  }
  function city(ctx, seconds) {
    ctx.fillStyle = "#c8dbc5";
    ctx.fillRect(0, 0, width, height);
    const [riverLeft, riverRight] = townRiver;
    ctx.fillStyle = "#80b6c5";
    ctx.fillRect(riverLeft, 0, riverRight - riverLeft, height);
    ctx.strokeStyle = "#b2dce0";
    ctx.lineWidth = 3;
    for (let y = 0; y < height; y += 18) {
      ctx.beginPath();
      ctx.moveTo(riverLeft + 5, y);
      ctx.lineTo(riverRight - 4, y + 4);
      ctx.stroke();
    }
    for (const [x, y, w, h] of [[0, 404, 720, 28], [crossingRoadX - 16, 0, 32, 408], [674, 0, 32, 440]]) road(ctx, x, y, w, h);
    for (const [i, [x, y, w, h]] of [
      [17, 28, 32, 74],
      [59, 29, 27, 49],
      [103, 28, 35, 63],
      [227, 175, 30, 68],
      [273, 187, 27, 43],
      [421, 189, 29, 45],
      [459, 184, 25, 57],
      [585, 28, 31, 66],
      [627, 37, 27, 41],
      [18, 197, 29, 52],
      [627, 340, 26, 30],
      [279, 16, 33, 64]
    ].entries()) highrise(ctx, x, y, w, h, ["#76979a", "#ad877b", "#98aaa1", "#a49ab1"][i % 4]);
    const palette = ["#e27258", "#f2ad4d", "#d6ebdf", "#659cc7", "#d694a5", "#eee1ad"];
    for (let i = 0; i < 20; i++) {
      const sign = i % 2 === 0 ? 1 : -1;
      const distance = ((i * 72 + sign * seconds * (52 + i % 3 * 9)) % 758 + 758) % 758 - 19;
      if (i < 10) car(ctx, distance, 411 + i % 2 * 14, sign > 0 ? 0 : Math.PI, palette[i % 6]);
      else {
        const y = (distance * height / 720 + height) % height;
        const x = (i < 16 ? crossingRoadX : 690) + (i % 2 ? 8 : -8);
        car(ctx, x, y, sign * Math.PI / 2, palette[i % 6]);
      }
    }
  }
  function hills(ctx) {
    ctx.fillStyle = "#c3d8ae";
    ctx.fillRect(0, 0, width, height);
    for (const [color, left, base, crown, right] of [
      ["#a8bf96", -45, 206, 5, 333],
      ["#98b68b", 136, 237, 15, 576],
      ["#86a97f", 322, 258, 11, 692]
    ]) {
      const middle = (left + right) / 2;
      const span = right - left;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(left, base);
      ctx.bezierCurveTo(left + span * 0.18, base, left + span * 0.23, crown, middle, crown);
      ctx.bezierCurveTo(right - span * 0.23, crown, right - span * 0.18, base, right, base);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = "#78b5c4";
    ctx.lineWidth = 29;
    ctx.beginPath();
    ctx.moveTo(683, 0);
    ctx.bezierCurveTo(630, 90, 738, 137, 677, 221);
    ctx.bezierCurveTo(626, 291, 712, 337, 670, 440);
    ctx.stroke();
    ctx.strokeStyle = "#b8dfe2";
    ctx.lineWidth = 4;
    ctx.stroke();
    for (const [x, y, w, h] of [[391, 276, 53, 25], [452, 270, 56, 24], [293, 423, 50, 14], [354, 419, 50, 18], [479, 412, 54, 25], [562, 413, 56, 24]]) {
      polygon(ctx, "#63834b", [[x, y], [x + w, y], [x + w - 6, y + h], [x - 6, y + h]]);
      polygon(ctx, "#9cc29b", [[x + 4, y + 4], [x + w - 5, y + 4], [x + w - 10, y + h - 4], [x, y + h - 4]]);
      ctx.fillStyle = "#679651";
      for (let row = y + 9; row < y + h - 5; row += 8) {
        for (let stem = x + 6; stem < x + w - 10; stem += 8) ctx.fillRect(stem, row, 3, 4);
      }
    }
    for (const [x, y, size] of [[64, 65, 25], [284, 213, 31], [479, 193, 40], [131, 269, 25], [405, 266, 32], [607, 47, 24], [34, 328, 31]]) {
      polygon(ctx, "#788476", [[x - size, y + 10], [x - size * 0.7, y - 7], [x - 4, y - 16], [x + size * 0.58, y - 10], [x + size, y + 10]]);
      polygon(ctx, "#a3aea0", [[x - size * 0.7, y - 7], [x - 4, y - 16], [x + size * 0.58, y - 10], [x + 5, y + 1]]);
    }
  }
  function scenery(ctx, course, seconds) {
    if (course === "town") city(ctx, seconds);
    else hills(ctx);
  }
  function trace(ctx, course, offset, start = 0, end = 1) {
    ctx.beginPath();
    const count = Math.max(4, Math.ceil((end - start) * 220));
    for (let i = 0; i <= count; i++) {
      const { x, y } = coursePoint(course, start + (end - start) * i / count, offset);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
  }
  function drawRaceCourse(ctx, course, lanes2, positions, seconds = 0) {
    scenery(ctx, course, seconds);
    const count = Math.max(2, lanes2.length);
    const offsets = Array.from({ length: count }, (_, i) => (i - (count - 1) / 2) * 15);
    ctx.lineJoin = "round";
    const mountainCrossing = fractionOf("mountain", 20);
    if (course === "mountain") {
      const { x, y, angle } = coursePoint(course, mountainCrossing);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      road(ctx, -10, -47, 20, 94);
      car(ctx, 0, 36 + Math.sin(seconds) * 8, -Math.PI / 2, "#e6ac60");
      ctx.restore();
    }
    for (const offset of offsets) {
      trace(ctx, course, offset);
      ctx.strokeStyle = "#ae9d7f";
      ctx.lineWidth = 11;
      ctx.stroke();
      ctx.strokeStyle = "#4c544a";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.strokeStyle = "#e9d6ba";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    if (course === "town") {
      const intervals = [];
      let start = null;
      for (let i = 0; i <= 200; i++) {
        const p = i / 200;
        const { x } = coursePoint(course, p);
        if (x >= townRiver[0] && x <= townRiver[1] && start === null) start = p;
        else if ((x < townRiver[0] || x > townRiver[1]) && start !== null) {
          intervals.push([start, p]);
          start = null;
        }
      }
      for (const [from, to] of intervals) for (const offset of [offsets[0] - 8, offsets.at(-1) + 8]) {
        trace(ctx, course, offset, from, to);
        ctx.strokeStyle = "#426d70";
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.beginPath();
        for (let p = from; p + 0.01 < to; p += 0.012) {
          const a = coursePoint(course, p, offset);
          const b = coursePoint(course, p + 5e-3, offset + (offset < 0 ? -9 : 9));
          const c = coursePoint(course, p + 0.01, offset);
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.lineTo(c.x, c.y);
        }
        ctx.strokeStyle = "#537b79";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      trace(ctx, course, 0, overpass - 0.042, overpass + 0.042);
      ctx.lineWidth = count * 15 + 15;
      ctx.strokeStyle = "#78938c";
      ctx.stroke();
      ctx.lineWidth = count * 15 + 8;
      ctx.strokeStyle = "#c4b493";
      ctx.stroke();
      for (const offset of offsets) {
        trace(ctx, course, offset, overpass - 0.042, overpass + 0.042);
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#4c544a";
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#e9d6ba";
        ctx.stroke();
      }
    } else {
      for (const [stroke, color] of [[count * 15 + 22, "#657956"], [count * 15 + 5, "#425b4c"]]) {
        trace(ctx, course, 0, tunnelFrom, tunnelTo);
        ctx.lineWidth = stroke;
        ctx.strokeStyle = color;
        ctx.stroke();
      }
    }
    const crossings = course === "mountain" ? [mountainCrossing] : roadIntersections();
    for (const crossing of crossings) drawCrossing(ctx, course, crossing, offsets.at(-1) + 15);
    drawStartFinish(ctx, course, count);
    for (const [i, lane] of lanes2.entries()) {
      const p = positions[i] ?? 0;
      if (course === "mountain" && p >= tunnelFrom && p <= tunnelTo || course === "town" && Math.abs(p - underpass) < 0.028) continue;
      const { x, y, angle } = coursePoint(course, p, offsets[i]);
      const leftward = Math.cos(angle) < 0;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(leftward ? angle - Math.sign(angle) * Math.PI : angle);
      if (lane.illustration) {
        if (!leftward) ctx.scale(-1, 1);
        const ratio = Math.min(76 / lane.illustration.width, 40 / lane.illustration.height);
        const w = lane.illustration.width * ratio, h = lane.illustration.height * ratio;
        ctx.drawImage(lane.illustration, -w / 2, 3 - h, w, h);
      } else {
        if (leftward) ctx.scale(-1, 1);
        ctx.drawImage(lane.sprite, -26, -14, 52, 20);
      }
      ctx.restore();
      const offset = positions[i] ? 18 : 20 + i * 13;
      const bx = x - Math.cos(angle) * offset, by = y - Math.sin(angle) * offset - 14;
      ctx.fillStyle = laneColors[i];
      ctx.beginPath();
      ctx.arc(bx, by, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fffdf0";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#fffdf0";
      ctx.font = "bold 13px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(i + 1), bx, by + 1);
    }
  }
  function drawStartFinish(ctx, course, count) {
    const { x, y, angle } = coursePoint(course, 0);
    const rows = count * 2 + 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = "#233a33";
    ctx.fillRect(-11, -rows * 4 - 1, 22, rows * 8 + 2);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < 2; col++) {
        ctx.fillStyle = (row + col) % 2 ? "#fff9e7" : "#233a33";
        ctx.fillRect(col * 9 - 9, row * 8 - rows * 4, 9, 8);
      }
    }
    ctx.restore();
    const labelX = course === "town" ? x : 114;
    const labelY = y + (course === "town" ? 48 : 105);
    ctx.fillStyle = "#233a33";
    ctx.fillRect(labelX - 94, labelY - 14, 188, 28);
    ctx.fillStyle = "#fff9e7";
    ctx.font = "bold 20px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("\u30B9\u30BF\u30FC\u30C8 / \u30B4\u30FC\u30EB", labelX, labelY + 1);
  }
  function roadIntersections() {
    const result = [];
    for (let i = 1; i <= 200; i++) {
      const from = coursePoint("town", (i - 1) / 200).x, to = coursePoint("town", i / 200).x;
      if (from < crossingRoadX !== to < crossingRoadX) result.push((i - 1 + (crossingRoadX - from) / (to - from)) / 200);
    }
    return result;
  }
  function drawCrossing(ctx, course, p, edge) {
    const { x, y, angle } = coursePoint(course, p);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    for (const [i, side] of [-1, 1].entries()) {
      const gy = side * edge;
      ctx.fillStyle = "#3c423a";
      ctx.fillRect(-17, gy - 6, 5, 12);
      ctx.fillStyle = "#f8cd55";
      ctx.fillRect(-17, gy - 5, 5, 4);
      ctx.fillStyle = "#2f3630";
      ctx.fillRect(-14, gy - 2, 26, 5);
      ctx.fillStyle = "#edce69";
      for (let vx = -13; vx < 12; vx += 8) ctx.fillRect(vx, gy - 2, 4, 5);
      ctx.fillStyle = i ? "#f46754" : "#ed573f";
      ctx.beginPath();
      ctx.arc(-14, gy - 7, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  function startRaceSound() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return () => {
    };
    try {
      const context = new Audio();
      if (context.state === "suspended") context.resume().catch(() => {
      });
      const now = context.currentTime + 0.025;
      for (let cue = 0; cue < 4; cue++) {
        const start = now + cue;
        const duration = cue === 3 ? 0.72 : 0.11;
        const oscillator = context.createOscillator();
        const level = context.createGain();
        oscillator.type = "triangle";
        oscillator.frequency.setValueAtTime(cue === 3 ? 880 : 440, start);
        level.gain.setValueAtTime(1e-3, start);
        level.gain.exponentialRampToValueAtTime(cue === 3 ? 0.14 : 0.1, start + 9e-3);
        level.gain.exponentialRampToValueAtTime(1e-3, start + duration);
        oscillator.connect(level).connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + duration + 0.015);
      }
      return () => context.close().catch(() => {
      });
    } catch {
      return () => {
      };
    }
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
    [54, 55, 56, 57, 58, null, 60, 61, 62, 63, 64, 65],
    [66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77],
    [78, 79, 80, 81]
  ];
  var portraits = /* @__PURE__ */ new Map();
  for (const [sheet, numbers] of sheets.entries()) {
    for (const [index, number] of numbers.entries()) {
      if (number === null) continue;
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
  portraits.set(70, { file: "catalog-hokusei.webp", crop: [165, 32, 1210, 965], scale: 0.94 });
  for (const [index, number] of [59, 82, 83, 84, 85, 86, 87, 88, 89].entries()) {
    const row = Math.floor(index / 3);
    const top = Math.round(row * 1024 / 3);
    portraits.set(number, {
      file: "catalog-expansion.webp",
      crop: [index % 3 * 512, top, 512, Math.round((row + 1) * 1024 / 3) - top]
    });
  }
  portraits.set(90, { file: "catalog-locomotives.webp", crop: [0, 190, 768, 644] });
  portraits.set(91, { file: "catalog-locomotives.webp", crop: [768, 190, 768, 644] });
  for (let index = 0; index < 6; index++) {
    portraits.set(92 + index, {
      file: "catalog-international.webp",
      crop: [index % 3 * 512, Math.floor(index / 3) * 512 + 40, 512, 432]
    });
  }
  for (let index = 0; index < 5; index++) {
    portraits.set(98 + index, {
      file: "catalog-tourism.webp",
      crop: [index % 3 * 512, Math.floor(index / 3) * 512 + 40, 512, 432]
    });
  }
  portraits.set(103, { file: "catalog-joban.webp", crop: [0, 282, 768, 580] });
  portraits.set(104, { file: "catalog-joban.webp", crop: [768, 282, 768, 580] });
  portraits.set(105, { file: "catalog-first-locomotive.webp", crop: [0, 0, 1536, 1024], scale: 0.94 });
  portraits.set(106, { file: "catalog-enshu-panorama.webp", crop: [0, 222, 768, 656] });
  portraits.set(107, { file: "catalog-regional.webp", crop: [768, 190, 768, 644] });
  portraits.set(108, { file: "catalog-matsusaka.webp", crop: [0, 0, 1536, 1024], scale: 0.94 });
  portraits.set(109, { file: "catalog-dr-max.webp", crop: [0, 190, 768, 644] });
  portraits.set(110, { file: "catalog-dr-max.webp", crop: [768, 190, 768, 644] });
  portraits.set(111, { file: "catalog-enshu-panorama.webp", crop: [768, 222, 768, 656] });
  portraits.set(41, { file: "catalog-polaris-black.webp", crop: [270, 70, 1060, 920], scale: 0.94 });
  for (let index = 0; index < 9; index++) {
    const row = Math.floor(index / 3);
    const top = Math.round(row * 1024 / 3);
    portraits.set(112 + index, {
      file: "catalog-120.webp",
      crop: [index % 3 * 512, top, 512, Math.round((row + 1) * 1024 / 3) - top]
    });
  }
  var frameRatio = 384 / 341;
  function portraitFor(train) {
    const original = originals[train.id];
    return original ? { file: "starter-trains.png", crop: original, scale: 0.88 } : portraits.get(train.number);
  }
  function collectionArt(train, lazy = false) {
    return renderPortrait(portraitFor(train), lazy);
  }
  function kodamaCoverArt() {
    return renderPortrait({ file: "kodama-green.webp", crop: [172, 104, 1188, 803], scale: 0.89 }, false);
  }
  function renderPortrait({ file, crop, scale = 1 }, lazy) {
    const [left, top, width2, height2] = crop;
    const frame2 = document.createElement("div");
    frame2.className = "train-portrait";
    frame2.style.setProperty("--portrait-ratio", frameRatio);
    frame2.setAttribute("aria-hidden", "true");
    const viewport = document.createElement("div");
    const cropRatio = width2 / height2;
    viewport.className = "portrait-crop";
    viewport.style.aspectRatio = cropRatio;
    viewport.style.width = 100 * scale * Math.min(1, cropRatio / frameRatio) + "%";
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    if (lazy) img.loading = "lazy";
    img.src = "./images/" + file;
    img.style.width = 1536 / width2 * 100 + "%";
    img.style.height = 1024 / height2 * 100 + "%";
    img.style.left = -left / width2 * 100 + "%";
    img.style.top = -top / height2 * 100 + "%";
    viewport.append(img);
    frame2.append(viewport);
    return frame2;
  }

  // dist/race-portraits.mjs
  var cache = /* @__PURE__ */ new Map();
  var sheets2 = /* @__PURE__ */ new Map();
  function loadSheet(file) {
    if (!sheets2.has(file)) {
      const image = new Image();
      image.src = "./images/" + file;
      sheets2.set(file, image.decode().then(() => image));
    }
    return sheets2.get(file);
  }
  function racePortrait(train) {
    if (!cache.has(train.id)) cache.set(train.id, prepare(train));
    return cache.get(train.id);
  }
  async function prepare(train) {
    const { file, crop } = portraitFor(train);
    return cutoutPortrait(await loadSheet(file), crop);
  }
  function cutoutPortrait(image, crop) {
    const canvas = document.createElement("canvas");
    const width2 = canvas.width = 156;
    const height2 = canvas.height = Math.round(width2 * crop[3] / crop[2]);
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(image, ...crop, 0, 0, width2, height2);
    const pixels = ctx.getImageData(0, 0, width2, height2);
    const { data } = pixels;
    const queue = [];
    function remove(index) {
      if (data[index * 4 + 3] === 0) return;
      const [r, g, b] = data.subarray(index * 4, index * 4 + 3);
      if (r < 204 || g < 188 || b < 164 || r - g > 32 || g - b > 35 || b > g + 9) return;
      data[index * 4 + 3] = 0;
      queue.push(index);
    }
    for (let x = 0; x < width2; x++) {
      remove(x);
      remove((height2 - 1) * width2 + x);
    }
    for (let y = 0; y < height2; y++) {
      remove(y * width2);
      remove(y * width2 + width2 - 1);
    }
    for (let i = 0; i < queue.length; i++) {
      const index = queue[i], x = index % width2;
      if (x > 0) remove(index - 1);
      if (x < width2 - 1) remove(index + 1);
      if (index >= width2) remove(index - width2);
      if (index + width2 < width2 * height2) remove(index + width2);
    }
    ctx.putImageData(pixels, 0, 0);
    let left = width2, right = -1, top = height2, bottom = -1;
    for (let y = 0; y < height2; y++) for (let x = 0; x < width2; x++) {
      if (!data[(y * width2 + x) * 4 + 3]) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
    if (right < left) throw new Error("Missing train illustration");
    const fitted = document.createElement("canvas");
    fitted.width = right - left + 1;
    fitted.height = bottom - top + 1;
    fitted.getContext("2d").drawImage(canvas, left, top, fitted.width, fitted.height, 0, 0, fitted.width, fitted.height);
    return fitted;
  }

  // dist/scanner.mjs
  var fullFrame = (width2, height2) => [0, 0, width2, height2];
  function cameraRegion(width2, height2, videoBox, guideBox) {
    const scale = Math.min(videoBox.width / width2, videoBox.height / height2);
    if (!scale || !guideBox.width || !guideBox.height) return fullFrame(width2, height2);
    const offsetX = videoBox.left + (videoBox.width - width2 * scale) / 2;
    const offsetY = videoBox.top + (videoBox.height - height2 * scale) / 2;
    const padding = Math.max(guideBox.width, guideBox.height) * 0.18;
    const left = Math.max(0, Math.floor((guideBox.left - padding - offsetX) / scale));
    const top = Math.max(0, Math.floor((guideBox.top - padding - offsetY) / scale));
    const right = Math.min(width2, Math.ceil((guideBox.right + padding - offsetX) / scale));
    const bottom = Math.min(height2, Math.ceil((guideBox.bottom + padding - offsetY) / scale));
    return right > left && bottom > top ? [left, top, right - left, bottom - top] : fullFrame(width2, height2);
  }
  function cameraPasses(width2, height2, videoBox, guideBox) {
    const guide = cameraRegion(width2, height2, videoBox, guideBox);
    const full = fullFrame(width2, height2);
    return [
      { region: guide, maxSize: 1700, inversion: "dontInvert" },
      { region: full, maxSize: 900, inversion: "dontInvert" },
      { region: guide, maxSize: 2200, enhance: true },
      { region: full, maxSize: 2e3 }
    ];
  }
  function imagePasses(width2, height2) {
    const full = fullFrame(width2, height2);
    const size = Math.max(width2, height2);
    const passes = [{ region: full, maxSize: 960 }];
    if (size > 960) passes.push({ region: full, maxSize: 1800 });
    if (size > 1800) {
      const tileWidth = Math.ceil(width2 * 0.65);
      const tileHeight = Math.ceil(height2 * 0.65);
      for (const top of [0, height2 - tileHeight]) {
        for (const left of [0, width2 - tileWidth]) {
          passes.push({ region: [left, top, tileWidth, tileHeight], maxSize: 2100 });
        }
      }
    }
    passes.push({ region: full, maxSize: 2e3, enhance: true });
    return passes;
  }
  function enhanceContrast(data, width2, height2) {
    const gray = new Uint8Array(width2 * height2);
    const histogram = new Uint32Array(256);
    for (let index = 0; index < gray.length; index++) {
      const pixel = index * 4;
      const value = 77 * data[pixel] + 150 * data[pixel + 1] + 29 * data[pixel + 2] >> 8;
      gray[index] = value;
      histogram[value]++;
    }
    const tail = gray.length * 5e-3;
    let low = 0, high = 255;
    for (let sum = 0; low < 255 && sum + histogram[low] < tail; low++) sum += histogram[low];
    for (let sum = 0; high > 0 && sum + histogram[high] < tail; high--) sum += histogram[high];
    const stretch = Math.min(6, 255 / Math.max(1, high - low));
    for (let y = 1; y < height2 - 1; y++) {
      for (let x = 1; x < width2 - 1; x++) {
        const index = y * width2 + x;
        const value = gray[index];
        const neighbors = gray[index - 1] + gray[index + 1] + gray[index - width2] + gray[index + width2];
        const sharpened = (value - low + (value - neighbors / 4) * 0.65) * stretch;
        const pixel = index * 4;
        data[pixel] = data[pixel + 1] = data[pixel + 2] = sharpened;
      }
    }
  }
  function createQrDecoder(canvas, readQr) {
    const context = canvas.getContext("2d", { willReadFrequently: true, alpha: false });
    return function decode2(source, region, maxSize, inversionAttempts = "attemptBoth", enhance = false) {
      const [left, top, width2, height2] = region;
      const scale = Math.min(1, maxSize / Math.max(width2, height2));
      const pixelWidth = Math.max(1, Math.round(width2 * scale));
      const pixelHeight = Math.max(1, Math.round(height2 * scale));
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
      context.fillStyle = "#fff";
      context.fillRect(0, 0, pixelWidth, pixelHeight);
      context.drawImage(source, left, top, width2, height2, 0, 0, pixelWidth, pixelHeight);
      const pixels = context.getImageData(0, 0, pixelWidth, pixelHeight);
      if (enhance) enhanceContrast(pixels.data, pixelWidth, pixelHeight);
      return readQr(pixels.data, pixelWidth, pixelHeight, { inversionAttempts });
    };
  }

  // dist/animal-delivery.mjs
  var center = 4;
  var radius = 38;
  var ringAngles = [[0, -150], [9, -120], [1, -90], [2, -60], [10, -30], [5, 0], [8, 30], [11, 60], [7, 90], [6, 120], [12, 150], [3, 180]];
  var ring = ringAngles.map(([id]) => id);
  var angles = new Map(ringAngles.map(([id, degrees]) => [id, degrees * Math.PI / 180]));
  var names = ["\u306F\u306A\u99C5", "\u304D\u305F\u99C5", "\u3082\u308A\u99C5", "\u306B\u3057\u99C5", "\u307E\u3093\u306A\u304B\u99C5", "\u3072\u304C\u3057\u99C5", "\u304B\u308F\u99C5", "\u307F\u306A\u307F\u99C5", "\u305D\u3089\u99C5", "\u3042\u304A\u3070\u99C5", "\u3044\u305A\u307F\u99C5", "\u3053\u3082\u308C\u3073\u99C5", "\u3064\u304D\u99C5", "\u304D\u305F\u306A\u304B\u99C5", "\u307F\u306A\u307F\u306A\u304B\u99C5"];
  var loopTracks = ring.map((id, index) => [id, ring[(index + 1) % ring.length]]);
  function onRing(angle) {
    return { x: 50 + radius * Math.cos(angle), y: 50 + radius * Math.sin(angle) };
  }
  var stations = names.map((name, id) => ({
    name,
    ...angles.has(id) ? onRing(angles.get(id)) : { x: 50, y: 50 + (id === 13 ? -radius / 2 : id === 14 ? radius / 2 : 0) }
  }));
  var crossTracks = [[1, 13], [13, 4], [4, 14], [14, 7], [3, 4], [4, 5]];
  var tracks = [...loopTracks, ...crossTracks];
  var animals = [
    { name: "\u3046\u3055\u304E", picture: "\u{1F430}", home: 0 },
    { name: "\u305E\u3046", picture: "\u{1F418}", home: 1 },
    { name: "\u306D\u3053", picture: "\u{1F431}", home: 2 },
    { name: "\u304F\u307E", picture: "\u{1F43B}", home: 6 },
    { name: "\u30DA\u30F3\u30AE\u30F3", picture: "\u{1F427}", home: 7 },
    { name: "\u304D\u308A\u3093", picture: "\u{1F992}", home: 8 }
  ];
  var goal = 3;
  var maxOnboard = 2;
  var rankingKey = "qr-tetsudo.delivery-station-count.v1";
  var arrowDirections = /* @__PURE__ */ new Map([
    ["ArrowUp", [0, -1]],
    ["ArrowDown", [0, 1]],
    ["ArrowLeft", [-1, 0]],
    ["ArrowRight", [1, 0]]
  ]);
  function shuffle(items) {
    const ordered = [...items];
    for (let index = ordered.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1));
      [ordered[index], ordered[swap]] = [ordered[swap], ordered[index]];
    }
    return ordered;
  }
  function createAnimalDelivery({ map, sprite, homes, rider, progress, status, main, select, sound, metrics, ranking }) {
    let frame2, passengers = [], location2 = center, delivered = 0, visits = 0, phase = "idle";
    let records = [];
    const clearRanking = ranking.querySelector("#mini-ranking-reset");
    const rankingFeedback = ranking.querySelector("#mini-ranking-feedback");
    const token = document.createElement("span");
    token.className = "animal-token";
    token.hidden = true;
    let audio, muted = false;
    const Audio = window.AudioContext || window.webkitAudioContext;
    sound.hidden = !Audio;
    const buttons = stations.map(({ name, x, y }, id) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "animal-station";
      button.dataset.label = angles.has(id) ? y < 49 ? "above" : "below" : "side";
      button.dataset.station = id;
      button.style.setProperty("--station-x", x + "%");
      button.style.setProperty("--station-y", y + "%");
      const symbols = document.createElement("span");
      symbols.className = "station-symbols";
      const home = document.createElement("span");
      home.className = "station-home";
      home.setAttribute("aria-hidden", "true");
      const waiting = document.createElement("span");
      waiting.className = "station-waiting";
      waiting.setAttribute("aria-hidden", "true");
      const label = document.createElement("small");
      label.textContent = name;
      symbols.append(home, waiting);
      button.append(symbols, label);
      button.onclick = () => move(id);
      homes.append(button);
      return { button, home, waiting };
    });
    function drawMap() {
      const ctx = map.getContext("2d");
      const x = (value) => value * map.width / 100;
      const y = (value) => value * map.height / 100;
      ctx.clearRect(0, 0, map.width, map.height);
      ctx.lineCap = "round";
      function drawTracks(edges, color) {
        ctx.beginPath();
        for (const [from, to] of edges) {
          const a = stations[from], b = stations[to];
          ctx.moveTo(x(a.x), y(a.y));
          ctx.lineTo(x(b.x), y(b.y));
        }
        ctx.lineWidth = 14;
        ctx.strokeStyle = "#536052";
        ctx.stroke();
        ctx.lineWidth = 7;
        ctx.strokeStyle = color;
        ctx.stroke();
      }
      ctx.beginPath();
      for (let angle = 0; angle < 2 * Math.PI; angle += 0.105) {
        const dx = Math.cos(angle), dy = Math.sin(angle);
        ctx.moveTo(x(50 + dx * (radius - 2)), y(50 + dy * (radius - 2)));
        ctx.lineTo(x(50 + dx * (radius + 2)), y(50 + dy * (radius + 2)));
      }
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#947b58";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x(50), y(50), x(radius), 0, Math.PI * 2);
      ctx.lineWidth = 14;
      ctx.strokeStyle = "#536052";
      ctx.stroke();
      ctx.lineWidth = 7;
      ctx.strokeStyle = "#e8bb6f";
      ctx.stroke();
      drawTracks(crossTracks, "#a3d2c3");
    }
    function place(x, y, returning = false) {
      sprite.style.setProperty("--route-x", x + "%");
      sprite.style.setProperty("--route-y", y + "%");
      sprite.classList.toggle("returning", returning);
    }
    function adjacent(id) {
      return tracks.some(([from, to]) => from === location2 && to === id || to === location2 && from === id);
    }
    function updateMap() {
      for (const [id, { button, home, waiting }] of buttons.entries()) {
        const animal = animals.find((item) => item.home === id);
        const arrived = passengers.some((item) => item.home === id && item.state === "home");
        const pickup = passengers.find((item) => item.pickup === id && item.state === "waiting");
        home.hidden = !animal;
        home.textContent = animal?.picture || "";
        home.classList.toggle("arrived", arrived);
        waiting.hidden = !pickup;
        waiting.textContent = pickup?.picture || "";
        const label = [stations[id].name];
        if (animal) label.push(animal.name + "\u306E\u304A\u3046\u3061");
        if (pickup) label.push(pickup.name + "\u304C\u5F85\u3063\u3066\u3044\u307E\u3059");
        if (id === location2) label.push("\u73FE\u5728\u5730");
        button.setAttribute("aria-label", label.join("\u3001"));
        if (id === location2) button.setAttribute("aria-current", "location");
        else button.removeAttribute("aria-current");
        button.classList.toggle("has-symbol", Boolean(animal || pickup));
        button.disabled = phase !== "choosing" || !adjacent(id);
      }
    }
    function silence() {
      if (audio?.state === "running") audio.suspend().catch(() => {
      });
    }
    sound.onclick = () => {
      muted = !muted;
      sound.setAttribute("aria-pressed", String(!muted));
      sound.textContent = muted ? "\u97F3 \u30AA\u30D5" : "\u97F3 \u30AA\u30F3";
      if (muted) silence();
    };
    function railSound(duration) {
      if (!Audio || muted) return;
      try {
        audio ??= new Audio();
        if (audio.state === "suspended") audio.resume().catch(() => {
        });
        const now = audio.currentTime;
        for (let beat = 0.02; beat < duration; beat += 0.31) {
          for (const [delay, frequency] of [[0, 112], [0.085, 84]]) {
            const start2 = now + beat + delay;
            const oscillator = audio.createOscillator();
            const volume = audio.createGain();
            oscillator.type = "triangle";
            oscillator.frequency.setValueAtTime(frequency, start2);
            oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.69, start2 + 0.065);
            volume.gain.setValueAtTime(1e-3, start2);
            volume.gain.exponentialRampToValueAtTime(0.12, start2 + 9e-3);
            volume.gain.exponentialRampToValueAtTime(1e-3, start2 + 0.075);
            oscillator.connect(volume).connect(audio.destination);
            oscillator.start(start2);
            oscillator.stop(start2 + 0.08);
          }
        }
      } catch {
      }
    }
    function stop() {
      cancelAnimationFrame(frame2);
      phase = "idle";
      sprite.classList.remove("rolling");
      token.hidden = true;
      updateMap();
    }
    function readRecords() {
      try {
        const saved = JSON.parse(localStorage.getItem(rankingKey) ?? "null");
        if (Array.isArray(saved)) return saved.filter((n) => Number.isSafeInteger(n) && n > 0).sort((a, b) => a - b).slice(0, 5);
      } catch {
      }
      return records;
    }
    function showRanking() {
      const list = ranking.querySelector("ol");
      list.replaceChildren(...records.map((n) => {
        const row = document.createElement("li");
        row.textContent = n + "\u56DE";
        return row;
      }));
      ranking.querySelector("p").hidden = records.length > 0;
      clearRanking.disabled = records.length === 0;
    }
    clearRanking.onclick = () => {
      if (!window.confirm("\u99C5\u306E\u56DE\u6570 \u30D9\u30B9\u30C85\u3092\u6D88\u3057\u307E\u3059\u304B\uFF1F")) return;
      try {
        localStorage.removeItem(rankingKey);
      } catch {
        rankingFeedback.textContent = "\u304D\u308D\u304F\u3092 \u3051\u305B\u307E\u305B\u3093\u3067\u3057\u305F\u3002";
        return;
      }
      records = [];
      showRanking();
      rankingFeedback.textContent = "\u304D\u308D\u304F\u3092 \u3051\u3057\u305F\u3088\u3002";
    };
    function updateCount() {
      metrics.textContent = "\u99C5\u306B \u3064\u3044\u305F\u56DE\u6570\u3000" + visits + "\u56DE";
    }
    function reset(available) {
      passengers = [];
      delivered = visits = 0;
      location2 = center;
      stop();
      progress.max = goal;
      progress.value = 0;
      rider.hidden = true;
      homes.hidden = !available;
      ranking.hidden = !available;
      ranking.open = false;
      rankingFeedback.textContent = "";
      if (available) {
        records = readRecords();
        showRanking();
        updateCount();
        sprite.append(token);
        drawMap();
        const point = stations[location2];
        place(point.x, point.y);
      }
    }
    function showStation(message) {
      const onboard = passengers.filter((animal) => animal.state === "aboard");
      const pictures = onboard.map((animal) => animal.picture).join("");
      token.textContent = pictures;
      token.hidden = !pictures;
      rider.hidden = false;
      rider.firstElementChild.textContent = pictures || "\u{1F689}";
      rider.lastElementChild.textContent = onboard.length ? onboard.map((animal) => animal.name).join("\u3068") + "\u304C \u306E\u3063\u3066\u3044\u308B\u3088" : "\u3069\u3046\u3076\u3064\u3092 \u3080\u304B\u3048\u306B\u3044\u3053\u3046";
      main.hidden = true;
      status.textContent = message || stations[location2].name + "\u3002\u3064\u304E\u306E\u99C5\u3092 \u30BF\u30C3\u30D7\u3057\u3088\u3046\u3002";
      updateMap();
    }
    function arrive() {
      visits++;
      updateCount();
      const messages = [];
      const drop = passengers.find((animal) => animal.home === location2 && animal.state === "aboard");
      if (drop) {
        drop.state = "home";
        progress.value = ++delivered;
        messages.push(drop.name + "\u304C \u304A\u3046\u3061\u306B \u3064\u3044\u305F\u3088\uFF01");
      }
      const pickup = passengers.find((animal) => animal.pickup === location2 && animal.state === "waiting");
      if (pickup && passengers.filter((animal) => animal.state === "aboard").length < maxOnboard) {
        pickup.state = "aboard";
        token.classList.remove("boarding");
        void token.offsetWidth;
        token.classList.add("boarding");
        messages.push(pickup.name + "\u304C \u306E\u3063\u305F\u3088\uFF01");
      } else if (pickup) messages.push("\u3067\u3093\u3057\u3083\u306F \u307E\u3093\u3044\u3093\u3002\u304A\u3046\u3061\u99C5\u3067 \u304A\u308D\u305D\u3046\uFF01");
      if (delivered === goal) {
        stop();
        select.disabled = false;
        rider.hidden = true;
        main.hidden = false;
        main.textContent = "\u3082\u3046\u3044\u3061\u3069";
        records = [...readRecords(), visits].sort((a, b) => a - b).slice(0, 5);
        try {
          localStorage.setItem(rankingKey, JSON.stringify(records));
        } catch {
        }
        showRanking();
        ranking.open = true;
        status.textContent = "\u30AF\u30EA\u30A2\uFF01 " + visits + "\u56DE\u3067 3\u3073\u304D\u3068\u3082 \u304A\u3046\u3061\u306B \u3064\u3044\u305F\u3088\uFF01";
      } else showStation(messages.join(" "));
    }
    function move(to) {
      if (phase !== "choosing" || !adjacent(to)) return;
      const from = stations[location2], target = stations[to];
      const onLoop = angles.has(location2) && angles.has(to);
      const startAngle = angles.get(location2);
      const angleChange = onLoop ? (angles.get(to) - startAngle + 3 * Math.PI) % (2 * Math.PI) - Math.PI : 0;
      phase = "moving";
      main.hidden = true;
      status.textContent = target.name + "\u3078 \u3057\u3085\u3063\u3071\u3064\uFF01";
      sprite.classList.add("rolling");
      updateMap();
      const began = performance.now();
      const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 870;
      railSound((duration || 400) / 1e3);
      function step2(now) {
        const amount = duration ? Math.min(1, Math.max(0, (now - began) / duration)) : 1;
        const point = onLoop ? onRing(startAngle + angleChange * amount) : {
          x: from.x + (target.x - from.x) * amount,
          y: from.y + (target.y - from.y) * amount
        };
        const leftward = onLoop ? Math.sin(startAngle + angleChange * amount) * angleChange > 0 : target.x < from.x;
        place(point.x, point.y, leftward);
        if (amount < 1) frame2 = requestAnimationFrame(step2);
        else {
          location2 = to;
          sprite.classList.remove("rolling");
          phase = "choosing";
          arrive();
        }
      }
      frame2 = requestAnimationFrame(step2);
    }
    function start() {
      if (phase !== "idle") return;
      reset(true);
      const available = shuffle(ring.filter((id) => id < 9));
      passengers = shuffle(animals).slice(0, goal).map((animal) => {
        const index = available.findIndex((id) => id !== animal.home);
        const [pickup] = available.splice(index, 1);
        return { ...animal, pickup, state: "waiting" };
      });
      select.disabled = true;
      phase = "choosing";
      showStation("\u3069\u3046\u3076\u3064\u304C \u307E\u3064\u99C5\u3078 \u3057\u3085\u3063\u3071\u3064\uFF01");
      buttons.find(({ button }) => !button.disabled)?.button.focus({ preventScroll: true });
    }
    document.addEventListener("keydown", (event) => {
      const vector = arrowDirections.get(event.key);
      if (!vector || phase !== "choosing" || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.closest?.("input, select, textarea, [contenteditable]")) return;
      event.preventDefault();
      if (event.repeat) return;
      const origin = stations[location2];
      let best = -1, alignment = 0.2;
      for (const [id, station] of stations.entries()) {
        if (!adjacent(id)) continue;
        const dx = station.x - origin.x, dy = station.y - origin.y;
        const score = (dx * vector[0] + dy * vector[1]) / Math.hypot(dx, dy);
        if (score <= alignment) continue;
        best = id;
        alignment = score;
      }
      if (best >= 0) move(best);
    });
    return { start, reset, stop };
  }

  // dist/stop-scene.mjs
  var sceneWidth = 600;
  var sceneHeight = 228;
  var railY = 140;
  var startX = 14;
  var travel = 561;
  var trainWidth = 352;
  function measureConsist(train) {
    const { width: width2, height: height2 } = train;
    const pixels = train.getContext("2d").getImageData(0, 0, width2, height2).data;
    let left = width2, right = 0, bottom = 0;
    for (let y = 0; y < height2; y++) {
      for (let x = 0; x < width2; x++) {
        if (pixels[(y * width2 + x) * 4 + 3] < 190) continue;
        left = Math.min(left, x);
        right = Math.max(right, x);
        bottom = Math.max(bottom, y);
      }
    }
    const scale = trainWidth / width2;
    return {
      train,
      scale,
      front: right * scale,
      length: (right - left) * scale,
      wheelY: bottom * scale
    };
  }
  function person(ctx, x, y) {
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = "#253f35";
    ctx.fillStyle = "#ffdcaf";
    ctx.beginPath();
    ctx.arc(x, y - 14, 3.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y - 10);
    ctx.lineTo(x, y - 4);
    ctx.lineTo(x - 4, y + 2);
    ctx.moveTo(x, y - 4);
    ctx.lineTo(x + 4, y + 2);
    ctx.moveTo(x - 4, y - 7);
    ctx.lineTo(x + 4, y - 9);
    ctx.stroke();
  }
  function paintStopScene(ctx, consist, position, line, people = 0, walk = 0) {
    const stopX = startX + travel * line;
    const nose = startX + travel * position;
    const platformLeft = stopX - consist.length;
    ctx.fillStyle = "#d3eae1";
    ctx.fillRect(0, 0, sceneWidth, sceneHeight);
    ctx.fillStyle = "#e7efda";
    ctx.fillRect(0, 96, sceneWidth, sceneHeight - 96);
    ctx.fillStyle = "#c1af90";
    ctx.fillRect(0, railY - 3, sceneWidth, 20);
    ctx.fillStyle = "#8d775e";
    for (let x = 3; x < sceneWidth; x += 21) ctx.fillRect(x, railY - 3, 7, 20);
    ctx.fillStyle = "#4d5d56";
    ctx.fillRect(0, railY, sceneWidth, 3);
    ctx.fillRect(0, railY + 11, sceneWidth, 3);
    const platformY = railY + 19;
    ctx.fillStyle = "#d1cabb";
    ctx.fillRect(platformLeft, platformY, consist.length, 31);
    ctx.fillStyle = "#acaa97";
    ctx.fillRect(platformLeft, platformY + 28, consist.length, 3);
    ctx.fillStyle = "#e7b951";
    ctx.fillRect(platformLeft, platformY, consist.length, 6);
    ctx.fillStyle = "#788b79";
    for (const offset of [0.18, 0.54, 0.88]) {
      ctx.fillRect(platformLeft + offset * consist.length, 169, 4, 23);
    }
    ctx.drawImage(
      consist.train,
      nose - consist.front,
      railY - consist.wheelY,
      trainWidth,
      consist.train.height * consist.scale
    );
    ctx.fillStyle = "#b66521";
    ctx.fillRect(stopX - 1, 80, 3, railY - 80 + 3);
    ctx.beginPath();
    ctx.moveTo(stopX - 7, 78);
    ctx.lineTo(stopX + 7, 78);
    ctx.lineTo(stopX, 88);
    ctx.fill();
    for (let i = 0; i < people; i++) {
      const progress = Math.max(0, Math.min(1, (walk - i * 55) / 530));
      if (!progress) continue;
      const door = nose - consist.length * (0.18 + i % 3 * 0.3);
      const lane = Math.floor(i / 3);
      const x = door + (lane - 1.5) * 10 * progress;
      person(ctx, x, railY - 11 + (33 + lane * 5) * progress);
    }
  }

  // dist/minigames.mjs
  var games = {
    stop: {
      title: "\u3074\u3063\u305F\u308A\u505C\u8ECA",
      instructions: "\u30D6\u30EC\u30FC\u30AD\u3092\u304B\u3051\u3066\u8ECA\u4E21\u306E\u5148\u982D\u3092\u505C\u6B62\u7DDA\u306B\u5408\u308F\u305B\u3088\u3046\u30023\u4E21\u7DE8\u6210\u30673\u56DE\u6311\u6226\u3002\u4F55\u4EBA\u964D\u308A\u3089\u308C\u308B\u304B\u306A\uFF1F",
      progress: "\u964D\u308A\u3089\u308C\u305F\u4EBA\u6570"
    },
    shuttle: {
      title: "\u304A\u5C4A\u3051\u904B\u884C",
      instructions: "\u99C5\u3092 \u30BF\u30C3\u30D7\u3002\u30D1\u30BD\u30B3\u30F3\u306F \u77E2\u5370\u30AD\u30FC\u3067\u3082 \u3046\u3054\u3051\u308B\u3088\uFF01",
      progress: "\u3068\u3069\u3051\u305F \u3069\u3046\u3076\u3064"
    }
  };
  var stopLines = [0.76, 0.67, 0.82];
  var passengersPerTrain = 10;
  var brakingRate = 1.1;
  var stopRankingKey = "qr-tetsudo.stop-passengers.v1";
  var maxPassengers = stopLines.length * passengersPerTrain;
  function isMinigame(value) {
    return Object.hasOwn(games, value);
  }
  function createMinigames(getTrains, trainArt2, trainConsistArt2) {
    const el = (id) => document.getElementById("mini-" + id);
    const select = el("train");
    const stage = el("stage");
    const sprite = el("sprite");
    const status = el("status");
    const progress = el("progress");
    const main = el("main");
    const metrics = el("metrics");
    const ranking = el("stop-ranking");
    const rankingList = ranking.querySelector("ol");
    const resetRanking = el("stop-ranking-reset");
    const rankingFeedback = ranking.querySelector("[role=status]");
    const map = el("map");
    const stopCanvas = el("stop-scene");
    const stopContext = stopCanvas.getContext("2d");
    const delivery = createAnimalDelivery({ map, sprite, status, progress, main, select, homes: el("homes"), rider: el("rider"), sound: el("sound"), metrics, ranking: el("ranking") });
    let mode, chosenId, animation, run, consist, passengersFrame;
    let active = false;
    let stopScene;
    let last = 0;
    let position = 0;
    let round2 = 0, unloaded = 0, speed = 0, braking = false;
    function readStopRecords() {
      try {
        const stored = JSON.parse(localStorage.getItem(stopRankingKey));
        if (Array.isArray(stored)) {
          return stored.filter((score) => Number.isInteger(score) && score >= 0 && score <= maxPassengers).sort((a, b) => b - a).slice(0, 5);
        }
      } catch {
      }
      return [];
    }
    function showStopRanking(records) {
      rankingList.replaceChildren(...records.map((score) => {
        const row = document.createElement("li");
        row.textContent = score + " / " + maxPassengers + " \u4EBA";
        return row;
      }));
      resetRanking.disabled = records.length === 0;
    }
    resetRanking.onclick = () => {
      if (!window.confirm("\u3074\u3063\u305F\u308A\u505C\u8ECA\u306E\u30E9\u30F3\u30AD\u30F3\u30B0\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3059\u304B\uFF1F")) return;
      try {
        localStorage.removeItem(stopRankingKey);
      } catch {
        rankingFeedback.textContent = "\u304D\u308D\u304F\u3092 \u3051\u305B\u307E\u305B\u3093\u3067\u3057\u305F\u3002";
        return;
      }
      showStopRanking([]);
      rankingFeedback.textContent = "\u304D\u308D\u304F\u3092 \u3051\u3057\u305F\u3088\u3002";
    };
    function stop() {
      cancelAnimationFrame(animation);
      cancelAnimationFrame(passengersFrame);
      active = false;
      select.disabled = false;
      main.disabled = false;
      delivery.stop();
    }
    function paintStop(line = stopLines[Math.min(round2, stopLines.length - 1)], count = 0, walk = 0) {
      stopScene = [line, count, walk];
      if (consist) paintStopScene(stopContext, consist, position, ...stopScene);
    }
    function reset() {
      stop();
      run = getTrains().find((train) => train.id === select.value);
      round2 = unloaded = speed = position = 0;
      braking = false;
      const shuttle = mode === "shuttle";
      map.hidden = !shuttle || !run;
      stopCanvas.hidden = shuttle || !run;
      sprite.hidden = !shuttle || !run;
      if (!shuttle) paintStop();
      delivery.reset(shuttle && Boolean(run));
      ranking.hidden = shuttle;
      rankingFeedback.textContent = "";
      if (!shuttle) {
        showStopRanking(readStopRecords());
        progress.max = maxPassengers;
        progress.value = 0;
        showSpeed();
      }
      main.hidden = !run;
      el("find").hidden = Boolean(run);
      for (const name of ["picker", "stage", "progress-label"]) el(name).hidden = !run;
      metrics.hidden = !run;
      el("sound").hidden = !shuttle || !run || !(window.AudioContext || window.webkitAudioContext);
      status.textContent = run ? "\u30B9\u30BF\u30FC\u30C8\u3092\u62BC\u3057\u3066\u51FA\u767A\uFF01" : "QR\u3067\u8ECA\u4E21\u30921\u4E21\u898B\u3064\u3051\u308B\u3068\u904A\u3079\u307E\u3059\u3002";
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
    function selectTrain(keepRounds = false) {
      chosenId = select.value;
      consist = mode === "stop" && chosenId ? measureConsist(trainConsistArt2(chosenId)) : null;
      sprite.replaceChildren(...mode === "shuttle" && chosenId ? [trainArt2(chosenId)] : []);
      if (keepRounds && mode === "stop" && round2 > 0 && round2 < stopLines.length) {
        run = getTrains().find((train) => train.id === chosenId);
        position = 0;
        cancelAnimationFrame(passengersFrame);
        paintStop();
        showSpeed();
      } else reset();
      if (mode === "stop" && run) {
        const selected = run;
        const placeholder = consist;
        racePortrait(selected).then((portrait) => {
          if (mode !== "stop" || consist !== placeholder) return;
          consist = measureConsist(trainConsistArt2(selected.id, portrait));
          paintStop(...stopScene);
        }).catch(() => {
        });
      }
    }
    select.onchange = () => selectTrain(true);
    function disembark(line, count) {
      const duration = 540 + count * 55;
      if (!count || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        paintStop(line, count, duration);
        return;
      }
      const began = performance.now();
      function step2(now) {
        const elapsed = now - began;
        paintStop(line, count, elapsed);
        if (elapsed < duration) passengersFrame = requestAnimationFrame(step2);
      }
      passengersFrame = requestAnimationFrame(step2);
    }
    function showSpeed() {
      const displayedRound = active ? round2 + 1 : Math.max(1, round2);
      const text = "\u901F\u3055 " + Math.round(speed * 115) + " km/h\u3000\u30FB\u3000" + displayedRound + " / " + stopLines.length + " \u56DE\u76EE";
      if (metrics.textContent !== text) metrics.textContent = text;
    }
    function finishStop() {
      stop();
      const gap = position - stopLines[round2];
      const distance = Math.abs(gap);
      const missed = Math.min(passengersPerTrain, Math.ceil(Math.max(0, distance - 0.012) / 0.021));
      const count = passengersPerTrain - missed;
      unloaded += count;
      disembark(stopLines[round2], count);
      round2++;
      speed = 0;
      progress.value = unloaded;
      showSpeed();
      const reason = missed === 0 ? "\u3074\u3063\u305F\u308A\uFF01" : gap > 0 ? "\u505C\u6B62\u7DDA\u3092\u901A\u308A\u3059\u304E\u305F\u3088\u3002" : "\u505C\u6B62\u7DDA\u306B\u5C4A\u304B\u306A\u304B\u3063\u305F\u3088\u3002";
      const finished = round2 === stopLines.length;
      if (finished) {
        const records = [...readStopRecords(), unloaded].sort((a, b) => b - a).slice(0, 5);
        rankingFeedback.textContent = "";
        try {
          localStorage.setItem(stopRankingKey, JSON.stringify(records));
        } catch {
          rankingFeedback.textContent = "\u304D\u308D\u304F\u3092 \u307B\u305E\u3093\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002";
        }
        showStopRanking(records);
        ranking.open = true;
      }
      const total = finished ? " \u5408\u8A08 " + unloaded + " / " + maxPassengers + " \u4EBA\u3002" : "";
      status.textContent = reason + " " + count + " / 10 \u4EBA\u304C\u964D\u308A\u3089\u308C\u305F\u3088\u3002" + total;
      main.hidden = false;
      main.textContent = finished ? "\u3082\u3046\u4E00\u5EA6" : "\u6B21\u306E\u8ECA\u4E21\u3078";
    }
    function tickStop(dt) {
      const cruise = 0.28 + run.v * 0.011;
      const acceleration = 0.36 + run.a * 0.045;
      const change = braking ? -brakingRate : acceleration;
      const nextSpeed = Math.min(cruise, Math.max(0, speed + change * dt));
      const movingTime = braking ? Math.min(dt, speed / brakingRate) : dt;
      position += (speed + nextSpeed) * movingTime / 2;
      speed = nextSpeed;
      paintStop();
      showSpeed();
      if (braking && speed === 0 || position >= 1.12) finishStop();
    }
    function tick(now) {
      if (!active) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
      last = now;
      tickStop(dt);
      if (active) animation = requestAnimationFrame(tick);
    }
    main.onclick = () => {
      if (!run) return;
      if (mode === "shuttle") {
        delivery.start();
        return;
      }
      if (active) {
        if (!braking) {
          braking = true;
          main.disabled = true;
          main.textContent = "\u30D6\u30EC\u30FC\u30AD\u4E2D";
          status.textContent = "\u505C\u6B62\u7DDA\u306E\u3069\u3053\u3067\u6B62\u307E\u308B\u304B\u306A\uFF1F";
        }
        return;
      }
      if (round2 === stopLines.length) reset();
      active = true;
      select.disabled = true;
      cancelAnimationFrame(passengersFrame);
      position = 0;
      speed = 0.2;
      braking = false;
      paintStop();
      showSpeed();
      main.textContent = "\u30D6\u30EC\u30FC\u30AD";
      status.textContent = round2 + 1 + " / 3 \u56DE\u76EE\u3002\u5148\u982D\u3092\u505C\u6B62\u7DDA\u306B\u5408\u308F\u305B\u3088\u3046\uFF01";
      last = performance.now();
      animation = requestAnimationFrame(tick);
    };
    return { show, stop, syncTrains };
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
    const hash = location.hash.slice(1);
    const target = { cargo: "stop", balance: "shuttle" }[hash] ?? hash;
    const next = ["collection", "race"].includes(target) || isMinigame(target) ? target : "scan";
    const isMini = isMinigame(next);
    const page = isMini ? "minigame" : next;
    if (screen !== next && screen === "scan") {
      stopCamera();
      imageRequest++;
      scanMessage("");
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
    const discovery = $("discovery");
    discovery.dataset.effect = [58, 82].includes(train.number) ? "yellow" : train.profile === "highSpeed" ? "bullet" : train.profile;
    $("reveal-art").replaceChildren(collectionArt(train));
    if (!discovery.open) discovery.showModal();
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
  var decode = createQrDecoder(make("canvas"), (...args) => window.jsQR(...args));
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
        const { videoWidth: width2, videoHeight: height2 } = video;
        if (video.readyState >= 2 && width2 && height2 && time >= nextScan) {
          const started = performance.now();
          try {
            const passes = cameraPasses(width2, height2, video.getBoundingClientRect(), $("scan-guide").getBoundingClientRect());
            const { region, maxSize, inversion, enhance } = passes[pass % passes.length];
            const qr = decode(video, region, maxSize, inversion, enhance);
            if (qr?.data) {
              discover(qr.data);
              return;
            }
            pass++;
            nextScan = performance.now() + Math.max(65, performance.now() - started);
            if (time - began > 3500 && $("scan-status").hidden) {
              scanMessage("QR\u5168\u4F53\u3068\u767D\u3044\u3075\u3061\u3092\u67A0\u306B\u5165\u308C\u3001\u5C11\u3057\u96E2\u3057\u3066\u30D4\u30F3\u30C8\u3092\u5408\u308F\u305B\u3066\u307F\u3088\u3046\u3002");
            }
          } catch {
            stopCamera();
            scanMessage("\u30AB\u30E1\u30E9\u6620\u50CF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002QR\u753B\u50CF\u3067\u3082\u8A66\u305B\u307E\u3059\u3002");
            return;
          }
        }
        frame = requestAnimationFrame(scan);
      };
      const acquired = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 }, frameRate: { ideal: 30 } }, audio: false });
      if (request !== cameraRequest) {
        acquired.getTracks().forEach((track2) => track2.stop());
        return;
      }
      stream = acquired;
      const track = stream.getVideoTracks()[0];
      if (track?.getCapabilities?.().focusMode?.includes("continuous")) {
        track.applyConstraints({ advanced: [{ focusMode: "continuous" }] }).catch(() => {
        });
      }
      $("video").srcObject = stream;
      $("viewfinder").hidden = false;
      $("scan").classList.add("camera-active");
      $("scan-heading").textContent = "\u67A0\u306BQR\u3092\u5408\u308F\u305B\u3088\u3046";
      window.scrollTo(0, 0);
      await $("video").play();
      if (request !== cameraRequest) return;
      renderCameraButton("\u30AB\u30E1\u30E9\u3092\u505C\u6B62");
      let nextScan = 0;
      let pass = 0;
      const began = performance.now();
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
      scanMessage("QR\u753B\u50CF\u3092\u8AAD\u307F\u53D6\u308A\u4E2D\u2026");
      for (const { region, maxSize, enhance } of imagePasses(img.naturalWidth, img.naturalHeight)) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        if (request !== imageRequest) return;
        const qr = decode(img, region, maxSize, void 0, enhance);
        if (qr?.data) {
          discover(qr.data);
          return;
        }
      }
      scanMessage("QR\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u767D\u3044\u3075\u3061\u307E\u3067\u5199\u3063\u305F\u3001\u30D4\u30F3\u30C8\u306E\u5408\u3046\u753B\u50CF\u3067\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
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
  var racePositions = [];
  var raceSceneryTime = 0;
  var stopSignal = () => {
  };
  function stopRace() {
    cancelAnimationFrame(raceFrame);
    stopSignal();
    stopSignal = () => {
    };
    $("courses").disabled = false;
    $("start").disabled = lineup.size < 2;
    $("start").hidden = lineup.size < 2;
    $("edit-lineup").hidden = lineup.size >= 2;
  }
  var selectedTerrain = () => document.querySelector("[name=terrain]:checked").value;
  function paintRace(terrain, positions, seconds = raceSceneryTime) {
    racePositions = positions;
    raceSceneryTime = seconds;
    const canvas = $("race-course");
    drawRaceCourse(canvas.getContext("2d"), terrain, lanes, positions, seconds);
  }
  function renderRace() {
    stopRace();
    $("lanes").replaceChildren();
    $("results").hidden = true;
    $("race-lights").dataset.phase = "0";
    $("start-label").textContent = "\u30B9\u30BF\u30FC\u30C8";
    $("race-status").textContent = lineup.size < 2 ? "\u56F3\u9451\u30672\u301C4\u8ECA\u4E21\u3092\u9078\u3076\u3068\u51FA\u8D70\u3067\u304D\u307E\u3059\u3002" : "\u30B9\u30BF\u30FC\u30C8\u3092\u62BC\u3057\u3066\u51FA\u767A\uFF01";
    const terrain = selectedTerrain();
    lanes = [...lineup].map((id, index) => {
      const train = byId.get(id);
      const lane = { train, sprite: trainArt(id) };
      const label = make("div");
      label.className = "race-entry";
      label.style.setProperty("--lane-color", laneColors[index]);
      const badge = make("span", String(index + 1));
      badge.className = "race-number";
      label.append(badge, collectionArt(train, true), make("strong", train.name), make("small", specialty(train)));
      $("lanes").append(label);
      racePortrait(train).then((illustration) => {
        lane.illustration = illustration;
        if (screen === "race" && lanes.includes(lane)) paintRace(selectedTerrain(), racePositions);
      }).catch(() => {
      });
      return lane;
    });
    $("race-course").setAttribute("aria-label", terrain === "town" ? "\u753A\u30B3\u30FC\u30B9\u3002\u9577\u3044\u76F4\u7DDA\u3001\u7ACB\u4F53\u4EA4\u5DEE\u3001\u5927\u304D\u306A\u9AD8\u901F\u30AB\u30FC\u30D6\u3092\u901A\u3063\u3066\u4E00\u5468" : "\u5C71\u30B3\u30FC\u30B9\u3002\u5C71\u3092\u767B\u308A\u3001\u30C8\u30F3\u30CD\u30EB\u3092\u629C\u3051\u3066\u3001\u7530\u3093\u307C\u306E\u305D\u3070\u306E\u30AB\u30FC\u30D6\u3092\u901A\u3063\u3066\u4E00\u5468");
    paintRace(terrain, [], 0);
  }
  $("courses").onchange = renderRace;
  $("start").onclick = () => {
    if (lanes.length < 2 || $("start").disabled) return;
    const terrain = selectedTerrain();
    const runs = lanes.map(({ train }) => simulateRace(train, terrain));
    const order = runs.map(({ time }, i) => ({ train: lanes[i].train, time, number: i + 1 })).sort((a, b) => a.time - b.time);
    const duration = order.at(-1).time;
    $("start").disabled = true;
    $("start-label").textContent = "\u30EC\u30FC\u30B9\u4E2D";
    $("courses").disabled = true;
    $("results").hidden = true;
    $("race-status").textContent = "\u3088\u30FC\u3044\u2026 3";
    $("race-status").scrollIntoView({ block: "nearest" });
    $("race-lights").dataset.phase = "1";
    paintRace(terrain, [], 0);
    const start = performance.now();
    if ($("race-audio").checked) stopSignal = startRaceSound();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const playback = Math.max(1, duration / 9);
    function tick(now) {
      const elapsed = (now - start) / 1e3;
      if (elapsed < 3) {
        const message = "\u3088\u30FC\u3044\u2026 " + Math.ceil(3 - elapsed);
        $("race-lights").dataset.phase = String(1 + Math.floor(elapsed));
        if ($("race-status").textContent !== message) $("race-status").textContent = message;
      } else {
        const time = (elapsed - 3) * playback;
        $("race-lights").dataset.phase = elapsed < 4 ? "go" : "0";
        if (!reduced || time >= duration) paintRace(terrain, runs.map((run) => run.positionAt(time)), elapsed);
        if (time >= duration) {
          $("race-status").textContent = "\u30B4\u30FC\u30EB\uFF01";
          $("results").replaceChildren(...order.map(({ train, time: time2, number }, index) => {
            const row = make("li");
            row.append(make("strong", index + 1 + "\u4F4D\u3000" + number + "\u53F7 " + train.name), make("span", time2.toFixed(2) + " \u79D2"));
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
  var minigames = createMinigames(() => trains.filter((train) => unlocked.has(train.id)), trainArt, trainConsistArt);
  window.addEventListener("hashchange", route);
  route();
})();
