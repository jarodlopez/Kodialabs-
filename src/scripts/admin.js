const { cfg, DOC, IMGBB_KEY, segs } = window.__ADM;
    const $ = (s, r = document) => r.querySelector(s);
    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    const app = $("#app");
    let gs = [], ps = [], unsub = null;
    // Tarjetas abiertas y cuántas fotos se ven en cada una (todo empieza cerrado para que el panel no crezca sin fin).
    const abiertas = new Set(), vistas = {}, PAG = 24;

    function aviso(t, tipo, ms) {
      const d = document.createElement("div");
      d.className = tipo || "";
      d.textContent = t;
      $("#estado").appendChild(d);
      if (ms !== 0) setTimeout(() => d.remove(), ms || (tipo === "e" ? 7000 : 3500));
      return d;
    }

    if (!window.firebase) {
      app.innerHTML = '<div class="card vacio">No se pudo cargar Firebase. Revisa tu conexión y recarga.</div>';
    } else {
      firebase.initializeApp(cfg);
      const auth = firebase.auth(), db = firebase.firestore(), ref = db.doc(DOC);
      const idn = () => Math.random().toString(36).slice(2, 10);
      const msgErr = (e) => (e && e.code === "permission-denied" ? "Esta cuenta no tiene permiso para guardar. Entra con la cuenta administradora de Kodiashop." : "No se pudo guardar: " + ((e && e.message) || e));

      // Todo el portafolio vive en un campo del documento settings/store: [{ id, nombre, desc, fotos: [{ u, t, w, h }] }]
      const guardar = (arr) => ref.set({ portafolio: arr }, { merge: true }).catch((e) => { aviso(msgErr(e), "e"); throw e; });
      const clon = () => JSON.parse(JSON.stringify(gs));
      // Los proyectos (webs, tiendas, sistemas, estrategias) van en otro campo del mismo documento:
      // [{ id, nombre, tipo, resumen, url, tools: [texto], reto, hice: [texto], resultado, dest, fotos: [{ u, t, w, h }] }]
      const guardarP = (arr) => ref.set({ proyectos: arr }, { merge: true }).catch((e) => { aviso(msgErr(e), "e"); throw e; });
      const clonP = () => JSON.parse(JSON.stringify(ps));

      auth.onAuthStateChanged((u) => {
        if (unsub) { unsub(); unsub = null; }
        $("#who").hidden = !u;
        if (!u) { gs = []; ps = []; app.__ya = false; render(); return; }
        $("#mail").textContent = u.email || "";
        unsub = ref.onSnapshot(
          (s) => { const d = s.exists ? s.data() : {}; gs = Array.isArray(d.portafolio) ? d.portafolio : []; ps = Array.isArray(d.proyectos) ? d.proyectos : []; render(); },
          (e) => { aviso(msgErr(e), "e"); gs = []; ps = []; render(); }
        );
        render();
      });

      $("#salir").addEventListener("click", () => auth.signOut());

      function render() {
        const u = auth.currentUser;
        if (!u) {
          app.innerHTML = '<form class="card login" data-a="login"><h1>Entra para administrar</h1><p>Usa la misma cuenta que el panel de Kodiashop.</p><div class="nueva"><input class="in" name="correo" type="email" autocomplete="username" placeholder="Correo" required><input class="in" name="clave" type="password" autocomplete="current-password" placeholder="Contraseña" required><button class="b p" type="submit">Entrar</button></div></form>';
          return;
        }
        // No redibujar mientras se escribe en un campo (evita perder el cursor al llegar una actualización).
        const ae = document.activeElement;
        if (ae && app.contains(ae) && ae.matches("input[type=text],input:not([type]),textarea") && app.__ya) return;
        app.__ya = true;
        app.innerHTML =
          '<h2 class="sec">Proyectos</h2><p class="sub">Webs, tiendas, sistemas y estrategias. Se ven como tarjetas con su ficha (reto, lo que hice, resultado). La primera imagen es la portada.</p>' +
          '<form class="card nueva" data-a="nuevop"><b>Nuevo proyecto</b><div class="fila"><input class="in" name="nombre" placeholder="Nombre (ej. Kura Studio)" maxlength="60" required><input class="in" name="tipo" list="tipos" placeholder="Tipo (ej. Tienda online)" maxlength="30"></div><button class="b p" type="submit">Crear proyecto</button></form>' +
          '<datalist id="tipos"><option value="Sitio web"><option value="Tienda online"><option value="Sistema"><option value="Estrategia"><option value="Fotografía"><option value="Video"></datalist>' +
          (ps.length ? ps.map(proyecto).join("") : '<div class="vacio">Aún no hay proyectos.</div>') +
          '<h2 class="sec">Galerías de fotos</h2>' +
          '<p class="sub">Asigna una categoría a cada galería para que en el portafolio se pueda filtrar (Empresas, Eventos, Quince años…).</p><datalist id="cats">' + [...new Set(["Empresas", "Corporativo", "Eventos", "Quince años", "Bodas", "Retratos", "Producto"].concat(gs.map((g) => g.cat).filter(Boolean)))].map((c) => '<option value="' + esc(c) + '">').join("") + '</datalist>' +
          '<form class="card nueva" data-a="nueva"><b>Nueva galería</b><div class="fila"><input class="in" name="nombre" placeholder="Nombre (ej. Bodas, Producto, Retratos)" maxlength="60" required><input class="in" name="desc" placeholder="Descripción corta (opcional)" maxlength="160"></div><button class="b p" type="submit">Crear galería</button></form>' +
          (gs.length ? gs.map(tarjeta).join("") : '<div class="vacio">Aún no hay galerías. Crea la primera arriba.</div>');
      }

      // «Aparece en»: en qué páginas de servicio sale (Empresas, Personas, Web y sistemas). Sin marcar, solo en /jarod.
      const segsHtml = (it, attr) => '<div class="segs"><span>Aparece en:</span>' + segs.map(([k, n]) => '<label><input type="checkbox" ' + attr + '="' + k + '"' + ((it.seg || []).includes(k) ? " checked" : "") + "> " + esc(n) + "</label>").join("") + "</div>";
      const alternar = (it, k, on) => { const a = new Set(it.seg || []); on ? a.add(k) : a.delete(k); it.seg = [...a]; };

      const peq = (fs) => fs.slice(0, 4).map((f) => '<img src="' + esc(f.m || f.u) + '" alt="" loading="lazy">').join("");
      const cab = (id, n, fs, unidad) => '<button class="b s tg" type="button" data-tg aria-expanded="' + abiertas.has(id) + '" aria-label="' + (abiertas.has(id) ? "Cerrar" : "Abrir") + '">' + (abiertas.has(id) ? "▾" : "▸") + "</button>";
      const resumen = (id, fs, unidad) => abiertas.has(id) ? "" : '<div class="res"><span>' + fs.length + " " + unidad + (fs.length === 1 ? "" : "s") + '</span><span class="mini">' + peq(fs) + "</span></div>";
      const mas = (id, n) => n > (vistas[id] || PAG) ? '<div class="mas"><button class="b s" type="button" data-more>Ver más (' + (n - (vistas[id] || PAG)) + " restantes)</button></div>" : "";

      const tarjeta = (g, gi) => {
        const fs = g.fotos || [];
        return '<section class="card" data-id="' + esc(g.id) + '">' +
          '<div class="gh">' + cab(g.id) + '<input class="in" data-f="nombre" value="' + esc(g.nombre) + '" maxlength="60" aria-label="Nombre de la galería">' +
          '<button class="b s" data-a="gup" type="button"' + (gi === 0 ? " disabled" : "") + ' aria-label="Subir galería">↑</button>' +
          '<button class="b s" data-a="gdown" type="button"' + (gi === gs.length - 1 ? " disabled" : "") + ' aria-label="Bajar galería">↓</button>' +
          '<button class="b s d" data-a="gdel" type="button">Borrar galería</button></div>' + resumen(g.id, fs, "foto") +
          (abiertas.has(g.id) ? '<div class="cb"><input class="in" data-f="desc" value="' + esc(g.desc || "") + '" maxlength="160" placeholder="Descripción corta (opcional)" aria-label="Descripción">' +
          '<input class="in" data-f="cat" list="cats" value="' + esc(g.cat || "") + '" maxlength="40" placeholder="Categoría (Empresas, Eventos, Quince años…)" aria-label="Categoría" style="margin-top:8px">' + segsHtml(g, "data-gs") +
          '<label class="chk"><input type="checkbox" data-gi' + (g.inicio !== false ? " checked" : "") + '> Mostrar en el carrusel de /jarod y la home</label>' +
          '<p class="sub">' + fs.length + (fs.length === 1 ? " foto" : " fotos") + '. En la página se muestran en el orden de aquí.</p>' +
          '<label class="drop" data-drop><span><b>Subir fotos</b></span><span>Toca o arrastra varias a la vez (JPG, PNG, WebP)</span><input type="file" accept="image/*" multiple data-a="subir"></label>' +
          '<div class="fotos">' + fs.slice(0, vistas[g.id] || PAG).map((f, i) =>
            '<div class="f" data-i="' + i + '"><img src="' + esc(f.m || f.u) + '" alt="" loading="lazy">' +
            '<input class="in" data-ft value="' + esc(f.t || "") + '" maxlength="80" placeholder="Nombre de la foto" aria-label="Nombre de la foto">' +
            '<div class="ac"><button type="button" data-a="fl" aria-label="Mover antes"' + (i === 0 ? " disabled" : "") + '>←</button><button type="button" data-a="fr" aria-label="Mover después"' + (i === fs.length - 1 ? " disabled" : "") + '>→</button><button type="button" class="x" data-a="fx" aria-label="Quitar foto">✕</button></div></div>'
          ).join("") + '</div>' + mas(g.id, fs.length) + '</div>' : "") + '</section>';
      };

      const proyecto = (p, pi) => {
        const fs = p.fotos || [];
        return '<section class="card" data-pid="' + esc(p.id) + '">' +
          '<div class="gh">' + cab(p.id) + '<input class="in" data-pf="nombre" value="' + esc(p.nombre) + '" maxlength="60" aria-label="Nombre del proyecto">' +
          '<button class="b s" data-pa="up" type="button"' + (pi === 0 ? " disabled" : "") + ' aria-label="Subir proyecto">↑</button>' +
          '<button class="b s" data-pa="down" type="button"' + (pi === ps.length - 1 ? " disabled" : "") + ' aria-label="Bajar proyecto">↓</button>' +
          '<button class="b s d" data-pa="del" type="button">Borrar proyecto</button></div>' + resumen(p.id, fs, "captura") +
          (abiertas.has(p.id) ? '<div class="cb"><div class="cols"><input class="in" data-pf="tipo" list="tipos" value="' + esc(p.tipo || "") + '" maxlength="30" placeholder="Tipo (Tienda online, Sitio web…)" aria-label="Tipo">' +
          '<input class="in" data-pf="url" type="url" value="' + esc(p.url || "") + '" placeholder="Enlace https://… (opcional)" aria-label="Enlace"></div>' +
          '<input class="in" data-pf="resumen" value="' + esc(p.resumen || "") + '" maxlength="160" placeholder="Resumen de una línea (se ve en la tarjeta)" aria-label="Resumen">' +
          '<input class="in" data-pf="tools" value="' + esc((p.tools || []).join(", ")) + '" placeholder="Herramientas separadas por coma (React, Firebase…)" aria-label="Herramientas">' +
          '<label class="rot">Reto</label><textarea class="in" data-pf="reto" rows="2" maxlength="400" placeholder="¿Qué necesitaba el cliente?">' + esc(p.reto || "") + '</textarea>' +
          '<label class="rot">Lo que hice (una cosa por línea)</label><textarea class="in" data-pf="hice" rows="4" maxlength="900" placeholder="Una acción por línea">' + esc((p.hice || []).join("\n")) + '</textarea>' +
          '<label class="rot">Resultado (solo datos reales)</label><textarea class="in" data-pf="resultado" rows="2" maxlength="400" placeholder="Qué se logró, con cifras reales si las tienes">' + esc(p.resultado || "") + '</textarea>' +
          '<label class="chk"><input type="checkbox" data-pf="dest"' + (p.dest ? " checked" : "") + '> Mostrar en /jarod (máx. 3 destacados)</label>' +
          segsHtml(p, "data-ps") +
          '<p class="sub">' + fs.length + (fs.length === 1 ? " captura" : " capturas") + '. La primera es la portada.</p>' +
          '<label class="drop" data-pdrop><span><b>Subir capturas o fotos</b></span><span>Toca o arrastra varias (JPG, PNG, WebP)</span><input type="file" accept="image/*" multiple data-pa="subir"></label>' +
          '<div class="fotos">' + fs.slice(0, vistas[p.id] || PAG).map((f, i) =>
            '<div class="f" data-i="' + i + '"><img src="' + esc(f.m || f.u) + '" alt="" loading="lazy">' +
            '<div class="ac"><button type="button" data-pa="fl" aria-label="Mover antes"' + (i === 0 ? " disabled" : "") + '>←</button><button type="button" data-pa="fr" aria-label="Mover después"' + (i === fs.length - 1 ? " disabled" : "") + '>→</button><button type="button" class="x" data-pa="fx" aria-label="Quitar">✕</button></div></div>'
          ).join("") + '</div>' + mas(p.id, fs.length) + '</div>' : "") + '</section>';
      };
      const datoP = (el) => { const s = el.closest("[data-pid]"); return ps.find((p) => p.id === (s && s.dataset.pid)); };

      const dato = (el) => { const s = el.closest("[data-id]"); return gs.find((g) => g.id === (s && s.dataset.id)); };

      // --- Comprimir antes de subir (la página carga más rápido) ---
      async function comprimir(file) {
        const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
        const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
        const w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        const x = c.getContext("2d");
        x.fillStyle = "#fff"; x.fillRect(0, 0, w, h);
        x.drawImage(bmp, 0, 0, w, h);
        let q = 0.8, blob;
        for (;;) {
          blob = await new Promise((r) => c.toBlob(r, "image/jpeg", q));
          if (!blob || blob.size <= 1_500_000 || q <= 0.5) break;
          q -= 0.08;
        }
        if (!blob) throw new Error("No se pudo procesar la imagen");
        return blob;
      }

      async function subirImgbb(blob) {
        const fd = new FormData();
        fd.append("image", blob, "foto.jpg");
        const r = await fetch("https://api.imgbb.com/1/upload?key=" + IMGBB_KEY, { method: "POST", body: fd });
        const j = await r.json().catch(() => ({}));
        if (!j.success) throw new Error((j.error && j.error.message) || "ImgBB rechazó la foto");
        // u = foto completa (para verla en grande), m = versión mediana de ImgBB (para carruseles).
        const u = j.data.url || j.data.display_url, m = j.data.display_url;
        return { u, ...(m && m !== u ? { m } : {}), t: "", w: Number(j.data.width) || 0, h: Number(j.data.height) || 0 };
      }

      async function subir(id, files) {
        for (const f of files) {
          const nota = aviso("Subiendo " + f.name + "…", "", 0);
          try {
            const foto = await subirImgbb(await comprimir(f));
            const arr = clon(), g = arr.find((x) => x.id === id);
            if (!g) throw new Error("La galería ya no existe");
            g.fotos = (g.fotos || []).concat([foto]);
            gs = arr; // por si la siguiente foto termina antes de que llegue la actualización
            await guardar(arr);
            nota.remove(); aviso("Listo: " + f.name, "o");
          } catch (e) {
            nota.remove();
            aviso(f.name + ": " + ((e && e.message) || e), "e");
          }
        }
      }

      async function subirP(id, files) {
        for (const f of files) {
          const nota = aviso("Subiendo " + f.name + "…", "", 0);
          try {
            const foto = await subirImgbb(await comprimir(f));
            const arr = clonP(), p = arr.find((x) => x.id === id);
            if (!p) throw new Error("El proyecto ya no existe");
            p.fotos = (p.fotos || []).concat([foto]);
            ps = arr;
            await guardarP(arr);
            nota.remove(); aviso("Listo: " + f.name, "o");
          } catch (e) {
            nota.remove();
            aviso(f.name + ": " + ((e && e.message) || e), "e");
          }
        }
      }

      // --- Abrir/cerrar tarjetas y paginar fotos ---
      app.addEventListener("click", (e) => {
        const t = e.target.closest("[data-tg],[data-more]");
        if (!t) return;
        const sec = t.closest("[data-id],[data-pid]");
        if (!sec) return;
        const id = sec.dataset.id || sec.dataset.pid;
        if (t.matches("[data-tg]")) abiertas.has(id) ? abiertas.delete(id) : abiertas.add(id);
        else vistas[id] = (vistas[id] || PAG) + PAG;
        app.__ya = false;
        render();
      });

      // --- Eventos ---
      app.addEventListener("submit", async (e) => {
        const fm = e.target.closest("form[data-a]");
        if (!fm) return;
        e.preventDefault();
        if (fm.dataset.a === "login") {
          try { await auth.signInWithEmailAndPassword(fm.correo.value.trim(), fm.clave.value); }
          catch (er) {
            const c = er.code || "";
            aviso(/invalid|wrong-password|user-not-found/.test(c) ? "Correo o contraseña incorrectos." : c === "auth/too-many-requests" ? "Demasiados intentos. Espera unos minutos." : "No se pudo entrar: " + (c || er.message), "e");
          }
          return;
        }
        if (fm.dataset.a === "nuevop") {
          const nombre = fm.nombre.value.trim();
          if (!nombre) return;
          const arr = clonP();
          arr.push({ id: idn(), nombre, tipo: fm.tipo.value.trim(), resumen: "", url: "", tools: [], reto: "", hice: [], resultado: "", dest: false, fotos: [] });
          try { await guardarP(arr); aviso("Proyecto creado", "o"); } catch (_) {}
          return;
        }
        const nombre = fm.nombre.value.trim();
        if (!nombre) return;
        const arr = clon();
        arr.push({ id: idn(), nombre, desc: fm.desc.value.trim(), fotos: [] });
        try { await guardar(arr); aviso("Galería creada", "o"); } catch (_) {}
      });

      app.addEventListener("change", (e) => {
        const t = e.target, g = dato(t);
        if (!g) return;
        if (t.matches("[data-f]")) {
          const v = t.value.trim();
          if (t.dataset.f === "nombre" && !v) { t.value = g.nombre; return; }
          const arr = clon(); arr.find((x) => x.id === g.id)[t.dataset.f] = v;
          guardar(arr).catch(() => {});
        } else if (t.matches("[data-gi]")) {
          const arr = clon(); arr.find((x) => x.id === g.id).inicio = t.checked;
          guardar(arr).catch(() => {});
        } else if (t.matches("[data-gs]")) {
          const arr = clon(); alternar(arr.find((x) => x.id === g.id), t.dataset.gs, t.checked);
          guardar(arr).catch(() => {});
        } else if (t.matches("[data-ft]")) {
          const i = +t.closest("[data-i]").dataset.i, arr = clon(), gg = arr.find((x) => x.id === g.id);
          if (gg.fotos[i]) { gg.fotos[i].t = t.value.trim(); guardar(arr).catch(() => {}); }
        } else if (t.matches("input[type=file]") && t.files.length) {
          subir(g.id, [...t.files]); t.value = "";
        }
      });

      app.addEventListener("click", (e) => {
        const b = e.target.closest("[data-a]");
        if (!b || b.tagName === "FORM" || b.tagName === "INPUT") return;
        const a = b.dataset.a, g = dato(b);
        if (!g) return;
        const arr = clon(), i = arr.findIndex((x) => x.id === g.id);
        if (a === "gdel") {
          if (!confirm('¿Borrar la galería "' + g.nombre + '" y quitar sus ' + (g.fotos || []).length + " fotos de la página?\n(Los archivos siguen en ImgBB.)")) return;
          arr.splice(i, 1);
          guardar(arr).then(() => aviso("Galería borrada", "o")).catch(() => {});
        } else if (a === "gup" || a === "gdown") {
          const j = a === "gup" ? i - 1 : i + 1;
          if (j < 0 || j >= arr.length) return;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          guardar(arr).catch(() => {});
        } else if (a === "fl" || a === "fr" || a === "fx") {
          const k = +b.closest("[data-i]").dataset.i, fs = arr[i].fotos;
          if (a === "fx") {
            if (!confirm("¿Quitar esta foto de la galería?\n(El archivo sigue en ImgBB.)")) return;
            fs.splice(k, 1);
          } else {
            const j = a === "fl" ? k - 1 : k + 1;
            if (j < 0 || j >= fs.length) return;
            [fs[k], fs[j]] = [fs[j], fs[k]];
          }
          guardar(arr).catch(() => {});
        }
      });

      // --- Proyectos ---
      const lineas = (v) => v.split("\n").map((x) => x.trim()).filter(Boolean);
      app.addEventListener("change", (e) => {
        const t = e.target, p = datoP(t);
        if (!p) return;
        const arr = clonP(), q = arr.find((x) => x.id === p.id);
        if (t.matches("[data-pf]")) {
          const k = t.dataset.pf;
          if (k === "dest") {
            if (t.checked && arr.filter((x) => x.dest).length >= 3) { t.checked = false; aviso("Ya hay 3 destacados. Quita uno primero.", "e"); return; }
            q.dest = t.checked;
          } else if (k === "tools") q.tools = t.value.split(",").map((x) => x.trim()).filter(Boolean);
          else if (k === "hice") q.hice = lineas(t.value);
          else {
            const v = t.value.trim();
            if (k === "nombre" && !v) { t.value = p.nombre; return; }
            if (k === "url" && v && !/^https?:\/\//i.test(v)) { aviso("El enlace debe empezar con https://", "e"); t.value = p.url || ""; return; }
            q[k] = v;
          }
          guardarP(arr).catch(() => {});
        } else if (t.matches("[data-ps]")) {
          alternar(q, t.dataset.ps, t.checked);
          guardarP(arr).catch(() => {});
        } else if (t.matches("input[type=file]") && t.files.length) {
          subirP(p.id, [...t.files]); t.value = "";
        }
      });
      app.addEventListener("click", (e) => {
        const b = e.target.closest("[data-pa]");
        if (!b || b.tagName === "INPUT") return;
        const p = datoP(b);
        if (!p) return;
        const a = b.dataset.pa, arr = clonP(), i = arr.findIndex((x) => x.id === p.id);
        if (a === "del") {
          if (!confirm('¿Borrar el proyecto "' + p.nombre + '" de la página?\n(Las imágenes siguen en ImgBB.)')) return;
          arr.splice(i, 1);
          guardarP(arr).then(() => aviso("Proyecto borrado", "o")).catch(() => {});
        } else if (a === "up" || a === "down") {
          const j = a === "up" ? i - 1 : i + 1;
          if (j < 0 || j >= arr.length) return;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          guardarP(arr).catch(() => {});
        } else if (a === "fl" || a === "fr" || a === "fx") {
          const k = +b.closest("[data-i]").dataset.i, fs = arr[i].fotos;
          if (a === "fx") {
            if (!confirm("¿Quitar esta imagen del proyecto?\n(El archivo sigue en ImgBB.)")) return;
            fs.splice(k, 1);
          } else {
            const j = a === "fl" ? k - 1 : k + 1;
            if (j < 0 || j >= fs.length) return;
            [fs[k], fs[j]] = [fs[j], fs[k]];
          }
          guardarP(arr).catch(() => {});
        }
      });
      app.addEventListener("dragover", (e) => { const d = e.target.closest("[data-pdrop]"); if (d) { e.preventDefault(); d.classList.add("on"); } });
      app.addEventListener("dragleave", (e) => { const d = e.target.closest("[data-pdrop]"); if (d) d.classList.remove("on"); });
      app.addEventListener("drop", (e) => {
        const d = e.target.closest("[data-pdrop]");
        if (!d) return;
        e.preventDefault(); d.classList.remove("on");
        const p = datoP(d), fs = [...e.dataTransfer.files].filter((f) => f.type.startsWith("image/"));
        if (p && fs.length) subirP(p.id, fs);
      });

      // Arrastrar y soltar
      app.addEventListener("dragover", (e) => { const d = e.target.closest("[data-drop]"); if (d) { e.preventDefault(); d.classList.add("on"); } });
      app.addEventListener("dragleave", (e) => { const d = e.target.closest("[data-drop]"); if (d) d.classList.remove("on"); });
      app.addEventListener("drop", (e) => {
        const d = e.target.closest("[data-drop]");
        if (!d) return;
        e.preventDefault(); d.classList.remove("on");
        const g = dato(d), fs = [...e.dataTransfer.files].filter((f) => f.type.startsWith("image/"));
        if (g && fs.length) subir(g.id, fs);
      });

      render();
    }
  
