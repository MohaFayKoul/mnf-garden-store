import os
from PIL import Image

# Chemin du dossier
folder_path = r'C:\Users\USER\mnf-garden-store\src\assets'

def convert_jpg_to_png(directory):
    # Liste tous les fichiers du dossier
    for filename in os.listdir(directory):
        if filename.lower().endswith((".jpg", ".jpeg")):
            # Construction des chemins complets
            img_path = os.path.join(directory, filename)
            
            # Ouverture de l'image
            with Image.open(img_path) as img:
                # Création du nouveau nom (on remplace l'extension)
                new_filename = os.path.splitext(filename)[0] + ".png"
                new_path = os.path.join(directory, new_filename)
                
                # Sauvegarde en PNG
                img.save(new_path, "PNG")
                print(f"Converti : {filename} -> {new_filename}")

            # Optionnel : Supprimer l'ancien fichier JPG après conversion
            # os.remove(img_path)

if __name__ == "__main__":
    if os.path.exists(folder_path):
        convert_jpg_to_png(folder_path)
        print("--- Terminé ! ---")
    else:
        print("Le dossier spécifié est introuvable. Vérifie le chemin.")