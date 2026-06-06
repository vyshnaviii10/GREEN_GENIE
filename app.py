import tensorflow as tf
import tensorflow_hub as hub
import numpy as np
from PIL import Image

model = hub.load("https://tfhub.dev/google/aiy/vision/classifier/plants_V1/1")

def predict(image_path):
    img = Image.open(image_path).resize((224,224))
    img = np.array(img)/255.0
    img = np.expand_dims(img, axis=0)

    result = model(img)
    prediction = np.argmax(result)
    return prediction

print(predict("leaf.jpg"))
