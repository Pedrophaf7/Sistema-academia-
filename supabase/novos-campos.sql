-- Melhorias: novos dados do aluno
-- Rode este código no SQL Editor do Supabase (só uma vez)

ALTER TABLE alunos_academia
    ADD COLUMN telefone VARCHAR(20),
    ADD COLUMN data_nascimento DATE,
    ADD COLUMN observacao TEXT;

-- Avisa a API do Supabase que a tabela mudou
NOTIFY pgrst, 'reload schema';
