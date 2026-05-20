import shutil
import os
from pathlib import Path

src_root = r"c:\Users\Shamira\Turistei\turestei\Downloads\Turistei-main\Turistei-main"
dst_root = r"c:\Users\Shamira\Turistei\turestei"

# Criar pastas
for folder in ["src", "src/components", "public"]:
    Path(f"{dst_root}/{folder}").mkdir(parents=True, exist_ok=True)

# Copiar arquivos fonte
for file in ["index.html", "vite.config.ts", "tsconfig.json", ".gitignore"]:
    src = f"{src_root}/{file}"
    dst = f"{dst_root}/{file}"
    if os.path.exists(src):
        shutil.copy2(src, dst)
        print(f"✓ {file}")

# Copiar src
for file in ["main.tsx", "App.tsx", "types.ts", "data.ts", "index.css", "chatbot.ts"]:
    src = f"{src_root}/src/{file}"
    dst = f"{dst_root}/src/{file}"
    if os.path.exists(src):
        shutil.copy2(src, dst)
        print(f"✓ src/{file}")

# Copiar componentes
for file in os.listdir(f"{src_root}/src/components"):
    if file.endswith(".tsx"):
        src = f"{src_root}/src/components/{file}"
        dst = f"{dst_root}/src/components/{file}"
        shutil.copy2(src, dst)
        print(f"✓ src/components/{file}")

print("\n✅ Todos os arquivos copiados!")
