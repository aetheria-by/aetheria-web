# Aetheria na web

Astronomia no navegador, feita para computador: sala de aula, laboratório
e quintal. Carta do céu com o mouse, roteiro da noite, Lua, Sol e
planetas, eventos e eclipses, Estudos com 52 verbetes e 23
representações animadas, ferramentas e laboratórios para professor e
aluno — calculadoras, diário de observação, ficha de aula imprimível
com chave de respostas, quiz, glossário e tabelas em CSV.

Gratuito, sem conta, sem e-mail, sem anúncio e sem analytics. Todo o
cálculo roda no navegador. Dados pessoais ficam na máquina; só saem
consultas necessárias, com coordenadas arredondadas a duas casas
decimais, e as imagens de Estudos (NASA, ESA/ESO, Wikimedia) quando há
rede. O diário de observação fica guardado só no navegador.

Seis idiomas: Português, Italiano, Russo, Scots, English, Català.

## Abrir

O `index.html` é um arquivo único e completo: abrir no navegador, ou
servir esta pasta com qualquer servidor estático. As fontes ao lado
(`app.js`, `tools.js`, `labs.js`, `teacher.js` e os catálogos) são o
código do site; `build-preview.py` gera o arquivo único a partir
delas e das fotos. Testes: `node tests.js`.

Aplicativo Android: https://github.com/aetheria-by/aetheria
