# Como editar os tratamentos

Tudo sobre os tratamentos fica em **`conteudo/tratamentos.json`**. Edite pelo próprio GitHub (ícone de lápis) e salve no `main`: o site publica sozinho em ~1 min.

## Campos de cada tratamento

| Campo | O que é |
|---|---|
| `slug` | Endereço da página. Ex.: `toxina-botulinica` → `/tratamentos/toxina-botulinica`. Só letras minúsculas, números e hífen. |
| `titulo` | Nome do tratamento. |
| `categoria` | Área (vira uma aba na página Tratamentos). Use sempre o mesmo texto para agrupar. |
| `resumo` | Frase curta que aparece nos cards. |
| `descricao` | Texto da página do tratamento. |
| `foto` | Nome do arquivo em `public/fotos/` (ex.: `toxina.jpg`) ou um link `https://...`. |
| `antesDepois` | Lista de comparações antes × depois (pode ficar vazia: `[]`). |

## Antes e depois

1. Coloque as fotos em `public/fotos/` (ex.: `toxina-antes-1.jpg` e `toxina-depois-1.jpg`).
2. Use fotos com o **mesmo enquadramento e o mesmo tamanho**, para a comparação alinhar.
3. Preencha assim:

```json
"antesDepois": [
  {
    "antes": "toxina-antes-1.jpg",
    "depois": "toxina-depois-1.jpg",
    "legenda": "Resultado após 15 dias"
  }
]
```

Para mais de um caso, separe por vírgula: `[ { ... }, { ... } ]`. Enquanto a lista estiver vazia, a seção de antes e depois não aparece.

> Publique apenas imagens com autorização por escrito da paciente e dentro das regras do CFM para divulgação de resultados.

## Adicionar um tratamento novo

Copie um bloco inteiro `{ ... }`, cole depois do último (com uma vírgula entre eles) e troque os campos. Atenção às vírgulas e aspas: se o JSON ficar inválido, o site não publica (o GitHub Actions mostra o erro em vermelho).
