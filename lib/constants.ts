export const BASE_PATH = '/alunos';

/**
 * Prefixa um caminho de asset público com o basePath configurado.
 * Necessário porque next/image com `unoptimized: true` não aplica
 * o basePath automaticamente em arquivos de /public/.
 */
export const asset = (path: string): string => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
};

export const WEBHOOK_URL =
  'https://hook.us1.make.com/bw3x5ym5hmc985bidadn48ioahz5t3ji';

export const GTM_ID = 'GTM-5XSPKNNX';

export const CIDADE = 'Curitiba';

export const CTA_TEXT = 'Quero me tornar um aluno';
