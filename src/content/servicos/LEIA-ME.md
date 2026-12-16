# Serviços do site

Cada pasta aqui é **um serviço** e uma página do site (`/servicos/<nome-da-pasta>/`).

```
nome-do-servico/
  servico.md   ← textos do serviço (título, resumo, características…)
  marcas/      ← logótipos das marcas (PNG com fundo transparente ou SVG)
  fotos/       ← fotografias da Eletrel a fazer este serviço (JPG)
```

## Fotografias e logótipos
- Basta largar os ficheiros na pasta certa e voltar a gerar o site (`npm run build`).
- Formatos: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.svg` (só logótipos).
- **O nome do ficheiro é usado como texto alternativo** (acessibilidade e Google):
  - marcas: `bosch.png` → “Bosch”, `grundfos.svg` → “Grundfos”
  - fotos: `rebobinagem-motor-trifasico.jpg` → “Rebobinagem motor trifasico”
- **Ordem:** alfabética pelo nome. Para escolher a ordem, comece por números:
  `01-estator.jpg`, `02-ensaio.jpg` (os números não aparecem no texto).
- A **primeira fotografia** também é usada ao lado da descrição do serviço.
- As fotos são otimizadas automaticamente (podem vir diretamente do telemóvel),
  mas evite ficheiros acima de ~10 MB.
- Pasta vazia → a secção correspondente não aparece no site.

## Adicionar um serviço novo
1. `npm run novo-servico -- "Nome do serviço"` (ou copiar a pasta `_modelo` e mudar o nome).
2. Editar o `servico.md` da nova pasta.
3. Pôr logótipos em `marcas/` e fotos em `fotos/`.
4. `npm run build` e enviar a pasta `dist/` para o alojamento (ver `DEPLOY.md`).

O serviço aparece sozinho na página Serviços, no rodapé, no formulário de contacto
(lista de assuntos), no mapa do site e nos dados para o Google.

## Esconder ou remover um serviço
- Esconder: pôr `_` no início do nome da pasta (ex.: `_geradores`).
- Remover: apagar a pasta.
