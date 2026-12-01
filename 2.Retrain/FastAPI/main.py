import csv
import io
import os

from fastapi import FastAPI, File, HTTPException, UploadFile

from fastapi.responses import JSONResponse
import joblib
import traceback
from pathlib import Path
from pydantic import BaseModel

import pandas as pd  
import sklearn
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder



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

    bedrooms: float|int
    bathrooms: float|int
    sqm: float|int
    city: str


    
class addRow(BaseModel):

    price: int | None = None
    bedrooms: float|int
    bathrooms: float|int
    sqm: float|int
    city: str



@app.post("/predict")
async def predict (request: PredictInput):


    if PIPELINE is None:
        raise HTTPException(status_code=500, detail="Model could not be loaded")

   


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




 

@app.post("/addRow")
async def add_row(request: addRow):


    new_df = pd.DataFrame([request.model_dump()])
    header = not os.path.exists(FILE_PATH)
    new_df.to_csv(FILE_PATH, mode='a', header=header, index=False)




@app.post("/addCsv")
async def add_csv(file: UploadFile = File(...)):

    
    raw_bytes = await file.read()

    text = raw_bytes.decode("utf-8-sig")

    reader = csv.reader(io.StringIO(text, newline=""))
    
    rows = list(reader)

    
    file_exists = os.path.isfile(FILE_PATH) and os.path.getsize(FILE_PATH) > 0

    rows_to_write = rows[1:] if file_exists else rows

    with open(FILE_PATH, mode="a", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerows(rows_to_write)








@app.post("/retrain")
async def retrain():
    
    
    data = pd.read_csv(FILE_PATH)
    y = data['PriceAZN'].astype(float)
    X = data.drop('PriceAZN', axis=1)

    X_train, X_test, y_train, y_test = train_test_split (X, y, test_size=0.2, random_state=42)

    PIPELINE.fit(X_train, y_train)

    PIPELINE.predict(X_test)


    bundle = {

    'pipeline': PIPELINE,
    'featured_order': ['Bedrooms', 'Bathrooms', 'Sqm', 'City'],


    }




    joblib.dump(bundle, MODEL_PATH)

    return { "✨Retraining finished!" }

