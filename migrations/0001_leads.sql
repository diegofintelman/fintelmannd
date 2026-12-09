-- Leads do formulário do Raio-X (src/lib/leads.ts cria a mesma tabela se ela não existir).
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  criado_em TEXT NOT NULL,
  formulario TEXT NOT NULL,
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  empresa TEXT,
  site TEXT,
  nota INTEGER,
  falhas TEXT,
  origem TEXT,
  pagina TEXT,
  pais TEXT,
  consentimento TEXT,
  navegador TEXT
);
