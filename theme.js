(function(){
  var KEY = "dr-theme";
  var root = document.documentElement;
  function saved(){ try { return localStorage.getItem(KEY) === "dark" ? "dark" : "light"; } catch(e){ return "light"; } }
  function paint(mode){
    root.setAttribute("data-theme", mode);
    var b = document.getElementById("theme-btn");
    if (b) { b.textContent = mode === "dark" ? "\u2600\uFE0F" : "\uD83C\uDF19"; b.setAttribute("aria-label", mode === "dark" ? "الوضع النهاري" : "الوضع الليلي"); }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", mode === "dark" ? "#0a1a2b" : "#0d6b4f");
  }
  paint(saved());
  function build(){
    if (document.getElementById("theme-btn")) return;
    var b = document.createElement("button");
    b.id = "theme-btn"; b.type = "button"; b.className = "theme-btn";
    b.onclick = function(){
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch(e){}
      paint(next);
    };
    document.body.appendChild(b);
    paint(saved());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
