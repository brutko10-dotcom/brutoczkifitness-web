// Kapcsolat a Stripe-pal. A próbaváltozat csak próbakulcsot fogad el, éles kulccsal el sem indul a fizetés.
const kodol = new TextEncoder();
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');

export async function hivas(env, ut, adat, egyszeri) {
  if (!/^(sk|rk)_test_/.test(env.STRIPE_KULCS || '')) throw new Error('A próbaváltozat csak Stripe próbakulccsal működik.');
  const fej = { Authorization: `Bearer ${env.STRIPE_KULCS}`, 'Content-Type': 'application/x-www-form-urlencoded' };
  if (egyszeri) fej['Idempotency-Key'] = egyszeri;
  const r = await fetch((env.STRIPE_CIM || 'https://api.stripe.com') + ut, { method: adat ? 'POST' : 'GET', headers: fej, body: adat ? new URLSearchParams(adat) : undefined, signal: AbortSignal.timeout(15000) });
  const j = await r.json();
  if (!r.ok) throw Object.assign(new Error('Stripe: ' + (j.error?.decline_code || j.error?.code || r.status)), { kartya: j.error?.type === 'card_error' });
  return j;
}

// resz: 1 = az első részlet, ekkor a kártyát is elmentjük a másodikhoz; 2 = a vendég maga fizeti a másodikat.
export async function fizetooldal(env, m, t, honnan, { resz = 0, osszeg = m.osszeg, lejar, kulcs = '', szoveg } = {}) {
  const p = {
    mode: t.havi ? 'subscription' : 'payment', locale: 'hu', customer_email: m.email, client_reference_id: m.kulcs,
    'payment_method_types[0]': 'card', 'wallet_options[link][display]': 'never', 'metadata[kulcs]': m.kulcs,
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'huf',
    'line_items[0][price_data][unit_amount]': String(osszeg * 100), // a Stripe a forintot is két tizedessel várja
    'line_items[0][price_data][product_data][name]': t.nev + (resz ? `, ${resz}. részlet` : ''),
    success_url: `${honnan}/fizetes-kesz/?rendeles=${m.kulcs}`,
    cancel_url: resz === 2 ? `${honnan}/fizetes-kesz/?rendeles=${m.kulcs}` : `${honnan}/megrendeles/?csomag=${t.kod}`,
  };
  if (t.havi) {
    p['line_items[0][price_data][recurring][interval]'] = 'month';
    p['subscription_data[metadata][kulcs]'] = m.kulcs;
  } else p['payment_intent_data[metadata][kulcs]'] = m.kulcs;
  if (resz) p['metadata[reszlet]'] = String(resz);
  if (resz === 1) Object.assign(p, { customer_creation: 'always', 'payment_intent_data[setup_future_usage]': 'off_session', 'custom_text[submit][message]': szoveg });
  if (lejar) p.expires_at = String(lejar);
  const s = await hivas(env, '/v1/checkout/sessions', p, 'rendeles-' + m.kulcs + (resz === 2 ? '-2-' + kulcs : ''));
  if (s.livemode || !/^https:\/\//.test(s.url)) throw new Error('Váratlan válasz a Stripe-tól.');
  return s.url;
}

// Csak azt az értesítést hisszük el, amelyiket a Stripe a közös titokkal írt alá, öt percnél nem régebben.
export async function hiteles(titok, fejlec, torzs, most = Date.now()) {
  if (!titok) return false;
  const reszek = String(fejlec || '').split(',').map((x) => x.split('='));
  const ido = reszek.find(([k]) => k === 't')?.[1];
  if (!/^\d+$/.test(ido || '') || Math.abs(most / 1000 - ido) > 300) return false;
  const kulcs = await crypto.subtle.importKey('raw', kodol.encode(titok), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const vart = hex(await crypto.subtle.sign('HMAC', kulcs, kodol.encode(`${ido}.${torzs}`)));
  return reszek.some(([k, v]) => {
    if (k !== 'v1' || v?.length !== vart.length) return false;
    let d = 0;
    for (let i = 0; i < vart.length; i++) d |= v.charCodeAt(i) ^ vart.charCodeAt(i);
    return d === 0;
  });
}
