from PIL import Image

def remove_black_bg(input_path, output_path, threshold=40):
    try:
        img = Image.open(input_path).convert("RGBA")
        datas = img.getdata()
        
        new_data = []
        for item in datas:
            # Check if pixel is dark
            if item[0] < threshold and item[1] < threshold and item[2] < threshold:
                # Calculate alpha based on how dark it is to feather the edge
                brightness = max(item[0], item[1], item[2])
                alpha = int((brightness / threshold) * 255)
                new_data.append((item[0], item[1], item[2], alpha))
            else:
                new_data.append(item)
                
        img.putdata(new_data)
        img.save(output_path, "PNG")
        print(f"Processed {input_path} to {output_path}")
    except Exception as e:
        print(f"Error processing {input_path}: {e}")

if __name__ == "__main__":
    remove_black_bg('images/gliricidia-hero.png', 'images/gliricidia-hero-bgrm.png')
    remove_black_bg('images/gliricidia-bg.png', 'images/gliricidia-bg-bgrm.png')
