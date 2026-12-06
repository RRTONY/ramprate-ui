/* Shared helpers for the Cato portal tabs. Loaded by every tab frame. */
(function () {
  var P = null;
  var w = window;
  while (w.parent && w.parent !== w) {
    w = w.parent;
    try {
      if (w.PORTAL) {
        P = w.PORTAL;
        break;
      }
    } catch (e) {
      break;
    }
  }
  var C = (window.C = { P: P, items: [], ready: false });

  C.user = function () {
    return P && P.user ? P.user : null;
  };
  C.headers = function () {
    var h = { "Content-Type": "application/json" };
    if (P && P.password) h["x-portal-password"] = P.password;
    return h;
  };
  C.load = function () {
    return fetch("/api/cato-portal", {
      headers: C.headers(),
      cache: "no-store",
    })
      .then(function (r) {
        return r.json();
      })
      .then(function (d) {
        C.items = d.items || [];
        C.ready = true;
        return C.items;
      })
      .catch(function () {
        C.items = [];
        return C.items;
      });
  };
  C.save = function (o) {
    var u = C.user();
    if (!u) return Promise.reject(new Error("Please sign in first."));
    o.user = u;
    if (P && P.password) o.password = P.password;
    return fetch("/api/cato-portal", {
      method: "POST",
      headers: C.headers(),
      body: JSON.stringify(o),
    }).then(function (r) {
      return r.json().then(function (d) {
        if (!r.ok) throw new Error(d.error || "Could not save.");
        C.items.push(d.item);
        return d.item;
      });
    });
  };
  C.md = function (iso) {
    var d = iso ? new Date(iso) : new Date();
    return d.getMonth() + 1 + "/" + d.getDate();
  };
  C.tag = function (author, at) {
    return "<" + author + " " + C.md(at) + ">";
  };
  C.latest = function (key, kind) {
    var r = null;
    C.items.forEach(function (i) {
      if (i.key === key && i.kind === (kind || "response")) r = i;
    });
    return r;
  };
  C.entries = function (key) {
    var list = C.items.filter(function (i) {
      return i.kind === "entry" && i.key === key;
    });
    var cut = -1;
    list.forEach(function (e, n) {
      if (e.thread === "replace") cut = n;
    });
    return { list: cut >= 0 ? list.slice(cut) : list, replaced: cut >= 0 };
  };
  C.el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  C.stampText = function (it) {
    return it ? it.author + " " + C.md(it.at) : "";
  };

  /* Threaded, editable text box. base = imported starting text (may be ""). */
  C.field = function (parent, key, label, base) {
    var d = C.el("details");
    d.appendChild(C.el("summary", null, label));
    var body = C.el("div", "fbody");
    d.appendChild(body);
    parent.appendChild(d);

    function render() {
      body.textContent = "";
      var e = C.entries(key);
      var box = C.el("div", "txt");
      var any = false;
      e.list
        .slice()
        .reverse()
        .forEach(function (it) {
          any = true;
          box.appendChild(C.el("span", "tg", C.tag(it.author, it.at)));
          box.appendChild(document.createTextNode(" " + it.value + "\n\n"));
        });
      if (!e.replaced && base) {
        any = true;
        box.appendChild(document.createTextNode(base));
      }
      if (!any) box.appendChild(C.el("span", "stamp", "Nothing here yet."));
      body.appendChild(box);
      var acts = C.el("div", "acts");
      var add = C.el("button", null, "Add note");
      var rw = C.el("button", null, "Rewrite all");
      acts.appendChild(add);
      acts.appendChild(rw);
      body.appendChild(acts);
      var ed = C.el("div", "ed hide");
      var ta = C.el("textarea");
      var go = C.el("button", "primary", "Save");
      var cancel = C.el("button", null, "Cancel");
      var msg = C.el("span", "stamp");
      ed.appendChild(ta);
      ed.appendChild(go);
      ed.appendChild(document.createTextNode(" "));
      ed.appendChild(cancel);
      ed.appendChild(msg);
      body.appendChild(ed);
      var mode = "append";
      function open(m) {
        mode = m;
        ed.classList.remove("hide");
        ta.value = "";
        if (m === "replace") {
          var plain = e.list
            .slice()
            .reverse()
            .map(function (it) {
              return it.value;
            });
          if (!e.replaced && base) plain.push(base);
          ta.value = plain.join("\n\n");
        }
        ta.focus();
      }
      add.onclick = function () {
        open("append");
      };
      rw.onclick = function () {
        open("replace");
      };
      cancel.onclick = function () {
        ed.classList.add("hide");
      };
      go.onclick = function () {
        var v = ta.value.trim();
        if (!v) {
          msg.textContent = "Nothing to save.";
          return;
        }
        go.disabled = true;
        msg.textContent = "Saving...";
        C.save({ kind: "entry", key: key, thread: mode, value: v })
          .then(function () {
            render();
          })
          .catch(function (er) {
            go.disabled = false;
            msg.textContent = er.message;
            msg.className = "stamp err";
          });
      };
    }
    render();
    return d;
  };

  /* Dropdown whose latest value is saved and tagged. tones maps value -> tone. */
  C.select = function (parent, key, options, def, tones, onchange) {
    var s = C.el("select");
    options.forEach(function (o) {
      var op = C.el("option", null, o);
      op.value = o;
      s.appendChild(op);
    });
    var st = C.el("span", "stamp");
    function paint() {
      s.setAttribute("data-tone", (tones && tones[s.value]) || "neutral");
    }
    var cur = C.latest(key);
    s.value = cur ? cur.value : def;
    st.textContent = cur ? C.stampText(cur) : "";
    paint();
    s.onchange = function () {
      paint();
      st.className = "stamp";
      st.textContent = "Saving...";
      C.save({ kind: "response", key: key, value: s.value })
        .then(function (it) {
          st.textContent = C.stampText(it);
          if (onchange) onchange(s.value);
        })
        .catch(function (er) {
          st.className = "stamp err";
          st.textContent = er.message;
        });
    };
    parent.appendChild(s);
    parent.appendChild(st);
    return s;
  };

  /* Short comment box that saves on Save and shows the latest value. */
  C.comment = function (parent, key, label) {
    var w2 = C.el("div", "cm");
    w2.appendChild(C.el("label", null, label || "Comment"));
    var ta = C.el("textarea");
    ta.style.minHeight = "56px";
    var cur = C.latest(key);
    if (cur) ta.value = cur.value;
    var go = C.el("button", null, "Save comment");
    var st = C.el("span", "stamp", cur ? C.stampText(cur) : "");
    go.onclick = function () {
      go.disabled = true;
      st.className = "stamp";
      st.textContent = "Saving...";
      C.save({ kind: "response", key: key, value: ta.value })
        .then(function (it) {
          go.disabled = false;
          st.textContent = C.stampText(it);
        })
        .catch(function (er) {
          go.disabled = false;
          st.className = "stamp err";
          st.textContent = er.message;
        });
    };
    w2.appendChild(ta);
    w2.appendChild(go);
    w2.appendChild(st);
    parent.appendChild(w2);
    return w2;
  };

  C.logos = function (both) {
    var d = C.el("div", "logos");
    if (both) {
      var a = C.el("img");
      a.src = "/cato-portal/ramprate-logo.png";
      a.alt = "RampRate";
      d.appendChild(a);
    }
    var b = C.el("img");
    b.src = "/cato-portal/cato-logo.png";
    b.alt = "Cato Digital";
    d.appendChild(b);
    return d;
  };

  /* On phones, tables show as stacked cards. Each cell needs its column
     name so it can be printed above the value. */
  function labelCells() {
    document.querySelectorAll("table").forEach(function (t) {
      var heads = [];
      var first = t.querySelector("tr");
      if (first) {
        first.querySelectorAll("th").forEach(function (h) {
          heads.push(h.textContent);
        });
      }
      if (!heads.length) return;
      t.querySelectorAll("tr").forEach(function (tr) {
        if (tr.querySelector("th")) return;
        Array.prototype.forEach.call(tr.children, function (td, i) {
          if (td.colSpan < 2 && heads[i] && !td.hasAttribute("data-label"))
            td.setAttribute("data-label", heads[i]);
        });
      });
    });
  }
  var pend = 0;
  function sched() {
    clearTimeout(pend);
    pend = setTimeout(labelCells, 50);
  }
  document.addEventListener("DOMContentLoaded", function () {
    sched();
    new MutationObserver(sched).observe(document.body, {
      childList: true,
      subtree: true,
    });
  });
})();
