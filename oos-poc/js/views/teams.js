/* Team: översikt och detaljvy med medlemmar, domäner, system och kapacitet. */
(function () {
  var U = OOSUtil;
  var UI = OOSUI;
  var esc = U.esc;
  var S = OOSStore;
  var C = OOS.common;

  function list(ctx) {
    var e = ctx.e;
    var rows = S.db.teams.map(function (t) {
      return {
        id: t.id,
        team: t,
        dd: e.teamDeliveryDomain(t.id),
        bd: e.teamPrimaryDomain(t.id, 'business'),
        it: e.teamPrimaryDomain(t.id, 'it'),
        cap: e.teamCapacity(t.id, ctx.period)
      };
    });
    var people = new Set(S.db.teamWorkers.map(function (x) { return x.workerId; })).size;
    var totalCap = U.sum(rows, function (r) { return r.cap.capacity; });
    var totalLoaded = U.sum(rows, function (r) { return r.cap.loaded; });
    var h = UI.pageHead({
      title: 'Team',
      sub: 'Tvärfunktionella grupper som levererar värde inom en eller flera domäner.',
      actions: UI.btn('Lägg till team', 'team-add', { cls: 'btn-primary' })
    });
    h += '<div class="kpis">' +
      UI.kpi('Team', rows.length, rows.filter(function (r) { return r.team.category === 'producing'; }).length + ' producerande, ' + rows.filter(function (r) { return r.team.category === 'supporting'; }).length + ' stödjande') +
      UI.kpi('Arbetare i team', people, 'Av ' + S.db.workers.length + ' arbetare') +
      UI.kpi('Kapacitet i ' + ctx.period.inText, U.fmtH(totalCap), 'Teamen, efter avdrag') +
      UI.kpi('Beläggning', U.fmtPct(totalCap ? (totalLoaded / totalCap) * 100 : 0), U.fmtH(totalLoaded) + ' belastat, ' + U.fmtH(totalCap - totalLoaded) + ' ledigt') +
      '</div>';
    /*
     * Två vyer över samma rader. Tabellen är för att jämföra och sortera,
     * korten för att läsa ett team i taget: uppdraget, läget, talen och
     * vad som händer härnäst. Valet ligger i kortets huvud, inte som en
     * egen inställning, för det är ett sätt att titta — inte en åsikt om
     * appen.
     */
    var view = OOS.segVal('teams-view', 'table');
    if (view === 'cards') {
      h += '<section class="card"><div class="card-head"><div><div class="card-title">Alla team</div>' +
        '<p class="card-sub">' + rows.length + ' team i ' + esc(ctx.period.inText) + '.</p></div>' +
        UI.seg('teams-view', [{ key: 'table', label: 'Tabell' }, { key: 'cards', label: 'Kort' }], view) + '</div>';
      h += '<div class="ocards">';
      rows.slice().sort(function (a, b) { return b.cap.loadPct - a.cap.loadPct; }).forEach(function (r) {
        var nx = ctx.e.teamCapacity(r.id, ctx.next);
        h += C.objectCard({
          go: 'teams:' + r.id,
          icon: 'users',
          name: r.team.name,
          state: C.loadState(r.cap),
          mission: r.team.purpose || 'Inget uppdrag angivet.',
          meter: { label: 'Beläggning', right: 'av ' + U.fmtH(r.cap.capacity), bar: UI.bar(r.cap.loadPct, { title: '' }) },
          stats: [
            { value: r.cap.headcount, label: r.cap.headcount === 1 ? 'medlem' : 'medlemmar' },
            { value: U.fmtH(r.cap.capacity), label: 'kapacitet' },
            { value: U.fmtH(Math.max(0, r.cap.free)), label: 'ledigt' }
          ],
          foot: 'Nästa: ' + esc(ctx.next.inText) + ' · ' + UI.delta(nx.capacity - r.cap.capacity, 'h')
        });
      });
      h += '</div></section>';
      return h;
    }

    h += '<section class="card">' + UI.table({
      id: 'tbl-teams',
      rows: rows,
      title: 'Alla team',
      tools: UI.seg('teams-view', [{ key: 'table', label: 'Tabell' }, { key: 'cards', label: 'Kort' }], view),
      /* Utöver kolumnerna: beskrivning, syfte, teamledare, medlemmar och system. */
      search: {
        placeholder: 'Sök team, domän, person …',
        text: function (r) {
          var e = ctx.e;
          var lead = r.team.leadId ? e.get('workers', r.team.leadId) : null;
          return [r.team.description, r.team.purpose, lead ? lead.name : '', C.categoryLabel(r.team.category)]
            .concat(e.teamMembers(r.team.id).map(function (m) { return m.worker ? m.worker.name : ''; }))
            .concat(e.teamSystems(r.team.id).map(function (x) { return x.system.name; }))
            .join(' ');
        }
      },
      rowGo: function (r) { return 'teams:' + r.id; },
      defaultSort: 'name',
      noun: 'team',
      columns: [
        { key: 'name', label: 'Teamnamn', sort: function (r) { return r.team.name; }, render: function (r) { return '<span class="name-cell">' + UI.avatar(r.team.name, r.id) + '<span><span class="name">' + esc(r.team.name) + '</span><br><span class="sub">' + C.categoryLabel(r.team.category) + '</span></span></span>'; } },
        { key: 'dd', label: 'Leveransdomän', opt: 1, sort: function (r) { return r.dd ? r.dd.name : 'ö'; }, render: function (r) { return r.dd ? esc(r.dd.name) : UI.badge('Saknas', 'warn'); } },
        { key: 'it', label: 'Primär IT-domän', opt: 2, sort: function (r) { return r.it ? r.it.name : 'ö'; }, render: function (r) { return r.it ? esc(r.it.name) : UI.badge('Saknas', 'warn'); } },
        { key: 'bd', label: 'Primär verksamhetsdomän', opt: 2, sort: function (r) { return r.bd ? r.bd.name : 'ö'; }, render: function (r) { return r.bd ? esc(r.bd.name) : UI.badge('Saknas', 'warn'); } },
        { key: 'n', label: 'Medlemmar', opt: 1, cls: 'num', sort: function (r) { return r.cap.headcount; }, render: function (r) { return r.cap.headcount; } },
        { key: 'cap', label: 'Kapacitet', cls: 'num', sort: function (r) { return r.cap.capacity; }, render: function (r) { return U.fmtH(r.cap.capacity); } },
        { key: 'load', label: 'Beläggning', sort: function (r) { return r.cap.loadPct; }, render: function (r) { return UI.bar(r.cap.loadPct); } },
        /* Talet säger hur mycket, ordet säger vad man ska göra åt det. */
        { key: 'state', label: 'Läge', opt: 1, sort: function (r) { return r.cap.loadPct; }, render: function (r) { return C.stateTag(r.cap); } }
      ]
    }) + '</section>';
    return h;
  }

  /* Ett avdrag i förhållande till perioden: pågår, kommande eller avslutat. */
  function reductionState(r, period) {
    if (r.to < period.start) return 'Avslutat';
    if (r.from > period.end) return 'Kommande';
    return 'Pågår';
  }

  /*
   * Detaljsida för ett team. Överst kapaciteten i perioden, sedan medlemmarna och var
   * kompetensen finns. Syfte, ledare, domäner, system och avdrag står i högerspalten.
   */
  function detail(t, ctx) {
    var e = ctx.e;
    var tc = e.teamCapacity(t.id, ctx.period);
    var nx = e.teamCapacity(t.id, ctx.next);
    var lead = t.leadId ? e.get('workers', t.leadId) : null;
    var dd = e.teamDeliveryDomain(t.id);
    var bd = e.teamPrimaryDomain(t.id, 'business');
    var it = e.teamPrimaryDomain(t.id, 'it');
    var supportive = e.teamDomains(t.id).filter(function (x) { return x.relationship === 'supportive'; });
    var scaled = tc.members.filter(function (m) { return m.scaled; });

    var h = UI.pageHead({
      crumbs: C.link('teams', 'Team') + '<span>›</span><span>' + esc(t.name) + '</span>',
      title: esc(t.name) + ' ' + UI.statusFlag(t.status),
      meta: [C.categoryLabel(t.category) + ' team', dd ? esc(dd.name) : '', bd ? esc(bd.name) : ''],
      sub: esc(t.description || ''),
      mission: t.purpose ? esc(t.purpose) : '',
      actions: UI.btn('Redigera', 'team-edit', { data: { id: t.id } }) + UI.btn('Ta bort', 'team-delete', { cls: 'btn-danger', data: { id: t.id } })
    });

    if (scaled.length) {
      h += '<div class="note warn"><strong>' + (scaled.length === 1 ? esc(scaled[0].worker.name) + ' är överallokerad.' : scaled.length + ' medlemmar är överallokerade.') + '</strong> ' +
        'Deras tid i teamet räknas ned så att kapaciteten inte blir större än den tid som finns.</div>';
    }
    if (!lead) h += UI.askStrip({
      text: '<strong>Teamet saknar teamledare.</strong>',
      action: UI.btn('Välj teamledare', 'team-edit', { cls: 'btn-sm', data: { id: t.id } })
    });
    /* Flaskhals: ett kompetensområde är fullt, ofta medan andra i teamet har tid. */
    var tight = (tc.categories || []).filter(function (r) { return r.gap || r.loadPct > 100.5; });
    if (tight.length) {
      var room = (tc.categories || []).filter(function (r) { return !r.gap && r.free > 10; }).slice(0, 2);
      h += '<div class="note crit"><strong>' + tight.map(function (r) { return esc(r.category) + (r.gap ? ' saknas' : ' ' + U.fmtPct(r.loadPct)); }).join(', ') + ' i ' + esc(ctx.period.inText) + '.</strong> ' +
        (tight.length > 1 ? 'Områdena behöver' : 'Området behöver') + ' ' + U.fmtH(U.sum(tight, function (r) { return r.gap ? r.demand : -r.free; })) + ' mer än teamet har' +
        (room.length ? ', medan ' + room.map(function (r) { return esc(r.category) + ' har ' + U.fmtH(r.free) + ' ledigt'; }).join(' och ') : '') + '. ' +
        /* Medlemmar med kompetensen och tid som inte är fördelad: närmaste sättet att lösa det. */
        tight.map(function (r) {
          var own = ctx.e.unallocatedIn(r.category, ctx.period).filter(function (x) { return tc.members.some(function (m) { return m.worker.id === x.worker.id; }); });
          return own.length ? own.map(function (x) { return C.link('workers:' + x.worker.id, x.worker.name); }).join(' och ') + ' har ' + esc(r.category) + ' och ' + U.fmtH(U.sum(own, function (x) { return x.hours; })) + ' som inte är fördelad. ' : '';
        }).join('') +
        C.link('bottlenecks', 'Se var kompetensen finns ledig') + '.</div>';
    }

    var diff = nx.capacity - tc.capacity;
    h += UI.facts([
      { label: 'Kapacitet i ' + ctx.period.inText, value: U.fmtH(tc.capacity), note: U.plural(tc.headcount, 'medlem', 'medlemmar') + ', efter avdrag' },
      { label: 'Beläggning', value: U.fmtPct(tc.loadPct), note: C.stateTag(tc), tone: tc.loadPct > 100.5 ? 'crit' : tc.loadPct >= 90 ? 'warn' : null },
      { label: 'Ledigt', value: U.fmtH(tc.free), note: 'Kan planeras i ' + ctx.period.inText },
      { label: 'Kapacitet i ' + ctx.next.inText, value: U.fmtH(nx.capacity), note: UI.delta(diff, 'h') + ' mot ' + esc(ctx.period.inText) }
    ]);

    var epicMode = tc.loadSource === 'epics';
    var main = OOS.teamWork(t, ctx);

    /*
     * Kompetensområden: kapacitet och arbete per område. Ett område kan vara fullt även när teamet
     * totalt har plats, till exempel test eller krav. Arbete i ett område som teamet saknar är en lucka.
     */
    var compMode = OOS.segVal('team-comp', 'category');
    var rows = compMode === 'category' ? tc.byCategory : tc.byCompetence;
    main += '<section class="card"><div class="card-head"><div><div class="card-title">' + (compMode === 'category' ? 'Kompetensområden' : 'Kompetenser') + '</div><div class="card-sub">' +
      (epicMode ? 'Kapacitet och beslutat arbete i ' + esc(ctx.period.inText) + ', fördelat efter epikernas kompetensbehov. Ett område kan vara fullt även när teamet totalt har plats.' : 'Fördelad på varje medlems primära kompetenser, ' + esc(ctx.period.inText) + '.') + '</div></div>' +
      UI.seg('team-comp', [{ key: 'category', label: 'Område' }, { key: 'competence', label: 'Kompetens' }], compMode) + '</div>';
    main += '<div class="table-wrap"><table class="tbl"><thead><tr><th>' + (compMode === 'category' ? 'Kompetensområde' : 'Kompetens') + '</th><th class="num">Kapacitet</th><th class="num" data-opt="1">Belastat</th><th class="num">Ledigt</th><th>Beläggning</th></tr></thead><tbody>';
    rows.forEach(function (r) {
      var gap = r.capacity < 0.5 && r.loaded > 0.5;
      var gapComp = compMode !== 'category' && String(r.key).indexOf('_gap_') === 0;
      var name = compMode === 'category' ? esc(r.name) : gapComp ? esc(r.name) : C.compRef(r.competence);
      var state = gap ? ' ' + UI.badge('Saknas i teamet', 'crit') : epicMode && r.loadPct > 100.5 ? ' ' + UI.badge('Flaskhals', 'crit') : '';
      main += '<tr><td>' + name + state + '</td><td class="num">' + U.fmtH(r.capacity) + '</td><td class="num">' + U.fmtH(r.loaded) + '</td>' +
        '<td class="num">' + (r.free < -0.5 ? '<span class="crit-text">' + U.fmtSigned(r.free, ' h') + '</span>' : U.fmtH(r.free)) + '</td>' +
        '<td>' + (gap ? '<span class="crit-text small">Ingen i teamet</span>' : UI.bar(r.loadPct)) + '</td></tr>';
    });
    if (!rows.length) main += '<tr><td colspan="5"><div class="empty">Ingen kapacitet i perioden.</div></td></tr>';
    main += '</tbody></table></div></section>';

    main += '<section class="card"><div class="card-head"><div><div class="card-title">Medlemmar</div>' +
      '<div class="card-sub">' + (epicMode
        ? 'Allokering är hur stor del av sin tid personen ger teamet. Beläggning är hur mycket av den tiden som går till beslutat arbete, utifrån personens kompetens.'
        : 'Allokering är hur stor del av sin tid personen ger teamet. Belastning är hur mycket av den tiden som är planerad.') + '</div></div>' +
      UI.btn('Lägg till medlem', 'member-add', { cls: 'btn-sm', data: { id: t.id } }) + '</div>';
    main += '<div class="table-wrap"><table class="tbl"><thead><tr><th>Namn och roll</th><th class="num">Allokering</th>' +
      '<th class="num">Kapacitet</th><th>' + (epicMode ? 'Beläggning' : 'Belastning') + '</th><th data-opt="1">Allokering totalt</th><th data-opt="2">Primära kompetenser</th><th class="actions"><span class="sr-only">Åtgärder</span></th></tr></thead><tbody>';
    /*
     * Varje procent säger vad den är en procent av, i timmar. Förut stod
     * "100 %", "409 h" och "31 %" i tre kolumner utan att något band dem
     * ihop: man såg att Hanna låg på 128 % men inte att det är 57 h för
     * mycket, och timmarna som faktiskt är bokade stod ingenstans. Timmar
     * är appens gemensamma valuta, och då ska de stå där procenten står.
     */
    function stack(value, sub, tone) {
      return '<span class="numstack"><span>' + value + '</span>' +
        (sub ? '<span class="sub' + (tone ? ' ' + tone + '-text' : '') + '">' + sub + '</span>' : '') + '</span>';
    }
    /*
     * 50 % av 409 h ska bli 205 h i kolumnen bredvid. Två saker kan göra
     * att det inte stämmer: personen är överallokerad och får sin tid
     * minskad, eller teamet har avdrag i perioden. Då står talet före,
     * så att man ser både vad allokeringen ger och vad som blev kvar.
     * "minskad" som bricka sa att något hänt, inte hur mycket.
     */
    function capSub(m) {
      var full = (m.workerCap.available * m.tw.allocation) / 100;
      var why = [];
      if (m.scaled) why.push('minskning');
      if (m.capacity < m.gross - 0.5) why.push('avdrag');
      return why.length && m.capacity < full - 0.5 ? U.fmtH(full) + ' före ' + why.join(' och ') : '';
    }
    tc.members.sort(function (a, b) { return b.tw.allocation - a.tw.allocation || U.byName(a.worker, b.worker); }).forEach(function (m) {
      var who = [m.tw.role, m.worker.consultant ? 'Konsult' : m.worker.type === 'ai' ? 'AI' : ''].filter(Boolean).join(' · ');
      var over = m.free < -0.5;
      main += '<tr><td>' + C.workerRef(m.worker, who) + '</td>' +
        /* 50 % av 409 h är 205 h: kedjan från personens egen tid till teamets kapacitet. */
        '<td class="num">' + stack(U.fmtPct(m.tw.allocation), 'av ' + U.fmtH(m.workerCap.available)) + '</td>' +
        /*
         * Brickan "minskad" visas bara när minskningen syns i talen.
         * wc.scale kan ligga strax under 1 av avrundning, och då stod
         * brickan på en rad där 80 % av 409 h är precis 327 h: ett märke
         * som säger att något hänt, utan att något hänt.
         */
        '<td class="num"' + (capSub(m) ? ' title="Minskad eftersom arbetaren är överallokerad"' : '') + '>' +
        stack(U.fmtH(m.capacity) + (capSub(m) ? ' <span class="badge badge-crit">minskad</span>' : ''), capSub(m)) + '</td>' +
        /*
         * Det som går över räknas på de avrundade talen som står på
         * skärmen, inte på de råa. 261,4 h mot 204,5 h skrivs som 261 h
         * och 205 h, och då måste skillnaden stå som 56 h — annars kan
         * man inte dra den själv och raden ser ut att räkna fel.
         */
        '<td>' + stack(UI.bar(m.loadPct),
          over ? U.fmtH(m.loaded) + ' · ' + U.fmtNum(Math.round(m.loaded) - Math.round(m.capacity)) + ' h över' : U.fmtH(m.loaded) + ' belastat',
          over ? 'crit' : '') + '</td>' +
        '<td>' + stack(UI.bar(m.workerCap.allocationPct, { warnAt: 1000, soft: true, title: 'Allokering över alla team och domänroller' }),
          U.fmtH(m.workerCap.committed) + ' av ' + U.fmtH(m.workerCap.available),
          m.workerCap.allocationPct > 100.5 ? 'crit' : '') + '</td>' +
        '<td class="small">' + m.competences.map(C.compRef).join(', ') + '</td>' +
        '<td class="actions">' + UI.iconBtn('edit', 'member-edit', { id: m.tw.id }, 'Ändra ' + m.worker.name) + '</td></tr>';
    });
    if (!tc.members.length) main += '<tr><td colspan="7"><div class="empty">Teamet har inga medlemmar ännu.</div></td></tr>';
    main += '</tbody></table></div></section>';

    main += C.historyCard('teams', t.id);

    /* Högerspalten */
    /* Syftet står som uppdrag under rubriken, så det upprepas inte här. */
    var aside = t.purpose ? '' : UI.asideBlock('Uppdrag', '<p class="aside-text">Inget uppdrag angivet.</p>');
    aside += UI.asideBlock('Teamledare', lead ? C.workerRef(lead, lead.title) : '<div>' + UI.badge('Ej utsedd', 'warn') + '</div>');
    aside += UI.asideBlock('Tillhör', UI.props([
      ['Leveransdomän', C.ddRef(dd)],
      ['Verksamhetsdomän', bd ? C.domainRef(bd) : UI.badge('Saknas', 'warn')],
      ['IT-domän', it ? C.domainRef(it) : UI.badge('Saknas', 'warn')]
    ]));

    var sup = '<div class="aside-list">';
    supportive.forEach(function (x) {
      sup += '<div class="list-item"><div class="grow">' + C.domainRef(x.domain) + '<div class="muted small">' + (x.domain.type === 'it' ? 'IT-domän' : 'Verksamhetsdomän') + '</div></div>' +
        UI.iconBtn('x', 'link-remove', { coll: 'teamDomains', id: x.link.id, msg: x.domain.name + ' kopplas bort från ' + t.name + '.' }, 'Koppla bort ' + x.domain.name, 'danger') + '</div>';
    });
    if (!supportive.length) sup += '<span class="muted small">Inga stödjande domäner.</span>';
    aside += UI.asideBlock('Stödjande domäner', sup + '</div>', UI.iconBtn('plus', 'team-domain-add', { id: t.id }, 'Koppla domän'));

    var sys = e.teamSystems(t.id);
    var sl = '<div class="aside-list">';
    sys.forEach(function (x) {
      sl += '<div class="list-item"><div class="grow">' + C.link('systems:' + x.system.id, x.system.name) + '<div class="muted small">' + (x.link.objective === 'owner' ? 'Ansvarar' : 'Bidrar') + '</div></div>' +
        UI.iconBtn('x', 'link-remove', { coll: 'teamSystems', id: x.link.id, msg: x.system.name + ' kopplas bort från ' + t.name + '.' }, 'Koppla bort ' + x.system.name, 'danger') + '</div>';
    });
    if (!sys.length) sl += '<span class="muted small">Inga system kopplade.</span>';
    aside += UI.asideBlock('System och tjänster', sl + '</div>', UI.iconBtn('plus', 'team-system-add', { id: t.id }, 'Koppla system'));

    var reds = S.db.teamReductions.filter(function (r) { return r.teamId === t.id; }).sort(function (a, b) { return a.from.localeCompare(b.from); });
    var rl = '<div class="aside-list">';
    reds.forEach(function (r) {
      var state = reductionState(r, ctx.period);
      var work = OOSEngine.isWorkReduction(r.type);
      rl += '<div class="list-item' + (state === 'Avslutat' ? ' is-past' : '') + '"><div class="grow">' + esc(r.type) + ' ' + U.fmtPct(r.percent) + (work ? ' ' + UI.badge('Arbete', 'warn') : '') +
        '<div class="muted small">' + U.fmtDate(r.from) + ' – ' + U.fmtDate(r.to) + ' · ' + state + '</div>' + (r.comment ? '<div class="muted small">' + esc(r.comment) + '</div>' : '') +
        (work ? '<button type="button" class="link-btn small" data-action="reduction-to-epic" data-id="' + esc(r.id) + '">Gör om till epik</button>' : '') + '</div>' +
        UI.iconBtn('edit', 'reduction-edit', { id: r.id }, 'Ändra avdrag') + '</div>';
    });
    if (!reds.length) rl += '<span class="muted small">Inga särskilda avdrag.</span>';
    aside += UI.asideBlock('Särskilda avdrag', rl + '</div>', UI.iconBtn('plus', 'reduction-add', { team: t.id }, 'Lägg till avdrag'));

    h += UI.detailLayout(main, aside);
    return h;
  }

  OOS.teamReductionState = reductionState;

  OOS.views.teams = function (ctx) {
    var t = ctx.id ? ctx.e.get('teams', ctx.id) : null;
    return t ? detail(t, ctx) : list(ctx);
  };

  var A = OOS.actions;
  A['team-add'] = function () { C.forms.team(null); };
  A['team-edit'] = function (el) { C.forms.team(S.engine().get('teams', el.dataset.id)); };
  A['team-delete'] = function (el) { C.removeEntity('teams', el.dataset.id, 'teams'); };
  A['team-domain-add'] = function (el) { C.forms.teamDomain(el.dataset.id); };
  A['team-system-add'] = function (el) { C.forms.teamSystem(el.dataset.id); };
  A['member-add'] = function (el) { C.forms.teamMember(el.dataset.id, null); };
  A['member-edit'] = function (el) {
    var tw = S.engine().get('teamWorkers', el.dataset.id);
    C.forms.teamMember(tw.teamId, tw);
  };
  A['reduction-add'] = function (el) { C.forms.teamReduction(null, el.dataset.team); };
  A['reduction-edit'] = function (el) { C.forms.teamReduction(S.engine().get('teamReductions', el.dataset.id)); };
  A['reduction-to-epic'] = function (el) { var r = S.engine().get('teamReductions', el.dataset.id); if (r) C.reductionToEpic(r); };
})();
