from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from model_logic import inference_engine

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/diagnose")
def diagnose(couleur: int, terre: int, croissance: int, taches: int, tiges: int):
    # Les observations fournies par l'utilisateur
    evidence = {
        'CouleurFeuille': couleur,
        'TextureTerre': terre,
        'Croissance': croissance,
        'PresenceTaches': taches,
        'ForceTiges': tiges
    }
    
    # On interroge le réseau sur la cause la plus probable (Arrosage)
    result = inference_engine.query(variables=['Arrosage'], evidence=evidence)
    
    probs = result.values.tolist()
    labels = ["Sous-arrosage (Soif)", "Arrosage Idéal", "Sur-arrosage (Excès)"]
    
    return {
        "diagnostic": [
            {"label": labels[i], "value": round(probs[i] * 100, 2)} 
            for i in range(len(labels))
        ]
    }