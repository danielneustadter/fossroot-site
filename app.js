// Animated terminal: replays a real `fossroot status` run (DoD PKI bundle v5.14).
(function () {
  "use strict";

  var cmd = "fossroot status";
  var lines = [
    '<span class="t-dim">Fetching DoD PKI bundle from https://dl.dod.cyber.mil/wp-content/uploads/pki-pke/zip/unclass-certificates_pkcs7_DoD.zip ...</span>',
    'Bundle:    DoD PKI v5.14 (49 certificates)',
    'Zip SHA-256: <span class="t-dim">32595adbe752df5823cedd2c6a4f206c07fcc3c1520fb831015204e9fbb75711</span>',
    'Manifest:  <span class="t-green">SIGNED</span> — DoD PKE credential, chain verified to <span class="t-green">pinned DoD root</span>',
    'Chains:    <span class="t-green">all 49 certificates verify to pinned roots</span> (DoD Root CA 4, DoD Root CA 5, DoD Root CA 3, DoD Root CA 6)',
    '',
    'Effective trust: <span class="t-orange">44/45</span> DoD CAs usable on this machine',
    'Current User : 43/45 installed, <span class="t-orange">2 missing</span> (4 expired in bundle, ignored)',
    'Local Machine: 44/45 installed, <span class="t-orange">1 missing</span> (4 expired in bundle, ignored)',
    '',
    '<span class="t-dim">Certificate                Store Expires    User/Machine</span>',
    'DoD Root CA 4              ROOT  2032-07-25 <span class="t-orange">Missing/Missing</span>',
    'DoD Root CA 5              ROOT  2041-06-14 <span class="t-green">Installed/Installed</span>',
    'DOD SW CA-61               CA    2025-03-31 <span class="t-dim">Expired/Expired</span>',
    'DOD SW CA-76               CA    2029-05-14 <span class="t-orange">Missing</span>/<span class="t-green">Installed</span>',
    'DOD SW CA-77               CA    2029-05-14 <span class="t-green">Installed/Installed</span>',
    'DOD SW CA-85               CA    2031-01-22 <span class="t-green">Installed/Installed</span>  <span class="t-dim">…</span>'
  ];

  var typed = document.getElementById("typed");
  var out = document.getElementById("t-output");
  var cursor = document.getElementById("cursor");
  if (!typed || !out || !cursor) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function finish() {
    typed.textContent = cmd;
    out.innerHTML = "\n" + lines.join("\n");
    cursor.remove();
  }

  if (reduced) { finish(); return; }

  var started = false;
  function run() {
    if (started) return;
    started = true;
    var i = 0;
    var typeTimer = setInterval(function () {
      typed.textContent = cmd.slice(0, ++i);
      if (i >= cmd.length) {
        clearInterval(typeTimer);
        setTimeout(printLines, 350);
      }
    }, 55);
  }

  function printLines() {
    var n = 0;
    out.innerHTML = "\n";
    var lineTimer = setInterval(function () {
      out.innerHTML += lines[n] + "\n";
      // network fetch gets a beat; the rest streams quickly
      if (++n >= lines.length) {
        clearInterval(lineTimer);
        cursor.remove();
      }
    }, 110);
  }

  var terminal = document.getElementById("terminal");
  if ("IntersectionObserver" in window && terminal) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(); io.disconnect(); }
      });
    }, { threshold: 0.3 });
    io.observe(terminal);
    // fallback: environments where the observer never fires (hidden webviews)
    setTimeout(run, 2500);
  } else {
    run();
  }
})();
