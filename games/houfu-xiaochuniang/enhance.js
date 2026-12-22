(function () {
  "use strict";
  var daily = [
    ["葱烧豆腐", "豆腐先煎得两面金黄，才配进汤。"],
    ["桂花糖藕", "提前蜜浸，甜味要慢慢进。"],
    ["银耳莲子羹", "摆盘比味道更要紧，救场先稳住场面。"],
    ["清炒时蔬", "火候一过，青气就散了。"],
    ["红烧肉", "糖色炒到琥珀色，下锅别犹豫。"],
    ["鲫鱼豆腐汤", "鱼先煎透，汤才奶白。"],
    ["八宝饭", "层层码好，蒸透再扣盘。"]
  ];
  function showDaily() {
    var card = document.getElementById("dailyCard");
    if (!card) return;
    var now = new Date();
    var seed = now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate();
    var item = daily[seed % daily.length];
    document.getElementById("dailyDish").textContent = item[0];
    document.getElementById("dailyTip").textContent = item[1] + " 明日换一道，回来看看。";
    card.hidden = false;
  }
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    setTimeout(function () { t.hidden = true; }, 2200);
  }
  function shareEnding() {
    var title = (document.getElementById("endingTitle") || {}).textContent || "";
    var text = "我在《侯府小厨娘》走到了「" + title + "」。从烧火丫鬟到侯府灶头，你会怎么选？";
    if (navigator.share) {
      navigator.share({ title: "侯府小厨娘", text: text }).catch(function () {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast("结局文案已复制，去分享给朋友吧");
      }, function () { toast(text); });
    } else {
      toast(text);
    }
  }
  showDaily();
  var btn = document.getElementById("shareEndingBtn");
  if (btn) btn.addEventListener("click", shareEnding);
})();
