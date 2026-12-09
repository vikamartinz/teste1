
(function () {
  const KEY = 'ghibli_auth', USERS = 'ghibli_users';

  function store(kind) {
    try { const s = window[kind]; s.setItem('__t', '1'); s.removeItem('__t'); return s; } catch (e) { return null; }
  }
  const session = store('sessionStorage'), local = store('localStorage');

  function read(s) { try { return s && JSON.parse(s.getItem(KEY)); } catch (e) { return null; } }
  function current() { return read(session) || read(local); }

  function registered() {
    try { return JSON.parse(local.getItem(USERS)) || []; } catch (e) { return []; }
  }
  function allUsers() {
    const base = (window.LOGIN && window.LOGIN.users) || [];
    return base.concat(registered());
  }

  window.Auth = {
    available: !!(session || local),
    isLoggedIn: () => !!current(),
    user: () => (current() || {}).user,
    check(user, pass) {
      return allUsers().some(u => u.user.toLowerCase() === user.toLowerCase() && u.pass === pass);
    },
    exists: user => allUsers().some(u => u.user.toLowerCase() === user.toLowerCase()),
    register(user, pass) {
      if (!local) return false;
      const list = registered(); list.push({ user, pass });
      try { local.setItem(USERS, JSON.stringify(list)); return true; } catch (e) { return false; }
    },
    login(user, remember) {
      const data = JSON.stringify({ user, at: Date.now() });
      try { (remember && local ? local : session || local).setItem(KEY, data); } catch (e) {}
    },
    logout() {
      try { session && session.removeItem(KEY); local && local.removeItem(KEY); } catch (e) {}
    },
    
    guard() {
      if (!this.available) return;               
      const m = location.pathname.match(/(davi|lorena)-(\d)\.html$/);
      if (m && !this.isLoggedIn()) {
        location.replace('./login.html?for=' + m[1]);
      }
    }
  };
})();
