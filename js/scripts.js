
(function () {
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    // drips under title
    var dr = document.getElementById('drips');
    for (var i = 0; i < 16; i++) { var d = document.createElement('i'); d.className = 'drip'; d.style.left = (4 + Math.random() * 92) + '%'; d.style.width = (3 + Math.random() * 5) + 'px'; d.style.setProperty('--h', (30 + Math.random() * 90) + 'px'); d.style.setProperty('--d', (3 + Math.random() * 4) + 's'); d.style.animationDelay = (-Math.random() * 6) + 's'; dr.appendChild(d) }
    // reveal
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.style.transitionDelay = (Math.random() * .25) + 's'; e.target.classList.add('on') } }) }, { threshold: .15 });
    document.querySelectorAll('.rv').forEach(function (e) { io.observe(e) });
    // canvas: bats + blood rain + fog
    var c = document.getElementById('c'), x = c.getContext('2d'), W, H, bats = [], rain = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
    function rs() { W = innerWidth; H = innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 2); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); c.style.width = W + 'px'; c.style.height = H + 'px'; x.setTransform(dpr, 0, 0, dpr, 0, 0); } rs(); addEventListener('resize', rs, { passive: true });
    for (var i = 0; i < 9; i++)bats.push({ x: Math.random() * W, y: Math.random() * H * .7, s: .5 + Math.random() * 1.1, v: 1 + Math.random() * 2.2, p: Math.random() * 6, a: Math.random() * 6 });
    for (var j = 0; j < 70; j++)rain.push({ x: Math.random() * W, y: Math.random() * H, l: 8 + Math.random() * 14, v: 4 + Math.random() * 5 });
    function bat(b, t) { var w = Math.sin(t * .012 * b.v + b.p) * 14 * b.s; x.save(); x.translate(b.x, b.y); x.scale(b.s, b.s); x.rotate(Math.sin(t * .002 + b.p) * .2); x.fillStyle = '#060203'; x.shadowColor = '#9b0a14'; x.shadowBlur = 10; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-18, -18 - w, -42, -6 - w); x.quadraticCurveTo(-32, 2, -26, 8); x.quadraticCurveTo(-18, 2, -10, 10); x.quadraticCurveTo(-4, 4, 0, 12); x.quadraticCurveTo(4, 4, 10, 10); x.quadraticCurveTo(18, 2, 26, 8); x.quadraticCurveTo(32, 2, 42, -6 - w); x.quadraticCurveTo(18, -18 - w, 0, 0); x.fill(); x.beginPath(); x.moveTo(-5, -2); x.lineTo(-4, -9); x.lineTo(-1, -3); x.lineTo(1, -3); x.lineTo(4, -9); x.lineTo(5, -2); x.fill(); x.restore() }
    function loop(t) {
        if (document.hidden) return;
        x.clearRect(0, 0, W, H);
        x.strokeStyle = 'rgba(176,12,24,.5)'; x.lineWidth = 1.3; x.beginPath();
        if (!document.body.classList.contains('noctis-no-rain')) { rain.forEach(function (r) { x.moveTo(r.x, r.y); x.lineTo(r.x - 1, r.y + r.l); r.y += r.v; if (r.y > H) { r.y = -20; r.x = Math.random() * W } }); x.stroke(); }
        if (!document.body.classList.contains('noctis-no-ambient')) { bats.forEach(function (b) { b.x += b.v * 1.4; b.y += Math.sin(t * .003 + b.p) * 1.2; if (b.x > W + 60) { b.x = -60; b.y = Math.random() * H * .7 } bat(b, t) }); }
        if (!document.hidden) requestAnimationFrame(loop);
    }
    if (!reducedMotion) requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && !reducedMotion) requestAnimationFrame(loop); });
    // lightning
    var f = document.getElementById('flash');
    var lightningTimer;
    function scheduleLightning() {
        if (reducedMotion || document.hidden) return;
        lightningTimer = setTimeout(function () {
            if (document.hidden) return;
            f.style.transition = 'none'; f.style.opacity = .55;
            setTimeout(function () { f.style.opacity = .05 }, 70);
            setTimeout(function () { f.style.opacity = .4 }, 150);
            setTimeout(function () { f.style.transition = 'opacity 1s'; f.style.opacity = 0; scheduleLightning() }, 230);
        }, 5000 + Math.random() * 9000);
    }
    scheduleLightning();
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) clearTimeout(lightningTimer);
        else scheduleLightning();
    });
    // blood trail
    var last = 0; if (finePointer && !reducedMotion) addEventListener('pointermove', function (e) { var n = Date.now(); if (n - last < 55) return; last = n; var d = document.createElement('i'); d.className = 'tr'; d.style.left = e.clientX - 3 + 'px'; d.style.top = e.clientY + 'px'; document.body.appendChild(d); setTimeout(function () { d.remove() }, 1000) });
    // blood-curtain transition
    var cu = document.getElementById('curtain'), busy = false;
    document.querySelectorAll('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); if (busy) return; busy = true; var t = document.querySelector(a.getAttribute('href')); cu.className = 'in'; setTimeout(function () { document.documentElement.style.scrollBehavior = 'auto'; t.scrollIntoView(); document.documentElement.style.scrollBehavior = ''; cu.className = 'out'; setTimeout(function () { cu.className = ''; busy = false }, 950) }, 800) }) });
    // progress + eyes in the dark
    var pg = document.getElementById('prog'); addEventListener('scroll', function () { var progress = Math.min(100, Math.max(0, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100)); pg.style.width = progress + '%'; pg.setAttribute('aria-valuenow', String(Math.round(progress))); }, { passive: true });
    function mv(e) { e.style.left = (3 + Math.random() * 92) + '%'; e.style.top = (12 + Math.random() * 80) + '%' }
    for (var q = 0; q < 6; q++) { var ey = document.createElement('i'); ey.className = 'eyes'; ey.style.animationDelay = (-Math.random() * 6) + 's'; ey.style.animationDuration = (5 + Math.random() * 5) + 's'; mv(ey); ey.addEventListener('animationiteration', function () { mv(this) }); document.body.appendChild(ey) }
    // moon parallax + card tilt
    var mo = document.querySelector('.moon'); if (finePointer && !reducedMotion && mo) addEventListener('pointermove', function (e) { mo.style.translate = ((e.clientX / innerWidth - .5) * -34) + 'px ' + ((e.clientY / innerHeight - .5) * -22) + 'px' }, { passive: true });
    document.querySelectorAll('.card').forEach(function (cd) { cd.addEventListener('pointermove', function (e) { var r = cd.getBoundingClientRect(); cd.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg'); cd.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 14 + 'deg') }); cd.addEventListener('pointerleave', function () { cd.style.setProperty('--rx', '0deg'); cd.style.setProperty('--ry', '0deg') }) });
    // ambient sound: wind, drone, heartbeat
    var ac, master, audioVolume = (typeof window.SanguisAudioVolume === 'number' ? window.SanguisAudioVolume : .65), pl = false, sb = document.getElementById('snd'); window.SanguisAudio = { setVolume: function (v) { audioVolume = Math.max(0, Math.min(1, v)); if (master) master.gain.setTargetAtTime(audioVolume, ac.currentTime, .08); } };
    function th(t, f) { var o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(35, s + .18); g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(.5, s + .02); g.gain.exponentialRampToValueAtTime(.0001, s + .22); o.connect(g); g.connect(master); o.start(s); o.stop(s + .25) }
    sb.addEventListener('click', function () {
        if (!ac) {
            try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = audioVolume; master.connect(ac.destination); window.SanguisAudio = { setVolume: function (v) { audioVolume = Math.max(0, Math.min(1, v)); if (master) master.gain.setTargetAtTime(audioVolume, ac.currentTime, .08); } }; } catch (er) { return }
            var bf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = bf.getChannelData(0); for (var i = 0; i < d.length; i++)d[i] = Math.random() * 2 - 1;
            var n = ac.createBufferSource(); n.buffer = bf; n.loop = true; var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; var g = ac.createGain(); g.gain.value = .13;
            var lf = ac.createOscillator(), lg = ac.createGain(); lf.frequency.value = .11; lg.gain.value = 260; lf.connect(lg); lg.connect(lp.frequency); lf.start(); n.connect(lp); lp.connect(g); g.connect(master); n.start();
            var o = ac.createOscillator(), og = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 55; og.gain.value = .025; o.connect(og); og.connect(master); o.start();
            setInterval(function () { if (pl) { th(0, 70); th(.3, 55) } }, 1700)
        }
        pl = !pl; ac[pl ? 'resume' : 'suspend'](); sb.textContent = pl ? '🔊 Silenciar' : '🔈 Som'; sb.setAttribute('aria-pressed', String(pl)); sb.setAttribute('aria-label', pl ? 'Desativar som ambiente' : 'Ativar som ambiente')
    });
    // dawn
    var al = document.getElementById('alvorada'); if (reducedMotion) { c.style.display = 'none'; document.body.classList.add('reduced-motion'); } new IntersectionObserver(function (es) { var v = es[0].isIntersecting; al.classList.toggle('on', v); document.body.classList.toggle('dawn', v); c.style.transition = 'opacity 2s'; c.style.opacity = v ? 0 : 1 }, { threshold: .4 }).observe(al);
    // pact
    var msgs = ['A escuridão ouviu o seu nome…', 'Algo se move nas sombras atrás de você.', 'Seu coração falha uma batida. Depois outra.', 'O pacto foi selado. Bem-vindo à noite eterna. 🦇'], k = 0, m = document.getElementById('msg');
    document.getElementById('pact').addEventListener('click', function () { m.textContent = msgs[k % msgs.length]; k++; document.body.style.transition = 'filter .2s'; document.body.style.filter = 'brightness(.4) saturate(2)'; setTimeout(function () { document.body.style.filter = '' }, 250); f.style.transition = 'none'; f.style.opacity = .3; setTimeout(function () { f.style.transition = 'opacity 1s'; f.style.opacity = 0 }, 80) });
})();
