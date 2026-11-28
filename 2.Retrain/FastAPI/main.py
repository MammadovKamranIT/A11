import os

from fastapi import FastAPI, HTTPException

import joblib
import traceback
from pathlib import Path
from pydantic import BaseModel

import pandas as pd  
import sklearn



app = FastAPI(

title="Price prediction AI Service API"


)


FILE_PATH = Path('../Model/housing_az_realistic.csv')
MODEL_PATH = Path('../Model/model.pkl')
print(f'Model path: {MODEL_PATH}')
print(F'File exists: {MODEL_PATH.exists()}')



try:
    loaded = joblib.load(MODEL_PATH)
    if isinstance(loaded, dict) and 'pipeline' in loaded:
        BUNDLE = loaded
        PIPELINE = BUNDLE['pipeline']
        FEATURES = BUNDLE.get('featured_order', ['Bedrooms', 'Bathrooms', 'Sqm', 'City'])



    print(f"Model successfully loaded: {MODEL_PATH}")
except Exception as e:
    print (f'Model could not be loaded: {e}')
    BUNDLE = None
    PIPELINE = None
    FEATURES = ['Bedrooms', 'Bathrooms', 'Sqm', 'City']


class PredictInput(BaseModel):
    price: int | None = None
    bedrooms: float|int
    bathrooms: float|int
    sqm: float|int
    city: str
    

@app.post("/predict")
async def predict (request: PredictInput):
    if PIPELINE is None:
        raise HTTPException(status_code=500, detail="Model could not be loaded")

    print (f'Bedrooms:{request.bedrooms}')
    print (f'Target:{request}')

    if request.price != None:
        
        new_df = pd.DataFrame([request.model_dump()])
        header = not os.path.exists(FILE_PATH)
        new_df.to_csv(FILE_PATH, mode='a', header=header, index=False)


    try:
        features = {'Bedrooms': [request.bedrooms],
                   'Bathrooms': [request.bathrooms],
                   'Sqm': [request.sqm],
                   'City': [request.city]
                   
                   }


        features_df = pd.DataFrame(features, columns= FEATURES)
        prediction = PIPELINE.predict(features_df)[0]
    
    
        return {'PriceAZN': float (prediction)}

    

    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail = "Model could not be loaded")

    



@app.post("/retrain")
async def retrain():
    pass

        
