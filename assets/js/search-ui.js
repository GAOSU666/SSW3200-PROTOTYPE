/* Shared search result rendering for Search / Airport Search / University Search */
(function () {
  'use strict';

  var SearchUI = window.SearchUI = {};

  SearchUI.empty = function (title, text, icon) {
    return '<div class="empty"><div class="empty__icon">' + App.icon(icon || 'search', 22) + '</div>' +
      '<div class="empty__title">' + App.esc(title) + '</div>' +
      '<p class="empty__text">' + App.esc(text) + '</p></div>';
  };

  SearchUI.airportCard = function (airport) {
    var selected = App.state.airportId === airport.id;
    return '<button type="button" class="card card--link" data-airport="' + airport.id + '"' +
      ' style="width:100%;text-align:left;display:flex;gap:12px;align-items:flex-start;padding:12px">' +
      '<span class="thumb thumb--' + airport.theme + '" style="width:62px;height:62px;min-height:62px;border-radius:12px;flex:0 0 auto">' +
      App.icon('plane', 22) + '</span>' +
      '<span class="grow">' +
      '<span class="strong" style="display:block;font-size:13.5px;line-height:1.3">' + App.esc(airport.name) + '</span>' +
      '<span class="xs muted" style="display:block;margin-top:3px">' + App.esc(airport.city + ', ' + airport.state) +
      ' · ' + App.esc(airport.code) + '</span>' +
      '<span class="xs muted" style="display:block;margin-top:2px">' + App.esc(airport.terminals.join(' · ')) + '</span>' +
      '</span>' +
      (selected
        ? '<span class="badge badge--ok" style="flex:0 0 auto">Selected</span>'
        : '<span class="list__chevron" style="flex:0 0 auto">' + App.icon('chevronRight', 18) + '</span>') +
      '</button>';
  };

  SearchUI.universityCard = function (uni, campus) {
    var selected = App.state.universityId === uni.id && App.state.campusId === campus.id;
    var multi = uni.campuses.length > 1;
    return '<button type="button" class="card card--link" data-uni="' + uni.id + '"' +
      ' style="width:100%;text-align:left;display:flex;gap:12px;align-items:flex-start;padding:12px">' +
      '<span class="avatar avatar--photo" style="width:46px;height:46px;font-size:12px;flex:0 0 auto">' +
      App.esc(uni.initials) + '</span>' +
      '<span class="grow">' +
      '<span class="strong" style="display:block;font-size:13.5px;line-height:1.3">' + App.esc(uni.name) + '</span>' +
      '<span class="xs muted" style="display:block;margin-top:3px">' + App.esc(campus.name) + ' · ' +
      App.esc(campus.city + ', ' + campus.state) + '</span>' +
      '<span class="xs muted" style="display:block;margin-top:2px">' + App.esc(uni.type) + '</span>' +
      '</span>' +
      (selected
        ? '<span class="badge badge--ok" style="flex:0 0 auto">Selected</span>'
        : '<span class="badge badge--secondary" style="flex:0 0 auto">' + (multi ? 'Choose campus' : 'View') + '</span>') +
      '</button>';
  };

  SearchUI.renderAirports = function (container, query, onPick) {
    var results = App.searchAirports(query);
    if (!results.length) {
      container.innerHTML = SearchUI.empty('No airports found', 'Try a different airport name, city, terminal or airport code.', 'plane');
      return;
    }
    container.innerHTML = '<div class="stack stack--10">' + results.map(SearchUI.airportCard).join('') + '</div>';
    container.querySelectorAll('[data-airport]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (typeof onPick === 'function') onPick(btn.getAttribute('data-airport'));
      });
    });
  };

  SearchUI.renderUniversities = function (container, query, onPick) {
    var rows = App.searchUniversities(query);
    if (!rows.length) {
      container.innerHTML = SearchUI.empty('No universities found', 'Try the university name, short name, campus or city.', 'cap');
      return;
    }
    container.innerHTML = '<div class="stack stack--10">' + rows.map(function (row) {
      return SearchUI.universityCard(row.uni, row.campus);
    }).join('') + '</div>';
    container.querySelectorAll('[data-uni]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var uni = window.UNIVERSITIES.filter(function (u) { return u.id === btn.getAttribute('data-uni'); })[0];
        if (typeof onPick === 'function' && uni) onPick(uni);
      });
    });
  };

  SearchUI.bindSearchInput = function (input, render) {
    var wrap = input.closest('.search-bar');
    var clear = wrap ? wrap.querySelector('.search-bar__clear') : null;
    function update() {
      if (wrap) wrap.classList.toggle('has-value', input.value.length > 0);
      render(input.value);
    }
    input.addEventListener('input', update);
    if (clear) {
      clear.addEventListener('click', function () {
        input.value = '';
        input.focus();
        update();
      });
    }
    update();
  };
})();
