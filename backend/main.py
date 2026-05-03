from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from model_logic import inference_engine

app = FastAPI()

# Configuration CORS pour permettre au frontend React de communiquer avec l'API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/diagnose")
def diagnose(couleur: int, expo: int):
    try:
        # On définit les observations (Evidence)
        evidence = {'CouleurFeuille': couleur, 'Exposition': expo}
        
        # Calcul de l'inférence pour la variable 'Arrosage'
        result = inference_engine.query(variables=['Arrosage'], evidence=evidence)
        
        probs = result.values.tolist()
        labels = ["Trop peu (Soif)", "Idéal", "Excès d'eau"]
        
        return {
            "diagnostic": [
                {"label": labels[i], "value": round(probs[i] * 100, 2)} 
                for i in range(len(labels))
            ]
        }
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)