// Mounts Privy's login (email, Google, X) and exposes a tiny API to the plain-JS site:
// window.SLPrivy = { ready, authenticated, user, login(), logout(), getAccessToken() }
// and fires a 'privy:state' event whenever login state changes.
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { PrivyProvider, usePrivy } from '@privy-io/react-auth';

const cfg = window.SL_CONFIG || {};

function displayName(u) {
  if (!u) return null;
  return u.twitter?.username || u.google?.name || (u.email?.address || u.google?.email || '').split('@')[0] || null;
}

function Bridge() {
  const p = usePrivy();
  useEffect(() => {
    window.SLPrivy = {
      ready: p.ready, authenticated: p.authenticated, user: p.user, name: displayName(p.user),
      login: p.login, logout: p.logout, getAccessToken: p.getAccessToken,
    };
    window.dispatchEvent(new CustomEvent('privy:state', { detail: { ready: p.ready, authenticated: p.authenticated } }));
  }, [p.ready, p.authenticated, p.user]);
  return null;
}

function mount() {
  if (!cfg.privyAppId || /PASTE/i.test(cfg.privyAppId)) {
    window.SLPrivy = { ready: true, missing: true };
    window.dispatchEvent(new CustomEvent('privy:state', { detail: { ready: true, missing: true } }));
    return;
  }
  const el = document.createElement('div');
  document.body.appendChild(el);
  createRoot(el).render(
    <PrivyProvider
      appId={cfg.privyAppId}
      config={{
        loginMethods: ['email', 'google', 'twitter'],
        appearance: { theme: 'dark', accentColor: '#ff8fb1', logo: cfg.logo, landingHeader: 'Log in to Stark Liquid', showWalletLoginFirst: false },
        embeddedWallets: { ethereum: { createOnLogin: 'off' }, solana: { createOnLogin: 'off' } },
      }}
    >
      <Bridge />
    </PrivyProvider>
  );
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
