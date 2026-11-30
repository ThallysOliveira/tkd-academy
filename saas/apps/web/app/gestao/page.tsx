import { cookies } from 'next/headers';
import { config } from './access';
import { login, logout } from './actions';

type Membership = { role: string; academy: { id: string; name: string } };

export default async function Management({ searchParams }: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const settings = config();
  const token = (await cookies()).get('tkd_access')?.value;
  let memberships: Membership[] | undefined;
  let message = (await searchParams).erro ? 'O acesso não foi concluído. Tente entrar novamente.' : '';
  if (!settings) message = 'O acesso aguarda a configuração da academia.';
  if (settings && token) {
    try {
      const response = await fetch(settings.api + '/v1/academies', { cache: 'no-store',
        headers: { Authorization: 'Bearer ' + token }, redirect: 'error', signal: AbortSignal.timeout(10000) });
      if (response.ok) memberships = await response.json();
      else if (response.status === 401) message = 'Sua sessão expirou. Entre novamente.';
      else throw new Error();
    } catch { message = 'Não foi possível carregar as academias. Tente novamente.'; }
  }
  return <main className="mx-auto max-w-3xl px-6 py-12">
    <p className="font-semibold">TKD Academy Gestão</p>
    <h1 className="my-6 text-4xl font-bold">Minhas academias</h1>
    {message && <p role="status" className="mb-5">{message}</p>}
    {memberships && (memberships.length ? <ul className="space-y-3">{memberships.map(m =>
      <li key={m.academy.id} className="rounded-xl border bg-white p-5"><strong>{m.academy.name}</strong></li>
    )}</ul> : <p>Sua conta ainda não está vinculada a uma academia.</p>)}
    {settings && !memberships && <form action={login}><button className="rounded-xl bg-[#14243b] px-5 py-3 font-bold text-white">Entrar na plataforma</button></form>}
    {token && <form action={logout}><button className="mt-6 underline">Sair do painel</button></form>}
  </main>;
}
