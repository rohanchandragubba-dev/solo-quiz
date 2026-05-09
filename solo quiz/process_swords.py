from PIL import Image, ImageFilter

def process_image(input_path, output_path):
    # Open the image and convert to RGBA
    img = Image.open(input_path).convert("RGBA")
    
    # Upscale for "4k quality" effect (resize to 512x512 with high quality resampling)
    img = img.resize((512, 512), resample=Image.Resampling.LANCZOS)
    
    # Optional: Sharpen slightly
    img = img.filter(ImageFilter.UnsharpMask(radius=2, percent=150, threshold=3))

    datas = img.getdata()
    newData = []
    
    # Make white background transparent.
    # The image has a white background, so we map near-white pixels to transparent.
    for item in datas:
        # Check if the pixel is white or very close to white
        if item[0] > 230 and item[1] > 230 and item[2] > 230:
            newData.append((255, 255, 255, 0)) # Fully transparent
        else:
            newData.append(item)
            
    img.putdata(newData)
    img.save(output_path, "PNG")

if __name__ == "__main__":
    input_file = r"C:\Users\G Uday Chandra\.gemini\antigravity\brain\17aed306-66d6-4ba0-a889-dae9e768859e\media__1776685061544.png"
    output_file = r"c:\Users\G Uday Chandra\OneDrive\Documents\solo quiz\images\blood-swords.png"
    process_image(input_file, output_file)
