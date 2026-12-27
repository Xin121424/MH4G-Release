const R122 = (() => {
    const [pools, edges, fixed, levels, explore, pig, del, food] = content122;
    const num = k => +k.slice(1), img = k => '<img width=28 src="' + D[k].pic + '">', row = k => Q52.compact(k);
    const header = (name, sub) => '<header><button onclick="history.back()">‹ 返回</button><h1>' + name + '</h1>' + sub + '</header>';
    const qty = n => '<qty-num class=pairQtyR2>×<qty-value>' + n + '</qty-value></qty-num>';
    const links = id => '<button class=row onclick="go(&quot;delivery' + id + '&quot;)"><span>' + del[id][0] + '<small>' + del[id][1] + ' 旅团点</small></span></button>';
    function donation(id) {
        let [title, points, need, bonus, qs, min, prior, story, other] = del[id];
        let it = ([n, q]) => '<button class=row onclick="go(&quot;i' + n + '&quot;)">' + img('i' + n) + '<span style="flex:1">' + esc(D['i' + n].n) + '</span><strong>' + qty(q) + '</strong></button>';
        let after = del.flatMap((d, j) => d[6] === id ? [links(j)] : []);
        return header(title, '缴纳委托') + '<main class=mh><h3>缴纳内容</h3><article><div class=group122>旅团点　' + points + '</div>' + need.map(it).join('') + '</article><h3>回礼</h3><article>' + it(bonus) + '</article><h3>关联条件</h3><article>' + (prior !== null ? '<div class=group122>已缴纳</div>' + links(prior) : '') + (story ? '<div class=group122>完成后推进剧情</div>' + row('q' + story) : '') + (qs.length ? '<div class=group122>' + (min === qs.length ? '全部完成' : '至少完成 ' + min + ' 项') + '</div>' + qs.map(q => row('q' + q)).join('') : '') + '</article>' + (after.length ? '<h3>后续委托</h3><article>' + after.join('') + '</article>' : '') + '</main>';
    }
    function related(k) { let a = del.flatMap((d, j) => { let role = k[0] === 'q' ? d[4].includes(num(k)) ? '关联任务' : d[7] === num(k) ? '剧情进度' : '' : d[2].some(x => x[0] === num(k)) ? '缴纳材料' : d[3][0] === num(k) ? '回礼' : ''; return role ? ['<div class=group122>' + role + '</div>' + links(j)] : []; }); return a.length ? '<main class=mh><h3>缴纳委托</h3><article>' + a.join('') + '</article></main>' : ''; }
    function requirements(id) {
        let e = edges.filter(x => x[0] === id), keys = [...new Set(e.map(x => x[3] + '.' + x[2]))];
        return keys.map((g, j) => {
            let list = e.filter(x => x[3] + '.' + x[2] === g);
            return '<div class=group122>' + (keys.length > 1 ? '条件 ' + (j + 1) + ' · ' : '') + (list.length > 1 ? '任选一项' : '必做') + '</div>' + list.map(x => row('q' + x[1])).join('');
        }).join('');
    }
    function chain(id) {
        const next = [...new Set(edges.filter(x => x[1] === id).map(x => x[0]))], pre = requirements(id);
        return (pre ? '<details open><summary>前置任务</summary><article>' + pre + '</article></details>' : '') + (next.length ? '<details open><summary>后续任务 · ' + next.length + '</summary>' + next.map(n => '<article>' + row('q' + n) + '<details open><summary>前置任务</summary>' + requirements(n) + '</details></article>').join('') + '</details>' : '');
    }
    const categories = ['肉类', '鱼类', '谷物', '蔬菜', '乳制品', '酒'];
    function foodLinks(k) {
        const matches = food.filter(([cat, op, q, id]) => q != null ? 'q' + q === k : 'delivery' + id === k);
        return matches.length ? '<h3>食材</h3><article>' + matches.map(([cat, op]) => '<button class=row onclick="go(&quot;meal' + (cat - 69) + '&quot;)">' + categories[cat - 69] + (op === 'unlock' ? '开放' : '升级') + '</button>').join('') + '</article>' : '';
    }
    let pending = null;
    function jump(j) { pending = dest[j]; go('l20'); }
    let dest = [];
    function treeRows(k) {
        dest = [];
        let i = num(k), html = '', seen = new Set();
        function add(text, state) {
            if (seen.has(text))
                return;
            seen.add(text);
            html += '<button class=row onclick="R122.jump(' + dest.push(state) + '-1)">' + text + '</button>';
        }
        if (k[0] === 'q') {
            if (fixed.some(x => x[0] === i))
                add('固定任务 · ' + D[k].n, { mode: 2, fix: i });
        }
        else {
            const ranks = ['LR', 'HR', 'G'], titles = ['下位', '上位', 'G位'], types = ['', 'Gather', 'Fish', 'Mine', 'Bug'];
            const items = pools.filter(x => typeof x[0] === 'string' && x[5][i]);
            for (const [res, , area, method] of items) {
                const state = { a: area, m: [types.indexOf(method)], query: D[k].n }, suffix = ' · ' + area + ' · ' + ['', '采集', '钓鱼', '采矿', '捕虫'][types.indexOf(method)];
                for (const [r, rare, resource] of explore)
                    if (res === resource) {
                        let t = ranks.indexOf(r);
                        add('探索 · ' + titles[t] + (r === 'LR' ? (rare ? '稀有' : '普通') : '') + suffix, { ...state, mode: 0, r: t + 1, rare });
                    }
                for (const [lo, hi, resource] of levels)
                    if (res === resource)
                        add('公会任务 Lv. ' + lo + '～' + hi + suffix, { ...state, mode: 1, level: lo });
                for (const [q, resource] of fixed)
                    if (res === resource)
                        add('固定任务 · ' + D['q' + q].n + suffix, { ...state, mode: 2, fix: q });
            }
            for (const [r, rare, idx, id] of pig)
                if (id === i)
                    add('噗吱猪 · ' + titles[ranks.indexOf(r)] + (rare ? '稀有' : '普通'), { mode: 3, r: ranks.indexOf(r) + 1, rare });
        }
        return html ? '<details ' + (k[0] === 'q' ? 'open' : '') + '><summary>未知树海 · ' + dest.length + '</summary><article>' + html + '</article></details>' : '';
    }
    function decorate(k) {
        if (/^m\d+$/.test(k)) {
            let h = app.querySelector('header h1');
            if (h && D[k].pic)
                h.innerHTML = '<img class=monster122 src="' + D[k].pic + '">' + h.innerHTML;
        }
        if (!/^[qi]\d+$/.test(k) || !D[k])
            return;
        const host = app.querySelector(k[0] === 'q' ? '#quest522 main' : '#i561') || app.querySelector('main');
        if (!host)
            return;
        let txt = (k[0] === 'q' ? chain(num(k)) : '') + treeRows(k) + related(k) + foodLinks(k);
        if (k === 'i1342' || k === 'i1343')
            txt += '<h3>用餐奖励</h3><article><div class=group122>' + (k === 'i1342' ? '每用餐 10 次可获得 1 张餐饮券' : '每用餐 10 次，有较低概率获得高级餐饮券') + '</div></article>';
        if (txt)
            host.insertAdjacentHTML('beforeend', '<div class="mh extra122">' + txt + '</div>');
    }
    const switches = (names, urls, index) => '<div class="tabs522 switch122">' + names.map((n, i) => '<button aria-pressed="' + (index === i) + '" onclick="R122.swap(&quot;' + urls[i] + '&quot;)">' + n + '</button>').join('') + '</div>';
    function swap(k) { if (location.hash === '#' + k)
        return; history.replaceState(null, '', '#' + k); render(); }
    function board(top, badge) {
        top = top.replace('<b>徽章</b>', '<b>委托与徽章</b>') + switches(['缴纳委托', '徽章'], ['list-u', 'badges'], +badge);
        if (badge) {
            badges97.page(top);
            let root = document.querySelector('.badges97');
            root.style.height = 'calc(100dvh - ' + root.offsetTop + 'px)';
        }
        else
            app.innerHTML = top + '<main class=mh><article>' + del.map((x, i) => links(i)).join('') + '</article></main>';
    }
    let frame;
    function meal(k) {
        app.innerHTML = '';
        const enter = () => { var _a; let w = frame.contentWindow; w.document.documentElement.dataset.hue = document.documentElement.dataset.hue; if (k.length === 5)
            (_a = w.ingredient122) === null || _a === void 0 ? void 0 : _a.call(w, +k[4]); };
        if (!frame) {
            frame = document.createElement('iframe');
            frame.id = 'meal122';
            frame.title = '猫饭';
            frame.onload = enter;
            frame.srcdoc = mealHTML122;
            document.body.append(frame);
        }
        else {
            frame.hidden = false;
            enter();
        }
    }
    addEventListener('message', e => {
        var _a, _b;
        if (!frame || frame.hidden || e.source !== frame.contentWindow)
            return;
        let k = (_a = e.data) === null || _a === void 0 ? void 0 : _a.mealTarget;
        if ((_b = e.data) === null || _b === void 0 ? void 0 : _b.mealExit)
            history.back();
        else if (typeof k === 'string' && /^(q\d+|i134[23]|delivery[135])$/.test(k))
            go(k);
    });
    function route(k) {
        if (frame)
            frame.hidden = true;
        if (/^meal[0-5]?$/.test(k)) {
            meal(k);
            return true;
        }
        if (/^delivery\d$/.test(k)) {
            app.innerHTML = donation(+k.slice(-1)) + '<main class=mh>' + foodLinks(k) + '</main>';
            return true;
        }
        if (k === 'badges') {
            listPage('u');
            return true;
        }
        return false;
    }
    return { route, board, decorate, swap, jump, take() { let p = pending; pending = null; return p; }, back() { var _a, _b; return frame && !frame.hidden && ((_b = (_a = frame.contentWindow).backMeal) === null || _b === void 0 ? void 0 : _b.call(_a)); }, cat(t) { return switches(['武器', '防具'], ['list-b', 'list-c'], +(t === 'c')); } };
})();
