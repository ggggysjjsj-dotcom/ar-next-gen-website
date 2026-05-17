import sys
from rembg import remove
from PIL import Image
import os

def remove_bg(input_path, output_path):
    print(f"Processing {input_path}...")
    try:
        if not os.path.exists(input_path):
            print(f"File not found: {input_path}")
            return
        input_image = Image.open(input_path)
        output_image = remove(input_image)
        output_image.save(output_path)
        print(f"Saved to {output_path}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    remove_bg("images/gliricidia-hero.png", "images/gliricidia-hero-bgrm.png")
    remove_bg("images/gliricidia-bg.png", "images/gliricidia-bg-bgrm.png")
