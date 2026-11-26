from PIL import Image
from pathlib import Path

source = Path.home() / "Downloads"
destination = Path("public/icons")

destination.mkdir(parents=True, exist_ok=True)

for file in source.glob("*.icns"):
    try:
        name = file.stem.split("_")[0].lower()
        name = name.replace(" ", "")

        img = Image.open(file)
        img = img.convert("RGBA")
        img.thumbnail((256, 256), Image.Resampling.LANCZOS)

        output = destination / f"{name}.png"
        img.save(output)

        print(f"Converted: {file.name} -> {output}")

    except Exception as e:
        print(f"Failed: {file.name}: {e}")

print("Conversion complete!")