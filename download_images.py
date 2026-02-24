import os
import requests
import shutil

# List of reliable URLs. 
# We will use a mix of Wikimedia (public domain), GitHub user content, and specific Tenor media that is often accessible.
# If these fail, we will generate a placeholder image.

images_to_download = {
    "cute-cat.gif": [
        "https://media1.tenor.com/m/m1mC33m3f8IAAAAC/cat-cute.gif", # Trying the specific media1 subdomain again with headers
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Cat_August_2010-4.jpg/1200px-Cat_August_2010-4.jpg" # Fallback to a cute static cat if gif fails
    ],
    "shocked-cat.gif": [
        "https://media1.tenor.com/m/Eqb5n3_3ly0AAAAC/cat-shocked.gif",
        "https://i.pinimg.com/originals/f8/f4/1f/f8f41f7e0297645f7c3248316dfc6439.jpg" # Static shocked cat
    ],
    "crying-cat.gif": [
        "https://media1.tenor.com/m/K2s4YP_t9rAAAAAC/cat-crying.gif",
        "https://i.pinimg.com/564x/5f/57/0d/5f570d10522105151522201314643034.jpg" # Static crying cat
    ],
    "sad-cat.gif": [
        "https://media1.tenor.com/m/ivKAg1C1mGgxAAAA/cat-sad.gif",
        "https://i.pinimg.com/564x/27/df/57/27df57147b3047240411231336453711.jpg" # Static sad cat
    ],
    "cat-love.gif": [
        "https://media1.tenor.com/m/7aKkGec_dbsAAAAC/cat-love.gif",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Cat03.jpg/1200px-Cat03.jpg" # Static love cat
    ]
}

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
    'Referer': 'https://google.com'
}

os.makedirs("images", exist_ok=True)

def download_file(url, filename):
    try:
        print(f"Attempting to download {filename} from {url}...")
        response = requests.get(url, headers=headers, stream=True, timeout=10)
        response.raise_for_status()
        
        # Check if content type is actually an image
        content_type = response.headers.get('Content-Type', '')
        if 'image' not in content_type and 'application/octet-stream' not in content_type:
            print(f"Skipping {url} - invalid content type: {content_type}")
            return False
            
        file_path = os.path.join("images", filename)
        with open(file_path, 'wb') as f:
            response.raw.decode_content = True
            shutil.copyfileobj(response.raw, f)
        
        # Verify file size > 1KB to ensure it's not a tiny error file
        if os.path.getsize(file_path) < 1024:
            print(f"File {filename} is too small, likely an error.")
            os.remove(file_path)
            return False
            
        print(f"Successfully downloaded {filename}")
        return True
    except Exception as e:
        print(f"Error downloading {filename} from {url}: {e}")
        return False

for name, urls in images_to_download.items():
    success = False
    for url in urls:
        if download_file(url, name):
            success = True
            break
    
    if not success:
        print(f"FAILED to download any image for {name}!")
