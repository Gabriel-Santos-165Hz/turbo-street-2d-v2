# Turbo Street 2D

Estrutura completa do jogo com:
- `index.html` (1 arquivo)
- `css/` (5 arquivos, com botões mobile ampliados)
- `js/` (10 arquivos)
- `server/` (12 arquivos Python + banco de dados SQLite)

## Como rodar o backend Python
```bash
pip install -r requirements.txt
python server/init_db.py
uvicorn server.app:app --reload --port 8000
```

## Como rodar o jogo (Frontend)
Abra `index.html` diretamente no navegador (PC ou Mobile) ou use a extensão Live Server do VS Code.
