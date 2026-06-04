# Image Background Remover

A web app that removes the background from any image instantly using AI.
Built with Python (Flask) on the backend and HTML, CSS, JavaScript on the frontend.

<img width="800" height="407" alt="1780416619267" src="https://github.com/user-attachments/assets/8493c3c0-f1b7-47aa-be2b-3dd7f38142bb" />
<img width="800" height="461" alt="1780416623318" src="https://github.com/user-attachments/assets/9967efc7-b115-4304-ac85-cf0c7e6b187f" />


## Features

- Drag and drop or click to upload an image
- Removes background instantly using AI (rembg)
- Side by side comparison of original and result
- Download the transparent PNG result
- Clean dark UI with loading spinner

## Tech Stack

- Python, Flask, rembg, Pillow
- HTML, CSS, JavaScript

## Installation

1. Clone the repository
   git clone https://github.com/princykhandelwal369/Image-background-remover.git

2. Navigate into the project folder
   cd Image-background-remover

3. Create and activate a virtual environment
   python3 -m venv venv
   source venv/bin/activate

4. Install dependencies
   pip install -r requirements.txt

5. Run the app
   python3 app.py

6. Open in browser
   http://127.0.0.1:5001

## Note

On first run, rembg will download an AI model (~170MB). This only happens once.

## Author

Princy Khandelwal
