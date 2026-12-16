---
# ─────────────────────────────────────────────────────────────────────────
# MODELO DE SERVIÇO
# 1. Copie esta pasta inteira e mude o nome da cópia para o endereço do
#    serviço (só minúsculas, números e hífenes, sem acentos), por exemplo:
#    reparacao-de-compressores  →  eletrel.pt/servicos/reparacao-de-compressores/
#    (ou corra:  npm run novo-servico -- "Reparação de compressores")
# 2. Preencha os campos abaixo.
# 3. Coloque os logótipos das marcas em  marcas/  e as fotografias em  fotos/
# Pastas cujo nome começa por "_" (como esta) NÃO aparecem no site.
# ─────────────────────────────────────────────────────────────────────────
titulo: "Nome completo do serviço"
tituloCurto: "Nome curto"            # aparece no rodapé e no menu de serviços
categoria: equipamentos              # bobinagem | equipamentos | industria
ordem: 9                             # posição dentro da categoria (1, 2, 3…)
icone: tools                         # motor | brake | pump | generator | washer | drill | maintenance | advice | tools | bolt | coil | factory
resumo: "Uma frase que resume o serviço (aparece nos cartões e no topo da página)."
exemplos:                            # opcional: apague se não precisar
  - "Exemplo 1"
  - "Exemplo 2"
caracteristicas:
  - "Característica 1"
  - "Característica 2"
beneficios:
  - "Benefício 1"
  - "Benefício 2"
seoTitulo: "Título para o Google (até ~60 caracteres)"
seoDescricao: "Descrição para o Google (até ~155 caracteres)."
provisorio: false                    # true = mostra a etiqueta "Texto proposto — validar"
---

Primeiro parágrafo da descrição do serviço (aparece em destaque).

Segundo parágrafo. Pode escrever quantos parágrafos quiser, separados por uma linha em branco.
